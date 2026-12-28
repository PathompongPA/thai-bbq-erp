import { Prisma } from "@/generated/prisma/client";
import { Grid, ListItemButton, Stack, Typography } from "@mui/material";
import Link from "next/link";

type prop = {
    item: Prisma.ItemGetPayload<{
        include: {
            itemType: true,
            warehouseType: true,
            supplier: true,
            item_attributes: true,
            variants: true
        }
    }>
    type: "products" | "materials"
}
export default function ItemCard({ item, type }: prop) {
    const { id, name, name_en, variants } = item
    const quantity = variants.length
    const url = `/data/${type}/${id}`
    return (
        <Grid
            component={Grid}
            size={1}
            sx={{
                height: "100%",
            }}
        >
            <ListItemButton
                LinkComponent={Link}
                href={url}
                sx={{
                    height: "100%",
                    display: "flex",
                    padding: 0,
                    borderRadius: 4,
                    overflow: "hidden",
                    bgcolor: "divider",
                    border: 1,
                    borderColor: "divider"
                }} >
                <Grid container columns={12} sx={{ width: "100%", height: "100%" }} spacing={2}>
                    <Grid size={5} sx={{ bgcolor: "divider", aspectRatio: 1 / 1 }}></Grid>
                    <Grid size={7} spacing={2} sx={{ padding: 3, alignContent: "center" }} >
                        <Stack spacing={2}>
                            <Stack spacing={0}>
                                <Typography variant="h6" noWrap >{name ?? " - "} </Typography>
                                <Typography color="textSecondary" variant="caption"> {name_en ?? ` - `} </Typography>
                            </Stack>
                            <Stack spacing={0}>
                                <Typography color="textSecondary" variant="subtitle2">{quantity ?? ` 0 `} รูปแบบสินค้า</Typography>
                            </Stack>
                        </Stack>
                    </Grid>
                </Grid>
            </ListItemButton>
        </Grid>
    )
};
