import { Stack, TextField, Typography } from "@mui/material";
import ButtonDialogForm from "@/components/shared/button/button.dialog.create.component";
import { updateWarehouseType } from "@/action/warehouse.type.action";
import { Warehouse_type } from "@/generated/prisma/client";

export default function ButtonEditWarehouseType({ warehouse_type }: { warehouse_type: Warehouse_type }) {
    const { id, name, name_en, description, minTemperature, maxTemperature } = warehouse_type
    return (
        <ButtonDialogForm
            title={"แก้ไขข้อมูล"}
            variant="update"
            onSubmit={updateWarehouseType}
        >

            <Typography>ข้อมูลทั่วไป</Typography>
            <TextField name="warehouse_type_id" value={id} hidden />

            <Stack direction={"row"} spacing={2}>
                <TextField
                    name="name"
                    label="ชื่อ"
                    defaultValue={name}
                    fullWidth
                />
                <TextField
                    name="name_en"
                    label="ชื่อภาษาอังกฤษ"
                    defaultValue={name_en}
                    fullWidth
                />
            </Stack>

            <TextField
                name="description"
                label="คำอธิบาย"
                defaultValue={description}
            />

            <Typography>อุณหภูมิ</Typography>

            <Stack direction={"row"} spacing={2}>
                <TextField
                    name="minTemperature"
                    label="ต่ำสุด"
                    defaultValue={minTemperature}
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
                    defaultValue={maxTemperature}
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
