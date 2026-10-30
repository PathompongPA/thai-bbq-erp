"use client"

import { Grid, } from "@mui/material";
import { Prisma } from "@/generated/prisma/client";
import ItemCard from "./card.item.component";

type prop = {
    items: Prisma.ItemGetPayload<{
        include: {
            itemType: true,
            warehouseType: true,
            supplier: true,
            item_attributes: true,
            variants: true
        }
    }>[] | []
    type: "products" | "materials"
}

export default function ListItems({ items, type }: prop) {
    return (
        <Grid
            component={Grid}
            container
            spacing={2}
            columns={{ xs: 1, md: 3 }}
            sx={{}}
        >
            {items.map((_item, key) =>
                <ItemCard item={_item} type={type} key={key} />
            )}
        </Grid>
    )
};