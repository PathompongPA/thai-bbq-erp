import { changeToCancel } from "@/action/manufacturing.action";
import { TextField, Typography } from "@mui/material";
import FormConfirm from "./form.confirm.component";
import CancelIcon from '@mui/icons-material/Cancel';

type Cancel_Manufacturing_Button = {
    mf_id: number
}

export default function CancelManufacturingButton({ mf_id }: Cancel_Manufacturing_Button) {
    const action = "ยกเลิกรายการ"
    return (
        <FormConfirm
            title={action}
            buttonName={action}
            buttonVariant="outlined"
            action={changeToCancel}
            buttonIcon={<CancelIcon />}
            size="xs"
        >
            <TextField name="mf_id" value={mf_id} hidden />
            <Typography>คุณต้องการยกเลิกรายการผลิตใช่มั้ย ? </Typography>
        </FormConfirm>
    )

};
