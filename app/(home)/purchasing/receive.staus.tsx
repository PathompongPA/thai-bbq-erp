"use client"

import { IconProps, Stack, SvgIcon, Typography } from "@mui/material";
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import TaskAltIcon from '@mui/icons-material/TaskAlt';
import RunningWithErrorsIcon from '@mui/icons-material/RunningWithErrors';

type Approve_Status_Type = {
    receive_status_id: number
};

export default function ReceiveStatus({ receive_status_id }: Approve_Status_Type) {
    const status = receive_status[receive_status_id]

    if (!status) return null;

    const { name, icon: Icon, color } = status;

    return (
        <Stack direction="row" spacing={1} sx={{ borderRadius: 8, justifyContent: "center" }} >
            <Icon color={color} fontSize="small" />
            <Typography color={color} variant="caption">
                {name}
            </Typography>
        </Stack>
    );
}

const receive_status: Record<number, {
    name: string;
    name_en: string;
    icon: typeof SvgIcon;
    color: IconProps["color"];
}> = {
    1: {
        name: "ยังไม่ได้รับสินค้า",
        name_en: "Not Received",
        icon: AccessTimeIcon,
        color: "disabled"
    },

    2: {
        name: "ได้รับสินค้าเพียงบางส่วน",
        name_en: "Partially Received",
        icon: RunningWithErrorsIcon,
        color: "warning"
    },
    3: {
        name: "ได้รับสินค้าครบแล้ว",
        name_en: "Fully Received",
        icon: TaskAltIcon,
        color: "success"

    },
};