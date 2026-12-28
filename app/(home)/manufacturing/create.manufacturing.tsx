
"use client"

import { createManufacturing } from "@/action/manufacturing.action";
import { ProductVariant, ProductVariants } from "@/action/product.variant.action";
import ButtonDialogForm from "@/components/shared/button/button.dialog.create.component";
import {
    Autocomplete,
    Box,
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Grid,
    IconButton,
    ListItemButton,
    Stack,
    TextField,
    Typography
} from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers";
import dayjs, { Dayjs } from "dayjs";
import { useMemo, useState } from "react";
import AddCircleIcon from '@mui/icons-material/AddCircle';
import RemoveCircleIcon from '@mui/icons-material/RemoveCircle';
import EmptyResult from "@/components/shared/search/empty.result.search.component";
import { User } from "@/generated/prisma/client";
import TaskAltIcon from '@mui/icons-material/TaskAlt';

type Create_Manufacturing_Button_Type = {
    userId: number | undefined
    products: ProductVariants
    users: User[] | []
}

export default function CreateManufacturingButton({ userId, products, users }: Create_Manufacturing_Button_Type) {
    const shifeDay = 1;

    const [startDate, setStartDate] = useState<Dayjs | null>(dayjs().add(shifeDay, "day"));
    const [endDate, setEndDate] = useState<Dayjs | null>(null);

    const [IncrementProductVariantState, setIncrementProductVariantState] = useState<boolean>(false);
    const [productVariants, setProductVariant] = useState<{ product: ProductVariant, plannedQuantity: number }[]>([]);
    const [search, setSearch] = useState<string>("");
    const [assignees, setAssignees] = useState<User[]>([]);

    // ค้นหาสินค้า
    const filteredProducts = useMemo(() => {
        const keyword = search.trim().toLowerCase();

        if (!keyword) return products;

        return products.filter((p) => {
            const searchable = [
                p.sku,
                p.item?.name,
                p.price.toString(),
            ];

            return searchable.some((value) =>
                value?.toLowerCase().includes(keyword)
            );
        });
    }, [products, search]);

    const onChangeSearch = (_newValue: string) => setSearch(_newValue);

    const onToggleIncrementProductVariant = () =>
        setIncrementProductVariantState(!IncrementProductVariantState);

    const onToggleProduct = (_product: ProductVariant) =>
        setProductVariant((_state) => {
            const isProductHasSelected = _state.find(
                (__state) => __state.product?.id === _product.id
            );

            if (isProductHasSelected) {
                return _state.filter(
                    (product) => product.product.id !== _product.id
                );
            } else {
                return [..._state, { product: _product, plannedQuantity: 1 }];
            }
        });

    const onIncrementProduct = (_product: number) =>
        setProductVariant((_state) =>
            _state.map((item) =>
                item.product.id === _product
                    ? { ...item, plannedQuantity: item.plannedQuantity + 1 }
                    : item
            )
        );

    const onReduceProduct = (_product: number) =>
        setProductVariant((_state) =>
            _state.map((item) =>
                item.product.id === _product
                    ? {
                        ...item,
                        plannedQuantity: item.plannedQuantity > 0
                            ? item.plannedQuantity - 1
                            : 0
                    }
                    : item
            )
        );

    return (
        <ButtonDialogForm title="สร้างคำสั่งผลิต" onSubmit={createManufacturing}>

            <TextField name="userId" value={userId} hidden required />
            <TextField name="products" value={JSON.stringify(productVariants)} hidden />
            <TextField name="assignees" value={JSON.stringify(assignees)} hidden />

            <Typography variant="h6" color="textPrimary">
                ข้อมูลทั่วไป
            </Typography>

            <Stack direction="row" sx={{ width: "100%" }} spacing={2}>
                <DatePicker
                    label="วันเริ่ม"
                    minDate={dayjs().add(shifeDay, "day")}
                    value={startDate}
                    onChange={setStartDate}
                    slotProps={{
                        textField: {
                            required: true,
                            fullWidth: true,
                            readOnly: true,
                            onClick: (event) => {
                                event.currentTarget.querySelector("button")?.click();
                            },
                        },
                    }}
                />

                <DatePicker
                    label="วันที่ต้องการ"
                    value={endDate}
                    onChange={setEndDate}
                    minDate={startDate ?? undefined}
                    slotProps={{
                        textField: {
                            required: true,
                            fullWidth: true,
                            readOnly: true,
                            onClick: (event) => {
                                event.currentTarget.querySelector("button")?.click();
                            },
                        }
                    }}
                />
            </Stack>

            <Autocomplete
                options={users ?? []}
                onChange={(_, newValue) => setAssignees(newValue)}
                renderInput={(params) => (
                    <TextField {...params} label="ผู้รับผิดชอบ" />
                )}
                getOptionLabel={(option) => option.name ?? ""}
                multiple
                fullWidth
            />

            <TextField
                hidden
                name="plannedStartAt"
                value={startDate?.isValid() ? startDate.toISOString() : ""}
            />

            <TextField
                hidden
                name="plannedEndAt"
                value={endDate?.isValid() ? endDate.toISOString() : ""}
            />

            <Stack spacing={2}>
                <Stack
                    direction="row"
                    sx={{
                        justifyContent: "space-between",
                        alignItems: "center",
                    }}
                >
                    <Typography variant="h6" color="textPrimary">
                        รายการสินค้า
                    </Typography>

                    <Button
                        variant="contained"
                        onClick={() => setIncrementProductVariantState(true)}
                    >
                        เลือกสินค้า
                    </Button>
                </Stack>

                <Stack sx={{ minHeight: "35vh" }}>
                    {productVariants.length === 0 ? (
                        <EmptyResult />
                    ) : (
                        productVariants.map((_product, key) => (
                            <Stack
                                key={_product.product.id}
                                direction="row"
                                spacing={2}
                                sx={{
                                    alignItems: "center",
                                    justifyContent: "space-between"
                                }}
                            >
                                <Stack direction="row" spacing={2}>
                                    <Typography variant="subtitle2" color="textSecondary">
                                        {key + 1}
                                    </Typography>

                                    <Typography variant="subtitle2">
                                        {_product.product.item?.name} - {_product.product.sku}
                                    </Typography>
                                </Stack>

                                <Stack direction="row" sx={{ alignItems: "center" }}>
                                    <IconButton onClick={() => onReduceProduct(_product.product.id)}>
                                        <RemoveCircleIcon color="disabled" />
                                    </IconButton>

                                    <Typography align="center" sx={{ width: "2rem" }}>
                                        {_product.plannedQuantity}
                                    </Typography>

                                    <IconButton onClick={() => onIncrementProduct(_product.product.id)}>
                                        <AddCircleIcon color="primary" fontSize="medium" />
                                    </IconButton>
                                </Stack>
                            </Stack>
                        ))
                    )}
                </Stack>
            </Stack>

            <Dialog
                open={IncrementProductVariantState}
                onClose={onToggleIncrementProductVariant}
                fullWidth
                maxWidth="sm"
                slotProps={{
                    paper: {
                        sx: {
                            minHeight: "70vh",
                            maxHeight: "85vh",
                        }
                    }
                }}
            >
                <DialogTitle>
                    <Stack spacing={2}>
                        <Typography variant="h5">
                            เพิ่มรายการ
                        </Typography>

                        <TextField
                            label="ค้นหาสินค้า"
                            value={search}
                            onChange={(e) => onChangeSearch(e.target.value)}
                            fullWidth
                        />
                    </Stack>
                </DialogTitle>

                <DialogContent
                    sx={{
                        minHeight: "45vh",
                        overflowY: "auto",
                    }}
                >
                    <Stack spacing={2} sx={{ width: "100%", padding: 1 }}>
                        <Grid container columns={{ xs: 1, md: 2 }} spacing={2}>
                            {filteredProducts.length === 0 ? (
                                <Grid size={12}>
                                    <EmptyResult />
                                </Grid>
                            ) : (
                                filteredProducts.map((product) => {
                                    const isSelect = productVariants.some(
                                        (variant) =>
                                            variant.product.id === product.id &&
                                            variant.plannedQuantity > 0
                                    );

                                    return (
                                        <Grid
                                            component={Box}
                                            key={product.id}
                                            size={1}
                                            sx={{
                                                borderRadius: 4,
                                                border: 2,
                                                borderColor: isSelect
                                                    ? "primary.main"
                                                    : "divider",
                                                bgcolor: isSelect
                                                    ? "secondary.main"
                                                    : ""
                                            }}
                                        >
                                            <ListItemButton
                                                onClick={() => onToggleProduct(product)}
                                                sx={{ borderRadius: 4 }}
                                            >
                                                <Stack
                                                    direction="row"
                                                    sx={{
                                                        alignItems: "center",
                                                        justifyContent: "space-between",
                                                        width: "100%"
                                                    }}
                                                >
                                                    <Stack sx={{ padding: 2 }} spacing={0}>
                                                        <Typography variant="subtitle1">
                                                            {product.item?.name}
                                                        </Typography>

                                                        <Typography variant="caption" color="textDisabled">
                                                            {product.sku}
                                                        </Typography>

                                                        <Typography variant="subtitle2">
                                                            ราคา : {product.price}
                                                        </Typography>
                                                    </Stack>

                                                    <TaskAltIcon
                                                        sx={{
                                                            display: isSelect ? "flex" : "none"
                                                        }}
                                                        color="primary"
                                                    />
                                                </Stack>
                                            </ListItemButton>
                                        </Grid>
                                    );
                                })
                            )}
                        </Grid>
                    </Stack>
                </DialogContent>

                <DialogActions>
                    <Button onClick={onToggleIncrementProductVariant}>
                        ปิด
                    </Button>

                </DialogActions>
            </Dialog>
        </ButtonDialogForm>
    );
}
