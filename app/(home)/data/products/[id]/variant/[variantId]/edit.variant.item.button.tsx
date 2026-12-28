
"use client";

import { updateItemVariant } from "@/action/item.variant.action";
import { Variant_Attribute_Type } from "@/action/variant.attribuite.action";
import ButtonDialogForm from "@/components/shared/button/button.dialog.create.component";
import { Item_Variant, Prisma } from "@/generated/prisma/client";
import {
    Autocomplete,
    Box,
    Slider,
    TextField,
    Typography,
} from "@mui/material";
import { useState } from "react";

type ItemAttributeWithInclude = Prisma.Item_attributeGetPayload<{
    include: { attribute: true };
}>;

type AttributeWithValues = Prisma.AttributeGetPayload<{
    include: {
        attributeValue: true;
    };
}>;

type Prop = {
    itemId: number | undefined;
    itemName: string | undefined | null;
    itemAttributes: (ItemAttributeWithInclude | null)[];
    attributes: AttributeWithValues[];
    variantAttribute: Variant_Attribute_Type[] | []
    itemVariant: Item_Variant | null;
};

export default function EditItemVariant({
    itemVariant,
    itemId,
    itemName,
    itemAttributes,
    attributes,
    variantAttribute,
}: Prop) {
    const [minimumStock, setMinimumStock] = useState<number>(
        itemVariant?.minimum_stock ?? 0
    );

    const [selectedAttributes, setSelectedAttributes] = useState<
        Record<number, number | null>
    >(() => {
        const initial: Record<number, number | null> = {};

        itemAttributes.forEach((itemAttribute) => {
            if (
                !itemAttribute?.attribute ||
                itemAttribute.attributeId == null
            ) {
                return;
            }

            const attributeId = itemAttribute.attributeId;

            const currentValue = variantAttribute.find(
                (variant) => variant.attributeValue?.attributeId === attributeId
            )?.attributeValue?.value;

            const attributeValues =
                attributes.find(
                    (attribute) => attribute.id === attributeId
                )?.attributeValue ?? [];

            const matchedValue = attributeValues.find(
                (option) => option.value === currentValue
            );

            initial[attributeId] = matchedValue?.id ?? null;
        });

        return initial;
    });

    const changeMinimumStock = (_: Event, newValue: number) => {
        setMinimumStock(newValue);
    };

    return (
        <ButtonDialogForm
            title="แก้ไขข้อมูล"
            variant="update"
            onSubmit={updateItemVariant}
        >
            <TextField
                name="itemId"
                value={itemId ?? ""}
                hidden
            />

            <TextField
                name="variantId"
                value={itemVariant?.id ?? ""}
                hidden
            />

            <TextField
                variant="filled"
                value={itemName ?? ""}
                name="itemName"
                label="สินค้า"
                disabled
            />

            <TextField
                type="number"
                label="ราคา"
                name="price"
                defaultValue={itemVariant?.price ?? 0}
                required
            />

            <Typography>ข้อมูล</Typography>

            {itemAttributes.map((itemAttribute) => {
                if (
                    !itemAttribute?.attribute ||
                    itemAttribute.attributeId == null
                ) {
                    return null;
                }

                const attributeId = itemAttribute.attributeId;

                const allAttribute =
                    attributes.find(
                        (attribute) => attribute.id === attributeId
                    )?.attributeValue ?? [];

                const selectedValue =
                    allAttribute.find(
                        (option) =>
                            option.id === selectedAttributes[attributeId]
                    ) ?? null;

                return (
                    <Box key={itemAttribute.id}>
                        <Autocomplete
                            fullWidth
                            options={allAttribute}
                            value={selectedValue}
                            onChange={(_, value) => {
                                setSelectedAttributes((prev) => ({
                                    ...prev,
                                    [attributeId]: value?.id ?? null,
                                }));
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
                                    label={itemAttribute?.attribute?.name}
                                    required
                                />
                            )}
                        />

                        <TextField
                            name={`att-${attributeId}`}
                            value={selectedValue?.value ?? ""}
                            hidden
                        />
                    </Box>
                );
            })}

            <Typography>
                สต๊อกขั้นต่ำ {minimumStock} ชิ้น
            </Typography>

            <TextField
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
