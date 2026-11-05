import { changeToInProcess } from "@/action/manufacturing.action";
import FormConfirm from "./form.confirm.component";
import PlayCircleFilledIcon from '@mui/icons-material/PlayCircleFilled';
import { TextField, Typography } from "@mui/material";
type Start_Manufacturing = {
    mf_id: number
}
export default function StartManufacturingButton({ mf_id }: Start_Manufacturing) {
    const actionName = "เริ่มผลิต"
    return (
        <FormConfirm
            title={actionName}
            buttonName={actionName}
            action={changeToInProcess}
            buttonIcon={<PlayCircleFilledIcon />}
            size="xs"
        >
            <TextField name="mf_id" value={mf_id} hidden />
            <Typography>คุณต้องการเริ่มทำการผลิตใช่มั้ย </Typography>
        </FormConfirm>
    )

};
