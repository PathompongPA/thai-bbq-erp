"use client"
import { Purchases_Request_Type } from "@/action/purchasing.action"
import { Grid, ListItemButton, Stack, Typography } from "@mui/material"
import ApproveStatus from "./approve.status"
import { Row } from "./purchases.order"
import dayjs from "dayjs"
import Link from "next/link"
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';

type Purchases_Request_List_Type = {
    purchases_request: Purchases_Request_Type[] | []
}
export default function PurchasesRequestList({ purchases_request }: Purchases_Request_List_Type) {
    return purchases_request.map((pr, key) => {
        const net_price = Number(pr.net_price).toLocaleString()
        return (
            <Grid size={1} sx={{ hight: "100%", }} key={key}>
                <ListItemButton
                    key={key}
                    sx={{ width: "100%", minHeight: "100%", bgcolor: "divider", borderRadius: 4, display: "flex", justifyContent: "start", padding: { xs: 3, md: 2 } }}
                    LinkComponent={Link}
                    href={`/purchasing/request/${pr.code}`}
                >
                    <Stack sx={{ width: "100%", height: "100%", minHeight: "100%", justifyContent: "space-between" }} spacing={2} direction={"column"}>


                        <Stack direction={"row"} sx={{ alignItems: "center" }} spacing={1.5} >
                            <Stack sx={{ padding: 4, bgcolor: "secondary.main", color: "primary.contrastText", borderRadius: 4 }}>
                                <InsertDriveFileIcon fontSize="large" />
                            </Stack>
                            <Stack>
                                <Typography variant="subtitle2" color="textSecondary">{`ใบขอซื้อ - Purchase Request`}</Typography>
                                <Typography variant="h6" color="textPrimary"   >{`${pr.code}`}</Typography>
                                <Stack spacing={.5}>
                                    {pr.purchaseRequestPurpose?.title && <Typography variant="subtitle1" color="primary">{`${pr.purchaseRequestPurpose.title}`}</Typography>}
                                    <ApproveStatus approve_id={Number(pr.approve_StatusId)} />
                                </Stack>
                            </Stack>
                        </Stack>


                        <Stack spacing={{ xs: 1, md: .5 }}>
                            <Row title="ผู้เสนอ" value={`${pr.userCreate?.name} ${pr.userCreate?.lastName}`} />
                            <Row title="สินค้า" value={`${pr.net_product} รายการ`} />
                            <Row title="วันที่ต้องการ" value={`${dayjs(pr.plantDate).format("DD/MM/YYYY")}`} />
                            <Row title="จำนวน" value={`${pr.net_quantity}`} />
                        </Stack>
                        <Row title="ยอดรวม" value={`${net_price} บาท`} variant="h5" />
                    </Stack>
                </ListItemButton>
            </Grid>
        )
    })


};
