"use client"
import { createProduct } from "@/action/item.action";
import { Autocomplete, Checkbox, FormControlLabel, FormGroup, Grid, Input, Slider, Stack, TextField, Typography, } from "@mui/material";

import React, { useState } from "react";
import type { Item_type, Supplier, Unit, Warehouse_type } from "@/generated/prisma/client";
import ButtonDialogForm from "../../../../components/shared/button/button.dialog.create.component";
import { Attribute_Type } from "@/action/attribute.action";

type prop = {
    itemTypes: Item_type[]
    attribute: Attribute_Type[]
    warehouse_type: Warehouse_type[]
    suppliers: Supplier[]
    units: Unit[]
    name?: string
    titleBtn?: string
    type: "FG" | "RAW"
}

export default function CreateItemButton({ titleBtn = "เพิ่มรายการ", name = "", itemTypes, attribute, warehouse_type, suppliers, units, type = "RAW" }: prop) {

    const [dayOfInventory, setDayOfInventory] = useState<number>(30)
    const [warehouseTypeId, setWarehouseTypeId] = useState<number | undefined>(undefined)
    const [supplierId, setSupplierId] = useState<number | undefined>(undefined)
    const [unit, setUnit] = useState<number | undefined>(undefined)

    const onChangeDayOfInventory = (e: Event, newState: number) => { setDayOfInventory(newState) }
    const onChangeWarehouseType = (newState: number | undefined) => { setWarehouseTypeId(newState) }
    const onChangeSupplier = (newState: number | undefined) => { setSupplierId(newState) }
    const onChangeUnit = (newState: number | undefined) => { setUnit(newState) }

    const itemType = itemTypes.find((itemType) => itemType.code === type)
    return (

        <ButtonDialogForm
            title={titleBtn}
            onSubmit={createProduct}
        >
            <Input name="itemTypeId" value={itemType?.id} hidden />
            <Stack
                spacing={{ xs: 1, md: 2 }}
            >
                <TextField
                    required
                    label="ชื่อภาษาไทย"
                    name="name"
                    defaultValue={name}
                    fullWidth
                />

                <TextField
                    label="ชื่ออังกฤษ"
                    name="name_en"
                    fullWidth
                />

                <TextField
                    label="ชื่อย่อ"
                    name="code"
                    fullWidth
                />


                <Input name="warehouseTypeId" value={warehouseTypeId || 0} hidden />
                <Autocomplete
                    fullWidth
                    onChange={(e, value) => { onChangeWarehouseType(value?.id) }}
                    options={warehouse_type}
                    getOptionLabel={(option) => option.name}
                    renderInput={(params) => (
                        <TextField
                            {...params}
                            label="ประเภทการจัดเก็บ"
                            required
                        />
                    )}
                />

                <Input name="supplierId" value={supplierId || 0} hidden />
                {type === "RAW" &&
                    <Autocomplete
                        fullWidth
                        onChange={(e, value) => { onChangeSupplier(value?.id) }}
                        options={suppliers}
                        getOptionLabel={(option) => option.name}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                label="ซัพพลายเออร์"
                                required
                            />
                        )}
                    />
                }

                <Input name="unitId" value={unit || 0} hidden />
                <Autocomplete
                    fullWidth
                    onChange={(e, value) => { onChangeUnit(value?.id) }}
                    options={units}
                    getOptionLabel={(option) => option.name}
                    renderInput={(params) => (
                        <TextField
                            {...params}
                            label="หน่วย"
                            required
                        />
                    )}
                />
            </Stack>

            <Typography> อายุในการเก็บ ({dayOfInventory} วัน)</Typography>
            <Slider
                aria-label="Temperature"
                onChange={onChangeDayOfInventory}
                value={dayOfInventory}
                shiftStep={0}
                step={1}
                min={1}
                max={60}
                name="dayOfInventory"
            />

            <Typography>ข้อมูลที่ต้องการเก็บ</Typography>
            <FormGroup >
                <Grid container columns={{ xs: 2, md: 6 }}>
                    {attribute.map((_item, key) => {
                        return (
                            <Grid key={key} size={1}>
                                <FormControlLabel
                                    control={
                                        <Checkbox
                                            id={`attribute-${_item.id}`}
                                            name={"attributeIds"}
                                            value={_item.id}
                                            defaultChecked
                                        />
                                    }
                                    label={_item.name}
                                />
                            </Grid>
                        )
                    }
                    )}
                </Grid>
            </FormGroup>

        </ButtonDialogForm>
    )

};
