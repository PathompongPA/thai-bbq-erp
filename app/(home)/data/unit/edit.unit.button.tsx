import { updateUnit } from "@/action/unit.action";
import ButtonDialogForm from "@/components/shared/button/button.dialog.create.component";
import { Unit } from "@/generated/prisma/client";
import { TextField } from "@mui/material";

export default function EditUnitButton({ unit }: { unit: Unit }) {

    const { id, name, name_en, symbol } = unit
    return (
        <ButtonDialogForm
            variant="update"
            title="แก้ไขข้อมูล"
            onSubmit={updateUnit}
        >
            <TextField
                hidden
                name="unitId"
                value={id}
            />
            <TextField
                defaultValue={name}
                name="name"
                label="ชื่อไทย"
            />
            <TextField
                name="name_en"
                label="ชื่ออังกฤษ"
                defaultValue={name_en}
            />
            <TextField
                name="symbol"
                label="สัญลักษณ์"
                defaultValue={symbol}
            />

        </ButtonDialogForm>
    )

};
