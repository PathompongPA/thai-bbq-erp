import HeaderSession from "@/components/shared/session/header.session.component";
import { Grid, Stack, } from "@mui/material";
import ButtonToggleSearchParam from "@/components/shared/button/toggle/button.toggle.component";
import CreateManufacturingButton from "./create.manufacturing";
import { getManufacturings, Manufacturings_Type } from "@/action/manufacturing.action";
import { getCurrentUser } from "@/action/auth";
import { getProductVariants } from "@/action/product.variant.action";
import { getUsers } from "@/action/user.action";
import CardManufacturing from "./card.manufacturing";
import EmptyResult from "@/components/shared/search/empty.result.search.component";
import { countOperationStatus } from "@/action/operation.status.action";



type prop = {
    searchParams: Promise<{
        status?: Manufacturing_Status_value
    }>
}

export default async function ManufacturingPage({ searchParams }: prop) {
    const { status } = await searchParams
    const manufacturings: Manufacturings_Type[] = await getManufacturings(status)
    const title = `ระบบสั่งผลิต`
    const subtitle = `ระบบสั่งผลิต`
    const user = await getCurrentUser()
    const products = await getProductVariants()
    const users = await getUsers()
    const amountMf = await countOperationStatus()

    return (
        <Stack spacing={2} sx={{ height: "100%", }}>
            <HeaderSession
                title={title}
                subTitle={subtitle}
                button={
                    <CreateManufacturingButton
                        users={users}
                        products={products}
                        userId={user?.id}
                    />
                }
            />

            <Stack direction={"row"} sx={{ flexWrap: "wrap", gap: 1 }}>
                {manufacturing_status_data.map((mf_status, key) =>
                    <ButtonToggleSearchParam
                        key={key}
                        title={`${mf_status?.title} (${amountMf[mf_status.value]})`}
                        value={mf_status?.value}
                        searchValue={status}
                    />
                )}
            </Stack>

            <Grid container columns={{ xs: 2, md: 4 }} spacing={{ xs: 1, md: 1 }} sx={{ width: "100%" }} >
                {manufacturings.length <= 0 ?
                    <EmptyResult />
                    : (manufacturings.map((mf, key) => <CardManufacturing mf={mf} key={key} />))}
            </Grid>

        </Stack >
    )

};

export type Manufacturing_Status_value =
    "padding" | "in_process" | "complete" | "cancel" | "on_hole"
export type Manufacturing_Status_title =
    "รอดำเนินการ" | "กำลังดำเนินการ" | "เสร็จสิ้น" | "ยกเลิก" | "ระงับชั่วคราว"

type Manufacturing_Status_Data = {
    title: Manufacturing_Status_title
    value: Manufacturing_Status_value
}

const manufacturing_status_data: Manufacturing_Status_Data[] = [
    {
        value: "padding",
        title: "รอดำเนินการ"
    },
    {
        value: "in_process",
        title: "กำลังดำเนินการ"
    },
    {
        value: "complete",
        title: "เสร็จสิ้น"
    },
    {
        value: "cancel",
        title: "ยกเลิก"
    },
    {
        value: "on_hole",
        title: "ระงับชั่วคราว"
    }
]