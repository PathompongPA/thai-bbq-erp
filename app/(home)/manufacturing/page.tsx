import HeaderSession from "@/components/shared/session/header.session.component";
import { Stack } from "@mui/material";
import ButtonToggleSearchParam from "@/components/shared/button/toggle/button.toggle.component";


type prop = {
    searchParams: Promise<{
        status?: Manufacturing_Status_value
    }>
}
export default async function ManufacturingPage({ searchParams }: prop) {
    const { status } = await searchParams
    const title = `ระบบสั่งผลิต`
    const subtitle = `ระบบสั่งผลิต`

    return (
        <Stack spacing={2}>
            <HeaderSession
                title={title}
                subTitle={subtitle}
            />

            <Stack spacing={1} direction={"row"}>
                {manufacturing_status_data.map((mf_status, key) =>
                    <ButtonToggleSearchParam
                        key={key}
                        title={mf_status?.title}
                        value={mf_status?.value}
                        searchValue={status}
                    />
                )}
            </Stack>

        </Stack>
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
        title: "กำลังดำเนินการ"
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