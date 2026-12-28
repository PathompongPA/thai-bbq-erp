import { getMaterial } from "@/action/material.action"
import ItemDetail from "./item.detail.page"
import { getAllAttribute } from "@/action/attribute.action"
import { getWarehouseTypes } from "@/action/warehouse.type.action"
import { getItemTypes } from "@/action/item.action"
import { getSuppliers } from "@/action/supplier.action"
import { getUnits } from "@/action/unit.action"
import { getItemAttributes } from "@/action/item.attribute.action"
import { getItemVariants, Item_Variant_Type } from "@/action/item.variant.action"
import { getVariantAttribute } from "@/action/variant.attribuite.action"


type prop = {
    params: Promise<{
        materialId: number
        search: string
    }>

}

export default async function MaterialIdPage({ params }: prop) {
    const { materialId } = await params
    const material = await getMaterial(Number(materialId))
    const itemAttributes = await getItemAttributes(Number(material?.id))
    const itemVariants: Item_Variant_Type[] = await getItemVariants(Number(materialId))

    const attributes = await getAllAttribute()
    const warehouse_types = await getWarehouseTypes()
    const item_types = await getItemTypes()
    const suppliers = await getSuppliers()
    const units = await getUnits()

    return (
        <ItemDetail
            item={material}
            type="material"
            attributes={attributes}
            warehouse_types={warehouse_types}
            item_type={item_types}
            suppliers={suppliers}
            units={units}
            item_attribute={itemAttributes}
            item_variant={itemVariants}
        />
    )
};
