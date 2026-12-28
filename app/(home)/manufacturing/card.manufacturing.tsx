"use client"
import { Chip, Grid, ListItemButton, Stack, Typography } from "@mui/material";
import ManufacturingStatusDisplay from "./display.status";
import Link from "next/link";
import { Manufacturing_Status_value } from "./page";
import { Manufacturings_Type } from "@/action/manufacturing.action";
import dayjs from "dayjs";

export type Card_Manufacturing = {
    mf: Manufacturings_Type

}
export default function CardManufacturing({ mf }: Card_Manufacturing) {
    const plannerStartAt = dayjs(mf?.plannedEndAt).locale("th").format("DD MMMM BBBB")
    const status = mf?.manufacturingOperationStatus?.name_en as Manufacturing_Status_value
    const code = mf?.code
    const assignee = mf?.assignee
    const link = `/manufacturing/${mf?.code}`
    return (
        <Grid size={1} >
            <ListItemButton
                LinkComponent={Link}
                href={link ?? ""}
                sx={{
                    border: 1,
                    borderRadius: 4,
                    borderColor: "divider",
                    padding: 2,
                    bgcolor: "divider"
                }}
            >
                <Stack spacing={1}>

                    <ManufacturingStatusDisplay value={status ?? "padding"} />

                    <Stack>
                        <Typography>{code ?? " - "}</Typography>
                        <Typography color="textSecondary" variant="caption">{plannerStartAt}</Typography>
                    </Stack>

                    <Stack direction={"row"} sx={{ justifyContent: "space-between" }}>
                        <Typography color="textDisabled" variant="caption">{mf?.products.length} สินค้า</Typography>
                    </Stack>

                    <Stack direction={"row"} spacing={1}>
                        {assignee && assignee.length > 0 ?
                            assignee.map((_assignee, key) =>
                                <Chip key={key} label={_assignee.user?.name} sx={{ opacity: .75 }} variant="outlined" />
                            ) : <>-</>
                        }
                    </Stack>

                </Stack>
            </ListItemButton>
        </Grid>

    )

};
