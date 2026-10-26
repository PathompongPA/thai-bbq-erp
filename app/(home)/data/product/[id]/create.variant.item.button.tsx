"use client";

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
    itemAttribute:
    | Prisma.Item_attributeGetPayload<{ include: { attribute: true } }>[]
    | null;
    attributes:
    | Prisma.AttributeGetPayload<{
        include: {
            attributeValue: true;
            item_attribute: true;
            variantAttribute: true;
        };
    }>[]
    | undefined;
};

export default function CreateItemVariantButton({
    itemId,
    itemName,
    itemAttribute,
    attributes,
}: Prop) {
    const [minimumStock, setMinimumStock] = useState<number>(20);

    const [state, setState] = useState<
        { id: number; value: string }[]
    >([]);

    const changeMinimumStock = (_: Event, newValue: number) => {
        setMinimumStock(newValue);
    };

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

            {itemAttribute?.map((_itemAttribute) => {
                const attributeId = _itemAttribute.attributeId;

                const allAttribute =
                    attributes?.find(
                        (_att) => _att.id === attributeId
                    )?.attributeValue ?? [];

                const selectedValue = state.find(
                    (_state) => _state.id === attributeId
                );

                return (
                    <Box key={_itemAttribute.id}>
                        <TextField
                            name={`att-${attributeId}`}
                            value={selectedValue?.value ?? ""}
                            type="hidden"
                            sx={{ display: "none" }}
                        />

                        <Autocomplete
                            fullWidth
                            options={allAttribute}
                            value={
                                allAttribute.find(
                                    (option) =>
                                        option.value === selectedValue?.value
                                ) ?? null
                            }
                            onChange={(_, value) => {
                                setState((prev) => {
                                    if (value === null) {
                                        return prev.filter(
                                            (item) => item.id !== attributeId
                                        );
                                    }

                                    const exists = prev.some(
                                        (item) => item.id === attributeId
                                    );

                                    if (exists) {
                                        return prev.map((item) =>
                                            item.id === attributeId
                                                ? {
                                                    id: attributeId!,
                                                    value: value.value,
                                                }
                                                : item
                                        );
                                    }

                                    return [
                                        ...prev,
                                        {
                                            id: attributeId!,
                                            value: value.value,
                                        },
                                    ];
                                });
                            }}
                            getOptionLabel={(option) =>
                                `${option.code} - ${option.value}`
                            }
                            isOptionEqualToValue={(option, value) =>
                                option.id === value.id
                            }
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
                defaultValue={0}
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