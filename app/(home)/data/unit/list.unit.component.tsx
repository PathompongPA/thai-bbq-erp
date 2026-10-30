"use client"

import { Unit } from "@/generated/prisma/client"
import { Grid, ListItemButton, Typography } from "@mui/material"
import EditUnitButton from "./edit.unit.button"
import EmptyResult from "@/components/shared/search/empty.result.search.component"

type prop = {
    units: Unit[]
}
export default function ListUnit({ units }: prop) {
    return (
        <Grid
            container
            size={1}
            columns={{ xs: 2, md: 4 }}
            spacing={2}
        >
            {units.length === 0 ?
                <EmptyResult /> :
                units.map((unit, key) => {
                    return (
                        <Grid key={key} size={1}  >
                            <ListItemButton sx={{ bgcolor: "divider", border: 1, borderColor: "divider", borderRadius: 4, padding: 3 }} key={key} >
                                <Grid container columns={5} spacing={2}>

                                    <Grid container size={3} columns={1} spacing={0}>
                                        <Grid size={1} component={Typography} variant="h6">{unit.name}</Grid>
                                        <Grid size={1} component={Typography} variant="subtitle1" color="textDisabled">{unit.name_en}</Grid>
                                    </Grid>

                                    <Grid
                                        sx={{
                                            display: "flex",
                                            justifyContent: "center",
                                            alignItems: "center",
                                        }}
                                        size={2}
                                        component={Typography}
                                        variant="h5"
                                        color="textSecondary"
                                    >
                                        ({unit.symbol})
                                    </Grid>

                                    <Grid size={5}>
                                        <EditUnitButton unit={unit} />
                                    </Grid>
                                </Grid>
                            </ListItemButton>
                        </Grid>
                    )
                })}
        </Grid>
    )

};
