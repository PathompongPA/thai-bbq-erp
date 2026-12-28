import { Grid, Typography } from "@mui/material";
import React from "react";

type prop = {
    children?: React.ReactNode
    button?: React.ReactNode
    tag?: React.ReactNode

    title?: string | undefined | null
    subTitle?: string | undefined | null
}

export default function HeaderSession({ children, title, subTitle, button, tag }: prop) {
    return (
        <Grid size={1} columns={1}  >
            <Grid container columns={12} size={1}  >
                <Grid size={{ xs: 6, md: 6 }} spacing={2} container columns={1}  >
                    <Grid spacing={1} size={1} >
                        <Typography component={Grid} variant="h5" >{title}</Typography>
                        <Typography component={Grid} variant="subtitle2" color="textDisabled" >{subTitle}</Typography>
                    </Grid>
                    {tag && (
                        <Grid size={1} spacing={1} >
                            {tag}
                        </Grid>
                    )}
                </Grid>
                <Grid
                    size={{ xs: 6, md: 6 }}
                    sx={{ display: 'flex', justifyContent: "end", alignItems: "center" }}
                >
                    {button}
                </Grid>
            </Grid>
            {children}
        </Grid >
    )
};
