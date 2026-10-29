import ItemVariantDetailPage from "./item.variant.detail.page"
import { getVariant } from "@/action/product.variant.action"
import { getAllAttribute, getVariantAttributes } from "@/action/attribute.action"
import { get_BOM_items } from "@/action/bill_of_material.item.action"
import EditItemVariant from "@/app/(home)/data/products/[id]/variant/[variantId]/edit.variant.item.button"
import { getItemAttributes } from "@/action/item.attribute.action"
import { getItem } from "@/action/item.action"
import ChipToggleActive from "@/components/shared/button/chip/chip.toggle.active.button"
import { toggleActiveVariant } from "@/action/item.variant.action"
import { getUnits } from "@/action/unit.action"
import { getMaterialVariants } from "@/action/material.action"

type prop = {
    params: Promise<{
        materialId: number
        variantId: number
    }>
}
export default async function MaterialVariantPage({ params }: prop) {
    const { materialId, variantId } = await params

    const materialVariants = await getVariant(Number(variantId))
    const variantAttributes = await getVariantAttributes(Number(variantId))
    const bill_of_material_items = await get_BOM_items(Number(variantId))

    const item = await getItem(Number(materialId))
    const variant = await getVariant(Number(variantId))
    const itemAttributes = await getItemAttributes(Number(materialId))
    const attributes = await getAllAttribute()
    const units = await getUnits()
    const materials = await getMaterialVariants()

    console.log("bom items :  ", bill_of_material_items);
    return (
        <ItemVariantDetailPage
            units={units}
            materials={materials}
            variant={materialVariants}
            variantAttributes={variantAttributes}
            bill_of_material_items={bill_of_material_items}
            type="materials"
            buttonEditItemVariant={
                <EditItemVariant
                    itemId={Number(materialId)}
                    itemVariant={variant}
                    itemName={item?.name}
                    itemAttributes={itemAttributes}
                    attributes={attributes}
                    variantAttribute={variantAttributes}
                />
            }
            buttonToggleActive={
                <ChipToggleActive
                    onSubmit={toggleActiveVariant}
                    id={Number(variant?.id)}
                    name="variantId"
                    isActive={variant?.isActive}
                />
            }
        />
    )

};
