"use client"

import { changeToComplete, Manufacturings_Type } from "@/action/manufacturing.action";
import FormConfirm from "./form.confirm.component"
import VerifiedIcon from '@mui/icons-material/Verified';
import { Box, Grid, IconButton, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Typography } from "@mui/material";
import { useState } from "react";
import RemoveCircleIcon from '@mui/icons-material/RemoveCircle';
import AddCircleIcon from '@mui/icons-material/AddCircle';

type Confirm_Manufacturing_Button = {
    mf: Manufacturings_Type
}

export default function ConfirmManufacturingButton({ mf }: Confirm_Manufacturing_Button) {
    const [item, setItem] = useState(mf?.products)
    const increateQuantity = (_id: number) => {
        setItem((_state) =>
            _state?.map((_item) => _item.id === _id ? { ..._item, plannedQuantity: _item.plannedQuantity + 1 } : _item)
        )
    }
    const decreateQuantity = (_id: number) => {
        setItem((_state) =>
            _state?.map((_item) => _item.id === _id && _item.plannedQuantity > 0 ? { ..._item, plannedQuantity: _item.plannedQuantity - 1 } : _item)
        )
    }
    const actionName = "ยืนยันการผลิต"
    return (
        <FormConfirm
            title={actionName}
            buttonName={actionName}
            action={changeToComplete}
            buttonIcon={< VerifiedIcon />}
        >
            <TextField name="mf_id" value={mf?.id} hidden />
            <TextField value={JSON.stringify(item)} name="products" hidden />
            <Grid columns={1}>
                <TableContainer >
                    <Table size="small" >
                        <TableHead>
                            <TableRow>
                                <TableCell align="left" colSpan={3}>สินค้า</TableCell>
                                <TableCell align="center" colSpan={1}>กำหนด</TableCell>
                                <TableCell align="right" colSpan={1}>ผลิตจริง</TableCell>
                            </TableRow>
                        </TableHead>

                        <TableBody>
                            {item?.map((_item, key) =>
                                <TableRow key={key}>
                                    <TableCell colSpan={3}>{`${_item.itemVariant?.item?.name} - ${_item.itemVariant?.sku}`}</TableCell>
                                    <TableCell colSpan={1} align="center">{mf?.products[key].plannedQuantity}</TableCell>
                                    <TableCell colSpan={1} align="center"  >
                                        <Box sx={{ display: "flex", justifyContent: "flex-end", border: 1 }}>
                                            <Stack direction="row" sx={{ alignItems: "center", border: 1 }}>
                                                <IconButton
                                                    disabled={(mf?.products[key].plannedQuantity ?? 0) >= item[key].plannedQuantity}
                                                    onClick={() => decreateQuantity(_item.id)}
                                                >
                                                    <RemoveCircleIcon sx={{ opacity: .7 }} />
                                                </IconButton>

                                                <Typography sx={{ width: "2rem", textAlign: "center", userSelect: "none" }}>
                                                    {item[key].plannedQuantity}
                                                </Typography>

                                                <IconButton
                                                    onClick={() => increateQuantity(_item.id)}
                                                >
                                                    <AddCircleIcon color="primary" />
                                                </IconButton>
                                            </Stack>
                                        </Box>
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Grid>
        </FormConfirm >
    )

};
