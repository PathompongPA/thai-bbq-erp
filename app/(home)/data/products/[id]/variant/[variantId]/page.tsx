import { Box, Grid, Stack, Typography } from "@mui/material";
import { getItem } from "@/action/item.action";
import { getVariant, } from "@/action/product.variant.action";
import Session from "@/components/shared/session/session.component";
import ChipToggleActive from "@/components/shared/button/chip/chip.toggle.active.button";
import { toggleActiveVariant } from "@/action/item.variant.action";
import HeaderSession from "@/components/shared/session/header.session.component";
import EditItemVariant from "./edit.variant.item.button";
import { getVariantAttribute } from "@/action/variant.attribuite.action";
import { getItemAttributes } from "@/action/item.attribute.action";
import SubSession from "@/components/shared/session/sub.session.component";
import { getAllAttribute } from "@/action/attribute.action";
import CreateBillOfMaterialButton from "./create.bill.of.material.button";
import { getMaterialVariants } from "@/action/material.action";
import { getUnits } from "@/action/unit.action";
import { getBillOfMaterial } from "@/action/bill_of_material.action";
import { get_BOM_items } from "@/action/bill_of_material.item.action";
import EditBillOfMaterialItem from "./edit.BOM.item.button";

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
    const title = `${variant?.sku} `
    const subtitle = `${item?.name}`
    return (
        <Box>

            <HeaderSession
                title={title}
                subTitle={subtitle}
                button={
                    <ChipToggleActive
                        id={Number(variantId)}
                        name="variantId"
                        isActive={variant?.isActive}
                        onSubmit={toggleActiveVariant}
                    />
                }
            />


            <Session
                columns={{ xs: 1, md: 1 }}
                title="ข้อมูลทั่วไป"
                button={
                    <EditItemVariant
                        itemVariant={variant}
                        itemId={item?.id}
                        itemName={item?.name}
                        itemAttributes={itemAttributes}
                        variantAttribute={variantAttributes}
                        attributes={attributes}
                    />
                }
            >

                <SubSession >
                    {variantAttributes.map((_attribute, key) => (
                        <Stack direction={"row"} spacing={1} key={key}>
                            <Typography variant="subtitle2" color="textSecondary" >{_attribute.attribute?.name} :  </Typography>
                            <Typography variant="subtitle2" color="textPrimary" > {_attribute.value} </Typography>
                        </Stack>
                    ))}
                </SubSession>

                <SubSession>
                    <Stack direction={"row"} spacing={1} >
                        <Typography variant="subtitle2" color="textSecondary" >ราคา :  </Typography>
                        <Typography variant="subtitle2" color="textPrimary" >{variant?.price}</Typography>
                    </Stack>
                    <Stack direction={"row"} spacing={1} >
                        <Typography variant="subtitle2" color="textSecondary" >สต๊อกขั้นต่ำ :  </Typography>
                        <Typography variant="subtitle2" color="textPrimary" >{variant?.minimum_stock}</Typography>
                    </Stack>
                </SubSession>

            </Session>

            <Session
                title="ส่วนผสม"
                button={
                    <CreateBillOfMaterialButton
                        bomId={BOM?.id}
                        materials={materials}
                        units={units}
                    />
                }
            >
                {bill_of_material_items.map((_bill_item, key) =>
                    <Grid key={key} size={1} container columns={8} sx={{ alignItems: "center" }}>
                        <Grid size={5}> {_bill_item.variant?.sku} </Grid>
                        <Grid size={2}> {Number(_bill_item.quantity).toFixed(2)}  {_bill_item.unit?.symbol} </Grid>
                        <Grid size={1}>
                            <EditBillOfMaterialItem
                                bomId={BOM?.id}
                                bom_item={bill_of_material_items[key]}
                                materials={materials}
                                units={units}
                            />
                        </Grid>
                    </Grid>
                )}
            </Session>


        </Box>
    )

};
