import type { Warehouse_type } from "@/generated/prisma/client";
import { Grid, ListItemButton, Stack, Typography } from "@mui/material";
import ButtonEditWarehouseType from "./button.edit.warehouse.type";

type prop = {
    items: Warehouse_type[]
    search: string
    warehouse_type: Warehouse_type[]
}

export default function ListWarehouseType({ items, warehouse_type }: prop) {

    return (
        <Grid container columns={{ xs: 2, md: 4 }} spacing={2} >
            {items.map((_item, key) => {
                return (
                    <Grid key={key} size={1}  >
                        <ListItemButton
                            key={key}
                            sx={{
                                padding: 3,
                                bgcolor: "divider",
                                borderRadius: 4,
                                border: 1,
                                borderColor: "divider"
                            }}
                        >
                            <Stack spacing={2} sx={{ width: "100%" }} >
                                <Stack >
                                    <Typography noWrap variant="h6">{_item.name}</Typography>
                                    <Typography variant="subtitle2" color="textDisabled" >{_item.name_en ?? " - "}</Typography>
                                    <Typography noWrap variant="subtitle1" color="textDisabled">
                                        อุณหภูมิ ({_item.minTemperature ?? "NaN"} ถึง {_item.maxTemperature ?? "NaN"} °C )
                                    </Typography>
                                </Stack>
                                <ButtonEditWarehouseType warehouse_type={warehouse_type[key]} />
                                {/* <CreateWarehouseTypeButton /> */}
                            </Stack>
                        </ListItemButton>
                    </Grid>
                )
            })}
        </Grid>
    )
};
