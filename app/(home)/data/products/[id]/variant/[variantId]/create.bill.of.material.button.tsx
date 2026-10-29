
"use client";

import { create_BOM_item } from "@/action/bill_of_material.item.action";
import ButtonDialogForm from "@/components/shared/button/button.dialog.create.component";
import { Prisma, Unit } from "@/generated/prisma/client";
import { Autocomplete, TextField } from "@mui/material";
import { useState } from "react";

type Material = Prisma.Item_VariantGetPayload<{
    include: { item: true };
}>;

type Props = {
    bomId: number | undefined;
    materials: Material[];
    units: Unit[];
};

export default function CreateBillOfMaterialItemButton({
    materials,
    units,
    bomId,
}: Props) {
    const [materialId, setMaterialId] = useState<number | null>(null);
    const [unitId, setUnitId] = useState<number | null>(null);

    return (
        <ButtonDialogForm onSubmit={create_BOM_item} title="ส่วนผสม">
            <input
                type="hidden"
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
                multiline
                minRows={2}
            />
        </ButtonDialogForm>
    );
}
