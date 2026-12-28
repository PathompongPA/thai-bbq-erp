import { getAllAttribute } from "@/action/attribute.action";
import { getItemTypes, getProducts } from "@/action/item.action";
import { master_data_category } from "@/action/masterdata.action";
import { getSuppliers } from "@/action/supplier.action";
import { getWarehouseTypes } from "@/action/warehouse.type.action";
import { getUnits } from "@/action/unit.action";
import ItemsPage from "../materials/items.page";

type Props = {
    params: Promise<{ type: master_data_category }>
    searchParams: Promise<{
        search?: string
    }>
};

export default async function productPage({ searchParams }: Props) {

    const { search } = await searchParams
    const products = await getProducts(search)

    const attributes = await getAllAttribute()
    const warehouse_types = await getWarehouseTypes()
    const item_types = await getItemTypes()
    const suppliers = await getSuppliers()
    const units = await getUnits()

    return (
        <ItemsPage
            search={search ?? ""}
            items={products}
            attributes={attributes}
            warehouse_types={warehouse_types}
            item_type={item_types}
            suppliers={suppliers}
            units={units}
            type="products"
        />
    )

};
