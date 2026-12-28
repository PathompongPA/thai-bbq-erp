'use client'
import { Purchasing_Order_Type } from "@/action/purchasing.action";
import { ListItemButton, Stack, Typography, TypographyProps, Grid } from "@mui/material";
import ReceiveStatus from "./receive.staus";
import Link from "next/link";
import LocalGroceryStoreIcon from '@mui/icons-material/LocalGroceryStore';

type Card_Purchasing = {
    Po: Purchasing_Order_Type[]
}

export default function PurchasesOrder({ Po }: Card_Purchasing) {
    return Po.map((_purchasing, key) => {

        const net_price = `${(_purchasing.net_price)?.toLocaleString()} บาท`
        const net_item = `${_purchasing.net_item} รายการ`
        const net_quantity = `${_purchasing.net_quantity}`
        const receive_status_id = Number(_purchasing.receive_StatusId)

        return (
            <Grid size={1} sx={{ hight: "100%", }} key={key}>
                <ListItemButton
                    key={key}
                    sx={{ width: "100%", minHeight: "100%", padding: 2, bgcolor: "divider", borderRadius: 4, display: "flex", justifyContent: "start" }}
                    LinkComponent={Link}
                    href={`/purchasing/order/${_purchasing.code}`}
                >
                    <Stack sx={{ width: "100%", height: "100%", minHeight: "100%", justifyContent: "space-between" }} spacing={2} direction={"column"}>


                        <Stack direction={"row"} sx={{ alignItems: "center" }} spacing={1.5} >
                            <Stack sx={{ padding: 4, bgcolor: "background.paper", borderRadius: 4 }}>
                                <LocalGroceryStoreIcon fontSize="large" />
                            </Stack>
                            <Stack>
                                <Typography variant="caption" color="textSecondary">{`ใบสั่งซื้อ - Purchase Order`}</Typography>
                                <Typography variant="h6" color="textPrimary"   >{`${_purchasing.code}`}</Typography>
                                <Stack spacing={1}>
                                    <Typography variant="subtitle1" color="primary"   >{`ผู้จำหน่าย - ${_purchasing.supplier?.name ?? " ไม่มีผู้จำหน่าย "}`}</Typography>
                                    <ReceiveStatus receive_status_id={receive_status_id} />
                                </Stack>
                            </Stack>


                        </Stack>


                        <Stack spacing={.5}>
                            <Row title="สินค้า" value={net_item} />
                            <Row title="จำนวน" value={net_quantity} />
                        </Stack>
                        <Row title="ยอดสุทธิ" value={net_price} variant="h5" />

                    </Stack>
                </ListItemButton>
            </Grid >
        )
    }
    )

};

type Row = {
    title: string
    value: string
    variant?: TypographyProps["variant"]
}

export function Row({ title = "-", value = "-", variant = "caption" }: Row) {
    return (
        <Stack direction={"row"} spacing={2} sx={{ justifyContent: "space-between" }} >
            <Typography variant={variant} color="textSecondary"  >{title}</Typography>
            <Typography variant={variant} >{value}</Typography>
        </Stack>
    )
}

type TitleRow = {
    title: string
    variant?: TypographyProps["variant"]
}

export function TitleRow({ title = "-", variant = "h5" }: TitleRow) {
    return (
        <Stack direction={"row"} sx={{ justifyContent: "space-between", alignItems: 'center' }}>
            <Typography variant={variant}>{title}</Typography>
        </Stack>
    )
}