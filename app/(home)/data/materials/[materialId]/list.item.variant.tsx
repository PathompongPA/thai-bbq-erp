'use client'

import { Item_Variant_Type } from "@/action/item.variant.action"
import { Prisma } from "@/generated/prisma/client"
import { Box, Grid, ListItemButton, Stack, Typography, } from "@mui/material"
import Link from "next/link"

type itemIncludeItemtype = Prisma.ItemGetPayload<{
    include: {
        itemType: true
    }
}>

type List_Variant_Items_Type = {
    itemVariants: Item_Variant_Type[] | []
    item: itemIncludeItemtype | null
    itemAttributes: Prisma.Item_attributeGetPayload<{
        include: {
            attribute: true
        }
    }>[] | null
    type?: "products" | "materials"
}

export default function ListVariantItems({ item, itemVariants, type = "products" }: List_Variant_Items_Type) {
    return itemVariants && itemVariants?.length > 0 ? (
        <Grid container columns={{ xs: 1, md: 4 }} size={1} spacing={1} >
            {itemVariants?.map((itemVariant, key) => {
                const url = `/data/${type}/${item?.id}/variant/${itemVariant.id}`
                return (
                    <Grid key={key} size={1}  >
                        <ListItemButton LinkComponent={Link} href={url} sx={{ borderRadius: 2, bgcolor: itemVariant.isActive ? "divider" : "action.selected", border: 1, borderColor: "divider" }}>
                            <Stack >
                                <Typography variant="caption" color={itemVariant?.isActive ? "success" : "textDisabled"}>{itemVariant?.isActive ? "เปิดใช้งาน" : "ปิดใช้งาน"}</Typography>
                                {itemVariant.variantAttribute.map((_attributeValue, key) => {
                                    const attributeName = _attributeValue.attributeValue?.attribute?.code
                                    const attributeValue = _attributeValue.attributeValue?.code
                                    const title = `${attributeName} : ${attributeValue}`
                                    return (
                                        <Typography color={itemVariant.isActive ? "textPrimary" : "textDisabled"} key={key}>{title}</Typography>
                                    )
                                })}
                                <Typography variant="caption" color="textDisabled">{item?.name}</Typography>
                            </Stack>
                        </ListItemButton>
                    </Grid>
                )
            })}
        </Grid >
    ) : (
        <Typography color="textDisabled" sx={{ width: "100%", padding: 2 }} align="center" > ยังไม่มีรุ่นย่อย</Typography >
    )

};

