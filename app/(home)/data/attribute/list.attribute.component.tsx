"use client"
import { Attribute_Type } from "@/action/attribute.action"
import { Grid, ListItemButton, Stack, Typography } from "@mui/material"
import Link from "next/link"
type prop = {
    attributes: Attribute_Type[]
}
export default function Attributes({ attributes }: prop) {
    return (
        <Grid spacing={2} container columns={{ xs: 2, md: 5 }}>
            {attributes?.map((_attribute, key) => {
                const url = `/data/attribute/${_attribute.id}`
                return (
                    <Grid key={key} size={1}>
                        <ListItemButton key={key} sx={{ borderRadius: 2, p: 2, bgcolor: "divider" }} LinkComponent={Link} href={url} >
                            <Stack spacing={1}>
                                <Typography variant="h5" color="textPrimary"> {_attribute.name ?? " - "} </Typography>
                                <Typography variant="caption" color="textSecondary"> {_attribute.code ?? " - "} </Typography>
                                <Typography color="textDisabled"> {_attribute.attributeValue.length} รายการ </Typography>
                            </Stack>
                        </ListItemButton>
                    </Grid>
                )
            }
            )}
        </Grid>

    )
};
