import LayoutSubPageData from "../data/sub.page.data.layout";
import { countPurchases, get_purchases_requests, get_purchasing_order } from "@/action/purchasing.action";
import CreatePurchasingRequestButton from "./create.purchasing.button";
import PurchasesOrder from "./purchases.order";
import PurchasesRequestList from "./purchases.request";
import { Grid, Stack, } from "@mui/material";
import { getMaterialVariants } from "@/action/material.action";
import ButtonToggleSearchParam from "@/components/shared/button/toggle/button.toggle.component";
import { getSuppliers } from "@/action/supplier.action";
import { getPurchaseRequestPurposes } from "@/action/purchases.purpose.action";
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';
import LocalGroceryStoreIcon from '@mui/icons-material/LocalGroceryStore';
import EmptyResult from "@/components/shared/search/empty.result.search.component";
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';

type Purchase_Page_Type = {
    searchParams: Promise<{
        status?: string
        type: string
    }>
}

export default async function PurchasesPage({ searchParams }: Purchase_Page_Type) {
    const title = "ระบบสั่งซื้อ"
    const subtitle = "Purchasing"
    const purchases_order = await get_purchasing_order()
    const purchases_request = await get_purchases_requests()
    const purchases_count = await countPurchases()
    const search = await searchParams
    const item_variant = await getMaterialVariants()
    const suppliers = await getSuppliers()
    const purchasePurposes = await getPurchaseRequestPurposes()

    return (
        <LayoutSubPageData
            Icon={ShoppingBagIcon}
            title={title}
            subtitle={subtitle}
            buttonCreate={
                <CreatePurchasingRequestButton
                    material_variants={item_variant}
                    suppliers={suppliers}
                    purchasePurposes={purchasePurposes.map((purpose) => ({
                        ...purpose,
                        description: purpose.description ?? "",
                    }))}
                />
            }
        >
            <Stack direction="row" spacing={1}>
                {[
                    { label: `คำขอ (${purchases_count.pr})`, value: "request", icon: InsertDriveFileIcon },
                    { label: `ใบสั่งซื้อ (${purchases_count.po})`, value: "order", icon: LocalGroceryStoreIcon },
                ]
                    .map(tab => (
                        <ButtonToggleSearchParam
                            key={tab.value}
                            searchName="type"
                            searchValue={search.type}
                            title={tab.label}
                            value={tab.value}
                            icon={tab.icon}
                        />
                    ))}
            </Stack>

            {search.type === undefined && (
                <Grid container spacing={2} sx={{ width: "100%" }} columns={{ xs: 1, md: 3 }} >
                    <PurchasesRequestList purchases_request={purchases_request} />
                    <PurchasesOrder Po={purchases_order} />
                </Grid>
            )}
            {search.type === 'request' && (
                <Grid container spacing={2} sx={{ width: "100%" }} columns={{ xs: 1, md: 3 }} >
                    <PurchasesRequestList purchases_request={purchases_request} />
                </Grid>
            )}

            {search.type === 'order' && (
                <Grid container spacing={2} sx={{ width: "100%" }} columns={{ xs: 1, md: 3 }} >
                    <PurchasesOrder Po={purchases_order} />
                </Grid>
            )}
            {search.type === 'order' && purchases_order.length === 0 && (
                <Stack sx={{ width: "100%", textAlign: "center", mt: 2 }}>
                    ไม่มีใบสั่งซื้อ
                </Stack>
            )}
            {search.type === 'request' && purchases_request.length === 0 && (
                <EmptyResult />
            )}

        </LayoutSubPageData>
    )

};
