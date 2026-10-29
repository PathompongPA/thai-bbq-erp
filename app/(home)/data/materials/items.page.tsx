import SearchBox from "@/components/shared/search/search.box.component";
import LayoutSubPageData from "../sub.page.data.layout";
import ListItems from "./item.list";
import { Item_type, Prisma, supplier, Unit, Warehouse_type } from "@/generated/prisma/client";
import CreateItemButton from "@/app/(home)/data/materials/create.item.button";

export type Items_Page_Type = {
    search: string
    items: Prisma.ItemGetPayload<{
        include: {
            itemType: true,
            warehouseType: true,
            supplier: true,
            item_attributes: true,
            variants: true
        },
    }>[] | []

    attributes: Prisma.AttributeGetPayload<{
        include: {
            attributeValue: true,
            item_attribute: true,
            variantAttribute: true,
        },
    }>[] | []
    warehouse_types: Warehouse_type[] | []
    item_type: Item_type[] | []
    suppliers: supplier[] | []
    units: Unit[]

    type: "products" | "materials"
};

export default async function ItemsPage({
    search,
    type,
    items,
    attributes,
    warehouse_types,
    item_type,
    suppliers,
    units
}: Items_Page_Type) {
    const title = type === "products" ? "สินค้า" : "วัตถุดิบ"
    const subtitle = `${items.length} รายการ`
    const amountItem = items.length
    return (
        <LayoutSubPageData
            title={title}
            subtitle={subtitle}
            buttonCreate={
                <CreateItemButton
                    titleBtn={title}
                    warehouse_type={warehouse_types}
                    itemTypes={item_type}
                    attribute={attributes}
                    suppliers={suppliers}
                    units={units}
                    type="material"
                />
            }
        >
            <SearchBox
                amountResult={amountItem}
                ButtonCreate={
                    <CreateItemButton
                        name={search}
                        titleBtn={title}
                        warehouse_type={warehouse_types}
                        itemTypes={item_type}
                        attribute={attributes}
                        suppliers={suppliers}
                        units={units}
                        type="material"
                    />
                }
                Results={
                    <ListItems items={items} type={type} />
                }
            />


        </LayoutSubPageData>
    )

};
