"use client"
import { edit_BOM_item } from "@/action/bill_of_material.item.action";
import ButtonDialogForm from "@/components/shared/button/button.dialog.create.component";
import { Prisma, Unit } from "@/generated/prisma/client";
import { useState } from "react";
import { Autocomplete, TextField } from "@mui/material";

type Material = Prisma.Item_VariantGetPayload<{
    include: { item: true };
}>;
type BOM_Item = Prisma.Bill_of_material_itemsGetPayload<{
    include: {
        billOfMaterial: true,
        unit: true,
        variant: true
    }
}>
type BOMItemClient = Omit<BOM_Item, "quantity"> & {
    quantity: number;
};
type Props = {
    bomId: number | undefined;
    materials: Material[] | [];
    units: Unit[] | [];
    bom_item: BOMItemClient
};
export default function EditBillOfMaterialItem({ bomId, materials, units, bom_item }: Props) {

    const [materialId, setMaterialId] = useState<number | null>(bom_item.materialId);
    const [unitId, setUnitId] = useState<number | null>(bom_item.unitId);
    return (
        <ButtonDialogForm onSubmit={edit_BOM_item}
            title="แก้ไข"
            variant="update"
        >

            <TextField
                hidden
                name="bill_of_material_item_id"
                value={bom_item.id ?? ""}
            />

            <TextField
                hidden
                name="bill_of_material_id"
                value={bomId ?? ""}
            />

            <input
                type="hidden"
                name="material_id"
                value={materialId ?? ""}
            />

            <Autocomplete
                options={materials}
                value={
                    materials.find(
                        (material) => material.id === materialId
                    ) ?? null
                }
                onChange={(_, material) =>
                    setMaterialId(material?.id ?? null)
                }
                getOptionLabel={(option) =>
                    [
                        option.item?.name,
                        option.sku,
                    ]
                        .filter(Boolean)
                        .join(" - ")
                }
                isOptionEqualToValue={(option, value) =>
                    option.id === value.id
                }
                renderInput={(params) => (
                    <TextField
                        {...params}
                        label="วัตถุดิบ"
                        required
                    />
                )}
            />

            <input
                type="hidden"
                name="unit_id"
                value={unitId ?? ""}
            />

            <Autocomplete
                options={units}
                value={
                    units.find((unit) => unit.id === unitId) ?? null
                }
                onChange={(_, unit) =>
                    setUnitId(unit?.id ?? null)
                }
                getOptionLabel={(option) => option.name ?? ""}
                isOptionEqualToValue={(option, value) =>
                    option.id === value.id
                }
                renderInput={(params) => (
                    <TextField
                        {...params}
                        label="หน่วย"
                        required
                    />
                )}
            />

            <TextField
                label="ปริมาณ"
                type="number"
                name="quantity"
                defaultValue={bom_item.quantity}
                required
                slotProps={{
                    htmlInput: {
                        step: "0.001",
                        min: "0.001",
                    },
                }}
            />

            <TextField
                name="note"
                label="หมายเหตุ"
                defaultValue={bom_item.note}
                multiline
                minRows={2}
            />

        </ButtonDialogForm>
    )

};
