"use client"

import { Stack } from "@mui/material"
import { Manufacturings_Type } from "@/action/manufacturing.action"
import CancelManufacturingButton from "./cancel.manufacturing"
import StartManufacturingButton from "./start.manufacturing.button"
import OnHoldManufacturingButton from "./on_hold.manufacturing.button"
import ConfirmManufacturingButton from "./confirm.manufacturing.button"
import PaddingManufacturingButton from "./padding.manufacturing.button"
type prop = {
    mf: Manufacturings_Type
}
export default function ManufacturingActionButton({ mf }: prop) {
    //(op st) padding, in_process, complete, cancel, on_hold
    //     padding -> cancel, on_hold, in_process
    //          cancel : request mf_id confirm
    //          on_hold :  request mf_id confirm 
    //          in_process :  request mf_id confirm 
    //                      confirm :  code 
    // in_process -> complete
    //      complete : request confirm actualQuantity product 
    const status = mf?.manufacturingOperationStatus?.name_en
    const mf_id = mf?.id ?? 1
    switch (status) {
        case "padding":
            return (
                <Stack direction={{ xs: "column", md: "row" }} sx={{ height: "100%", alignItems: "center", justifyContent: "center" }} spacing={2} >
                    <CancelManufacturingButton mf_id={mf_id} />
                    <OnHoldManufacturingButton mf_id={mf_id} />
                    <StartManufacturingButton mf_id={mf_id} />
                </Stack>
            )
            break;

        case "in_process":
            return (
                <Stack direction={{ xs: "column", md: "row" }} sx={{ height: "100%", alignItems: "center", justifyContent: "center" }} spacing={2} >
                    <ConfirmManufacturingButton mf={mf} />
                </Stack>
            )
        case "on_hole":
            return (
                <Stack
                    direction={{ xs: "column", md: "row" }} sx={{ height: "100%", alignItems: "center", justifyContent: "center" }} spacing={2}
                >
                    <CancelManufacturingButton mf_id={mf_id} />
                    <PaddingManufacturingButton mf_id={mf_id} />
                </Stack>
            )
        default:
            break;
    }

};
