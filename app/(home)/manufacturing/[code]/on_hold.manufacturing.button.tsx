import { TextField, Typography } from "@mui/material";
import FormConfirm from "./form.confirm.component";
import { changeToOnHold } from "@/action/manufacturing.action";
import PauseCircleIcon from '@mui/icons-material/PauseCircle';

type On_Hold_Manufacturing_Button = {
    mf_id: number
}

export default function OnHoldManufacturingButton({ mf_id }: On_Hold_Manufacturing_Button) {
    const actionName = "พักชั่วคราว"
    return (
        <FormConfirm
            title={actionName}
            action={changeToOnHold}
            buttonIcon={<PauseCircleIcon />}
            buttonName={actionName}
            buttonVariant="outlined"
            size="xs"
        >
            <TextField name="mf_id" value={mf_id} hidden />
            <Typography>คุณต้องการพักชั่วคราวหรือไม่ ? </Typography>
        </FormConfirm>
    )

};
