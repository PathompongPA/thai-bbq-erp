"use client"
import { Stack, TextField, Typography } from "@mui/material"
import ButtonDialogForm from "@/components/shared/button/button.dialog.create.component"
import { createWarehouseType } from "@/action/warehouse.type.action"

type prop = {
    title?: string
    name?: string
    type?: "edit" | "create"
}

export default function CreateWarehouseTypeButton({ title = "ประเภทการจัดเก็บ", name }: prop) {
    return (
        <ButtonDialogForm
            title={title}
            onSubmit={createWarehouseType}
        >

            <Typography>ข้อมูลทั่วไป</Typography>

            <Stack direction={"row"} spacing={2}>
                <TextField
                    name="name"
                    label="ชื่อ"
                    fullWidth
                />
                <TextField
                    name="name_en"
                    label="ชื่อภาษาอังกฤษ"
                    fullWidth
                />
            </Stack>

            <TextField
                name="description"
                label="คำอธิบาย"
                defaultValue={name}
            />

            <Typography>อุณหภูมิ</Typography>

            <Stack direction={"row"} spacing={2}>
                <TextField
                    name="minTemperature"
                    label="ต่ำสุด"
                    defaultValue={name}
                    slotProps={{
                        input: {
                            endAdornment: "°C"
                        }
                    }}
                    fullWidth
                />
                <TextField
                    name="maxTemperature"
                    label="สูงสุด"
                    defaultValue={name}
                    slotProps={{
                        input: {
                            endAdornment: "°C"
                        }
                    }}
                    fullWidth
                />
            </Stack>


        </ButtonDialogForm>
    )

};
