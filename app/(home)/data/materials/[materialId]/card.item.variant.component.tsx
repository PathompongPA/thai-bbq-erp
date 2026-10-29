import { Prisma } from "@/generated/prisma/client"
import { Grid, ListItemButton, Stack, Typography } from "@mui/material"
import Link from "next/link"
type prop = {
    item_variants: Prisma.Item_VariantGetPayload<{
        include: {
            variantAttribute: {
                include: {
                    attribute: true,
                },
            },
        }
    }>[] | []
    link: string,
    type: "products" | "materials"
    isActive: true | false
    itemAttributes: Prisma.Item_attributeGetPayload<{
        include: {
            attribute: true
        }
    }>[] | []
    variant: Prisma.Item_VariantGetPayload<{
        include: {
            variantAttribute: {
                include: { attribute: true }
            }
        }
    }>
    name: string | undefined | null
}

export default function CardItemVariant({ name, link, isActive, itemAttributes, variant }: prop) {
    return (
        <Grid size={1}  >
            <ListItemButton LinkComponent={Link} href={link} sx={{ borderRadius: 2, bgcolor: isActive ? "divider" : "action.selected", border: 1, borderColor: "divider" }}>
                <Stack >
                    <Typography variant="caption" color={isActive ? "success" : "textDisabled"}>{isActive ? "เปิดใช้งาน" : "ปิดใช้งาน"}</Typography>
                    {itemAttributes?.map((_itemAttribute, key) => {
                        const value = variant.variantAttribute.filter((_variantAtt) => _variantAtt.attribute?.id === _itemAttribute?.attribute?.id)[0]?.value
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
