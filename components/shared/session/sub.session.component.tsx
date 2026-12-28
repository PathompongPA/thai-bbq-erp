import { Grid, GridProps, Typography } from "@mui/material";
import React from "react";

type prop = {
    title?: string | undefined | null
    children: React.ReactNode
    columns?: GridProps["columns"]
    size?: GridProps["size"]
    // sx?: SxProps<Theme>
}

export default function SubSession({ title, children, columns = 1, size = 1 }: prop) {
    return (
        <Grid size={size} spacing={1} columns={columns} container sx={{ alignContent: "start" }}  >
            {title && <Typography sx={{ paddingBottom: 1 }} variant="subtitle1" >{title}</Typography>}
            {children}
        </Grid>
    )
};
