import type { Item_Variant_Type } from "@/action/item.variant.action"
import type { Prisma } from "@/generated/prisma/client"
import { Grid, ListItemButton, Stack, Typography } from "@mui/material"
import Link from "next/link"
type prop = {
    item_variants: Item_Variant_Type[]
    link: string,
    type: "products" | "materials"
    isActive: true | false
    itemAttributes: Prisma.Item_attributeGetPayload<{
        include: {
            attribute: true
        }
    }>[] | []
    variant: Item_Variant_Type
    name: string | undefined | null
}

export default function CardItemVariant({ name, link, isActive, itemAttributes, variant }: prop) {
    return (
        <Grid size={1}  >
            <ListItemButton LinkComponent={Link} href={link} sx={{ borderRadius: 2, bgcolor: isActive ? "divider" : "action.selected", border: 1, borderColor: "divider" }}>
                <Stack >
                    <Typography variant="caption" color={isActive ? "success" : "textDisabled"}>{isActive ? "เปิดใช้งาน" : "ปิดใช้งาน"}</Typography>
                    {itemAttributes?.map((_itemAttribute, key) => {
                        const value = variant.variantAttribute.find(
                            (_variantAtt) =>
                                _variantAtt.attributeValue?.attribute?.id ===
                                _itemAttribute?.attribute?.id,
                        )?.attributeValue?.value
                        return (
                            <Typography color={variant.isActive ? "textPrimary" : "textDisabled"} key={key}>{_itemAttribute.attribute?.name} : {value ? value : " - "}</Typography>
                        )
                    })}
                    <Typography variant="caption" color="textDisabled">{name ?? " - "}</Typography>
                </Stack>
            </ListItemButton>
        </Grid>
    )

};
