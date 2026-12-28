import { Stack, Typography } from "@mui/material";
import ScheduleIcon from '@mui/icons-material/Schedule';
import PauseIcon from '@mui/icons-material/Pause';
import TaskAltIcon from '@mui/icons-material/TaskAlt';
import DoDisturbIcon from '@mui/icons-material/DoDisturb';
import CachedIcon from '@mui/icons-material/Cached';
import { Manufacturing_Status_value } from "./page";

type manufacturing_Status_Display = {
    value: Manufacturing_Status_value

}
export default function ManufacturingStatusDisplay({ value }: manufacturing_Status_Display) {
    const status = statusConfig[value ?? "padding"]
    const Icon = status.icon
    return (
        <Stack sx={{}} direction={"row"} spacing={1} >
            <Icon
                color={status.color}
                fontSize="small"
            />

            <Typography
                color={status.color}
                variant="caption"
            >
                {status.label}
            </Typography>
        </Stack>
    )

};
const statusConfig = {
    padding: {
        label: "รอดำเนินการ",
        icon: ScheduleIcon,
        color: "warning",
    },
    in_process: {
        label: "กำลังดำเนินการ",
        icon: CachedIcon,
        color: "info",
    },
    complete: {
        label: "เสร็จสิ้น",
        icon: TaskAltIcon,
        color: "success",
    },
    on_hole: {
        label: "ระงับชั่วคราว",
        icon: PauseIcon,
        color: "disabled",
    },
    cancel: {
        label: "ยกเลิก",
        icon: DoDisturbIcon,
        color: "error",
    }
} as const;