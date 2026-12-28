"use client"

import { IconProps, Stack, SvgIcon, Typography } from "@mui/material";
import VerifiedIcon from "@mui/icons-material/Verified";
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import DoDisturbIcon from '@mui/icons-material/DoDisturb';

type Approve_Status_Type = {
    approve_id: number
};

export default function ApproveStatus({ approve_id }: Approve_Status_Type) {
    const status = approve_status[approve_id]

    if (!status) return null;

    const { name, icon: Icon, color } = status;

    console.log("status : ", approve_id, status);

    return (
        <Stack direction="row" spacing={1} sx={{ width: "fit-content", bgcolor: "secondary", border: "main.secondary", justifyContent: "center", alignItems: 'center' }}  >
            <Icon color={color} fontSize="small" />
            <Typography color={color} variant="caption">
                {name}
            </Typography>
        </Stack>
    );
}
const approve_status: Record<number, {
    name: string;
    name_en: string;
    icon: typeof SvgIcon;
    color: IconProps["color"];
}> = {
    1: {
        name: "รออนุมัติ",
        name_en: "Pending Approval",
        icon: AccessTimeIcon,
        color: "warning"
    },
    2: {
        name: "ได้รับการอนุมัติ",
        name_en: "Approve",
        icon: VerifiedIcon,
        color: "success"
    },
    3: {
        name: "ถูกปฏิเสธ",
        name_en: "Rejected",
        icon: DoDisturbIcon,
        color: "disabled"
    }
};