"use client";

import { Attribute_Type } from "@/action/attribute.action";
import { createItemVariant } from "@/action/item.variant.action";
import ButtonDialogForm from "@/components/shared/button/button.dialog.create.component";
import { Prisma } from "@/generated/prisma/client";
import {
    Autocomplete,
    Box,
    Slider,
    TextField,
    Typography,
} from "@mui/material";
import { useState } from "react";

type Prop = {
    itemId: number | undefined;
    itemName: string | undefined | null;
    itemAttributes:
    | Prisma.Item_attributeGetPayload<{ include: { attribute: true } }>[]
    | null;
    attributes: Attribute_Type[] | [];
    itemType: "FG" | "RAW"
};

export type Attribute_Value_State_Type = {
    attributeId: number
    attributeValueId: number
}

export default function CreateItemVariantButton({
    itemId,
    itemName,
    attributes,
    itemAttributes,
    itemType = "FG"
}: Prop) {
    const [minimumStock, setMinimumStock] = useState<number>(20);
    const [state, setState] = useState<Attribute_Value_State_Type[]>([]);
    const changeMinimumStock = (_: Event, newValue: number) => {
        setMinimumStock(newValue);
    };

    const changeAttributeValue = (attributeId: number, attributeValueId: number,) => {
        setState((prev) => {

            const isAttributeEmpty = attributeId === null
            const isSelected = prev.some((item) => item.attributeId === attributeId);

            if (isAttributeEmpty) { return prev.filter((item) => item.attributeId !== attributeId) }
            if (isSelected) {
                return prev.map((item) =>
                    item.attributeId === attributeId
                        ? { attributeId, attributeValueId } : item
                );
            }

            return [
                ...prev,
                { attributeId, attributeValueId },
            ];
        });
    }

    return (
        <ButtonDialogForm
            title="รูปแบบสินค้า"
            onSubmit={createItemVariant}
        >
            <TextField
                value={itemId ?? ""}
                name="itemId"
                hidden
                sx={{ display: "none" }}
            />

            <TextField
                value={itemName ?? ""}
                name="itemName"
                label="สินค้า"
                disabled
                variant="filled"
            />

            <Typography>ข้อมูล</Typography>

            <TextField hidden value={JSON.stringify(state)} name="attributeValue" />
            <TextField hidden value={itemType} name="itemType" />
            {itemAttributes?.map((_itemAttribute) => {
                const attributeId = _itemAttribute.attributeId;
                const attributeValues = attributes?.find((_att) => _att.id === attributeId)?.attributeValue ?? [];
                return (
                    <Box key={_itemAttribute.id}>
                        <Autocomplete
                            fullWidth
                            options={attributeValues}
                            onChange={(e, _att_option) => changeAttributeValue(Number(_itemAttribute.attributeId), Number(_att_option?.id))}
                            getOptionLabel={(attributeValue) => `${attributeValue.code} - ${attributeValue.value}`}
                            isOptionEqualToValue={(option, value) => option.id === value.id}
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    label={_itemAttribute.attribute?.name}
                                    required
                                />
                            )}
                        />
                    </Box>
                );
            })}

            <TextField
                type="number"
                label="ราคา"
                name="price"
                required
            />

            <Typography>
                สต๊อกขั้นต่ำ {minimumStock} ชิ้น
            </Typography>

            <TextField
                type="hidden"
                name="minimumStock"
                value={minimumStock}
                hidden
            />

            <Slider
                value={minimumStock}
                onChange={changeMinimumStock}
                step={1}
                min={0}
                max={100}
            />
        </ButtonDialogForm>
    );
}