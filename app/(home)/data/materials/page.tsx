import { getAllAttribute } from "@/action/attribute.action";
import { master_data_category } from "@/action/masterdata.action";
import { getMaterials } from "@/action/material.action";
import ItemsPage from "./items.page";
import { getWarehouseTypes } from "@/action/warehouse.type.action";
import { getItemTypes } from "@/action/item.action";
import { getSuppliers } from "@/action/supplier.action";
import { getUnits } from "@/action/unit.action";

type Props = {
    params: Promise<{ type: master_data_category }>
    searchParams: Promise<{
        search?: string
    }>
};

export default async function MaterialsPage({ searchParams }: Props) {
    const { search } = await searchParams
    const materials = await getMaterials(search)

    const attributes = await getAllAttribute()
    const warehouse_types = await getWarehouseTypes()
    const item_types = await getItemTypes()
    const suppliers = await getSuppliers()
    const units = await getUnits()

    console.log("material page : ", materials);
    return (
        <ItemsPage
            search={search ?? ""}
            items={materials} type="materials"
            attributes={attributes}
            warehouse_types={warehouse_types}
            item_type={item_types}
            suppliers={suppliers}
            units={units}
        />

    )

};
