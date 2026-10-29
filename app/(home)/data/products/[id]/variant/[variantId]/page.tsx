import { getItem } from "@/action/item.action";
import { getVariant, } from "@/action/product.variant.action";
import { toggleActiveVariant } from "@/action/item.variant.action";
import { getVariantAttribute } from "@/action/variant.attribuite.action";
import { getItemAttributes } from "@/action/item.attribute.action";
import { getAllAttribute } from "@/action/attribute.action";
import { getMaterialVariants } from "@/action/material.action";
import { getUnits } from "@/action/unit.action";
import { getBillOfMaterial } from "@/action/bill_of_material.action";
import { get_BOM_items } from "@/action/bill_of_material.item.action";

import ItemVariantDetailPage from "@/app/(home)/data/materials/[materialId]/variant/[variantId]/item.variant.detail.page";
import CreateBillOfMaterialItemButton from "./create.bill.of.material.button";
import ChipToggleActive from "@/components/shared/button/chip/chip.toggle.active.button";
import EditItemVariant from "./edit.variant.item.button";

type prop = {
    params: Promise<{
        id: string
        variantId: string
    }>
}

export default async function ProductVariantPage({ params }: prop) {
    const { variantId, id } = await params

    const item = await getItem(Number(id))
    const variant = await getVariant(Number(variantId))
    const itemAttributes = await getItemAttributes(Number(id))
    const variantAttributes = await getVariantAttribute(Number(variantId))
    const attributes = await getAllAttribute()
    const materials = await getMaterialVariants()
    const units = await getUnits()
    const BOM = await getBillOfMaterial(Number(variantId))
    const bill_of_material_items = await get_BOM_items(Number(BOM?.id))

    console.log("bom items :  ", bill_of_material_items);

    return (
        <ItemVariantDetailPage
            type="products"
            units={units}
            materials={materials}
            bill_of_material_items={bill_of_material_items}
            variant={variant}
            variantAttributes={variantAttributes}
            buttonAddBillOfMaterial={
                <CreateBillOfMaterialItemButton
                    bomId={BOM?.id}
                    materials={materials}
                    units={units}
                />
            }
            // buttonEditBillOfMaterial={
            //     <EditBillOfMaterialItem
            //         bomId={BOM?.id}
            //         bom_item={bill_of_material_items[key]}
            //         materials={materials}
            //         units={units}
            //     />
            // }
            buttonEditItemVariant={
                <EditItemVariant
                    itemVariant={variant}
                    itemId={item?.id}
                    itemName={item?.name}
                    itemAttributes={itemAttributes}
                    variantAttribute={variantAttributes}
                    attributes={attributes}
                />
            }
            buttonToggleActive={
                <ChipToggleActive
                    onSubmit={toggleActiveVariant}
                    name="variantId"
                    id={Number(variant?.id)}
                    isActive={variant?.isActive}
                />
            }
        />
    )

};
