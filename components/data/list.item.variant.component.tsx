"use client"

import { Grid, } from "@mui/material";
import { Prisma } from "@/generated/prisma/client";
import ItemCard from "@/app/(home)/data/materials/card.item.component";

type prop = {
    item_variant: Prisma.ItemGetPayload<{
        include: {
            itemType: true,
            warehouseType: true,
            supplier: true,
            item_attributes: true,
            variants: true
        }
    }>[]
}

export default function ListProducts({ item_variant }: prop) {
    return (
        <Grid
            component={Grid}
            container
            spacing={2}
            columns={{ xs: 1, md: 4 }}
            sx={{}}
        >
            {item_variant.map((_item, key) =>
                <ItemCard item={_item} type="products" key={key} />
            )}
        </Grid>
    )
};