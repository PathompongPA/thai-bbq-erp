import { changeToPadding } from "@/action/manufacturing.action"
import FormConfirm from "./form.confirm.component"
import { TextField, Typography } from "@mui/material"
import RestoreIcon from '@mui/icons-material/Restore';

type Padding_Manufacturing_Button = {
    mf_id: number
}

export default function PaddingManufacturingButton({ mf_id }: Padding_Manufacturing_Button) {
    const actionName = "ยกเลิกพักชั่วคราว"
    return (
        <FormConfirm
            title={"คุณต้องการยกเลิกรายการผลิตใช่มั้ย ? "}
            buttonName={actionName}
            buttonVariant="contained"
            action={changeToPadding}
            buttonIcon={<RestoreIcon />}
            size="xs"
        >
            <TextField name="mf_id" value={mf_id} hidden />
            <Typography>{`สถานะรายการการผลิตจะกลับไปยัง "รอดำเนินการ" `}</Typography>
        </FormConfirm>
    )

};
