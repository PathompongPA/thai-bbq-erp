import { Variant_Attribute_Type } from "@/action/attribute.action";
import EditBillOfMaterialItem from "@/app/(home)/data/products/[id]/variant/[variantId]/edit.BOM.item.button";
import HeaderSession from "@/components/shared/session/header.session.component";
import Session from "@/components/shared/session/session.component";
import SubSession from "@/components/shared/session/sub.session.component";
import { Item_Variant, Prisma, Unit } from "@/generated/prisma/client";
import { Box, Grid, Stack, Typography } from "@mui/material";
import React from "react";

type prop = {
    buttonToggleActive?: React.ReactNode
    buttonEditItemVariant?: React.ReactNode
    buttonAddBillOfMaterial?: React.ReactNode
    buttonEditBillOfMaterial?: React.ReactNode
    variantAttributes: Variant_Attribute_Type[]
    | []
    variant: Item_Variant | null
    bill_of_material_items?: (
        Omit<
            Prisma.Bill_of_material_itemsGetPayload<{
                include: {
                    variant: true;
                    unit: true;
                    billOfMaterial: true;
                };
            }>,
            "quantity"
        > & {
            quantity: number;
        }
    )[] | [];
    materials: Prisma.Item_VariantGetPayload<{
        include: {
            item: true,
        }
    }>[] | []
    units: Unit[] | []

    type: "products" | "materials"
}

export default function ItemVariantDetailPage({ materials, units, type, bill_of_material_items, variant, variantAttributes, buttonToggleActive, buttonAddBillOfMaterial, buttonEditItemVariant }: prop) {
    const title = `${variant?.sku}`
    const subtitlte = `${""}`
    const isProduct = type === "products"
    return (
        <Box>
            <HeaderSession
                title={title}
                subTitle={subtitlte}
                button={buttonToggleActive}
            />


            <Session
                columns={{ xs: 1, md: 1 }}
                title="ข้อมูลทั่วไป"
                button={buttonEditItemVariant}
            >


                <SubSession >
                    {variantAttributes.map((_attribute, key) => (
                        <Stack direction={"row"} spacing={1} key={key}>
                            <Typography variant="subtitle2" color="textSecondary" >{_attribute.attributeValue?.code} :  </Typography>
                            <Typography variant="subtitle2" color="textPrimary" > {_attribute.attributeValue?.value} </Typography>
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

            {isProduct &&
                <Session
                    title="ส่วนผสม"
                    button={buttonAddBillOfMaterial}
                >
                    {bill_of_material_items?.map((_bill_item, key) =>
                        <Grid key={key} size={1} container columns={8} sx={{ alignItems: "center" }}>
                            <Grid size={5}> {_bill_item.variant?.sku} </Grid>
                            <Grid size={2}> {Number(_bill_item.quantity).toFixed(2)}  {_bill_item.unit?.symbol} </Grid>
                            <Grid size={1}>
                                <EditBillOfMaterialItem
                                    bomId={_bill_item.bill_of_materialId}
                                    bom_item={bill_of_material_items[key]}
                                    materials={materials}
                                    units={units}
                                />
                            </Grid>
                        </Grid>
                    )}
                </Session>
            }


        </Box>
    )
};
