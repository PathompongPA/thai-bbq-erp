import { Button } from "@mui/material";
import { countBillOfMaterial } from "@/action/bill_of_material.action";
import SearchBox from "@/components/shared/search/search.box.component";
import LayoutSubPageData from "../../sub.page.data.layout";

export default async function BillOfMaterialPage() {
    const amount_bill_of_material = await countBillOfMaterial()
    const title = "สูตร"
    const subtitle = `${amount_bill_of_material} รายการ`
    return (
        <LayoutSubPageData
            title={title}
            subtitle={subtitle}
            buttonCreate={<Button></Button>}
        >
            <SearchBox
                amountResult={amount_bill_of_material}
                ButtonCreate={<></>}
                Results={<></>}
            />
        </LayoutSubPageData>
    )

};
