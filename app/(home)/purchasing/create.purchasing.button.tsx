"use client"

import { useRouter } from "next/navigation"
import {
    useActionState,
    useEffect,
    useRef,
    useState,
} from "react";
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
import CheckBoxIcon from '@mui/icons-material/CheckBox';
import { Material_Variant_Type } from "@/action/material.action";
import { Alert, Box, Button, Checkbox, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Grid, IconButton, ListItemButton, ListItemText, Stack, Table, TableBody, TableCell, TableHead, TableRow, TextField, Typography } from "@mui/material";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CheckIcon from '@mui/icons-material/Check';
import DoNotDisturbOnIcon from '@mui/icons-material/DoNotDisturbOn';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import { Supplier } from "@/generated/prisma/client";
import { action_init_state } from "@/action";
import { create_purchasing_request } from "@/action/purchasing.action";
import DriveFileRenameOutlineIcon from '@mui/icons-material/DriveFileRenameOutline';


interface Create_Purchases_Request {
    material_variants: Material_Variant_Type[]
    suppliers: Supplier[]
    purchasePurposes: import("@/prisma/seed/purchases.request.purpose").PurchaseRequestPurpose_Type[] | []
}

type SelectedVariant_Type = {
    quantity: number,
    variant: Material_Variant_Type
}
export default function CreatePurchasingRequestButton({ material_variants, suppliers, purchasePurposes }: Create_Purchases_Request) {
    const [selectedVariants, setSelectedVariants] = useState<{ quantity: number, variant: Material_Variant_Type }[]>([])
    const [searchText, setSearchText] = useState("")
    const onSearchTextChange = (text: string) => {
        setSearchText(text)
        setFilteredMaterials(filterMaterials(text))
    }
    const [step, setStep] = useState(1)
    const [purchasePurpose, setPurchasePurpose] = useState<import("@/prisma/seed/purchases.request.purpose").PurchaseRequestPurpose_Type | null>(null)

    const [filteredMaterials, setFilteredMaterials] = useState<Material_Variant_Type[]>(material_variants)
    const [fillterSupplier, setFillterSupplier] = useState<Supplier[]>(suppliers)
    const [state, formAction, isPending] = useActionState(
        create_purchasing_request,
        action_init_state
    )
    const router = useRouter()

    const onSelectVariant = (variant: Material_Variant_Type) => {
        setSelectedVariants(current => {
            const existing = current.find(item => item.variant.id === variant.id)
            return existing
                ? current.map(item => item.variant.id === variant.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item)
                : [...current, { quantity: 1, variant }]
        })
        setSearchText("")
    }


    const onSelectPurchasePurpose = (option: import("@/prisma/seed/purchases.request.purpose").PurchaseRequestPurpose_Type) => {
        setStep(step + 1)
        setPurchasePurpose(option)
    }
    const [isOpenDialog, setIsOpenDialog] = useState(false)
    const resetStep = () => {
        setStep(1)
    }
    const resetPurchasePurpose = () => {
        setPurchasePurpose(null)
    }
    const resetSelectedVariants = () => {
        setSelectedVariants([])
    }

    const on = {
        closeDialog: () => { setIsOpenDialog(false); resetStep(); resetPurchasePurpose(); resetSelectedVariants(); resetSelectedVariants() },
        toggleDialog: () => { setIsOpenDialog(!isOpenDialog); resetStep(); resetPurchasePurpose(); resetSelectedVariants(); },
        clickNextButton: () => { setStep(step + 1) },
        clickBackButton: () => {
            if (step === 1) on.closeDialog()
            if (step > 1) setStep(step - 1)
        },
        removeVariant: (id: number) => {
            setSelectedVariants(selectedVariants.filter(v => v.variant.id !== id))
        },
        incrementQuantity: (id: number) => {
            const variant = selectedVariants.find(v => v.variant.id === id)
            if (variant) {
                setSelectedVariants(selectedVariants.map(v => v.variant.id === id ? { ...v, quantity: v.quantity + 1 } : v))
            }
        },
        decrementQuantity: (id: number) => {
            const variant = selectedVariants.find(v => v.variant.id === id)
            if (variant) {
                if (variant.quantity > 1) {
                    setSelectedVariants(selectedVariants.map(v => v.variant.id === id ? { ...v, quantity: v.quantity - 1 } : v))
                } else {
                    setSelectedVariants(selectedVariants.filter(v => v.variant.id !== id))
                }
            }
        },
        clickSelectProductButton: () => {
            setStep(2)
        },
        addFilterSupplier: (_suppliers: Supplier) => {
            // if filter supplier has supplier id , remove it from the filter
            // if filter supplier amount same suppliers, remove all filters and add new one


            if (fillterSupplier === suppliers) {
                setFillterSupplier([_suppliers]);
            }
            if (fillterSupplier.some(s => s.id === _suppliers.id)) {
                setFillterSupplier(fillterSupplier.filter(s => s.id !== _suppliers.id))
                return;
            }
            setFillterSupplier((filterSupplier) => { return [...filterSupplier, _suppliers] })
        }
    }

    const findSelectedVariant = (material: Material_Variant_Type) => {
        return selectedVariants.find(variant => variant.variant.id === material.id) !== undefined
    }

    const filterMaterials = (query: string) => {
        return material_variants.filter(material => material.item?.name?.toLowerCase().includes(query.toLowerCase()) && (fillterSupplier.length === 0 || fillterSupplier.some(s => s.id === material.item?.supplier?.id)))
    }
    const previousState = useRef(state);
    const closeRef = useRef(on.closeDialog);

    useEffect(() => {
        closeRef.current = on.closeDialog;
    }, [on.closeDialog]);

    useEffect(() => {
        if (state !== previousState.current) {
            previousState.current = state;
            if (isOpenDialog && state.success) {
                closeRef.current();
                router.refresh();
            }
        }
    }, [isOpenDialog, router, state])

    return (
        <Box sx={{ select: "none", userSelect: "none", pointerEvents: "auto" }}>
            <Button
                onClick={() => setIsOpenDialog(true)}
                variant="contained"
                startIcon={<DriveFileRenameOutlineIcon fontSize="large" />}
            >
                สร้างคำขอสั่งซื้อ
            </Button>
            <Dialog
                open={isOpenDialog}
                onClose={on.closeDialog}
                onToggle={on.toggleDialog}
                fullWidth
                maxWidth="md"
                sx={{ minWidth: "xs" }}
                slotProps={{ paper: { sx: { height: "90vh", padding: 1 } } }}
            >
                <DialogTitle>
                    <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                        <DialogContentText>
                            <ButtonBack onClick={on.clickBackButton} />
                        </DialogContentText>
                        <Stack>
                            สร้างคำขอสั่งซื้อ
                            <DialogContentText variant="subtitle2"> {`${step}/3 ${steps[step - 1].title}`} </DialogContentText>
                        </Stack>
                    </Stack>
                </DialogTitle>

                {step === 1 &&
                    <DialogContent>
                        <Grid container spacing={2} columns={{ xs: 1, md: 2 }}>
                            {purchasePurposes.map(option => (
                                <PurchasesTypeCard
                                    key={option.title}
                                    purchasePurpose={option}
                                    disable={false}
                                    isSelected={purchasePurpose?.title === option.title}
                                    onClick={() => onSelectPurchasePurpose(option)}
                                />
                            ))}
                        </Grid>
                    </DialogContent>
                }
                {
                    step === 2 &&
                    <DialogContent  >
                        <Stack spacing={2} sx={{}}>
                            <TextField
                                fullWidth
                                variant="outlined"
                                placeholder="ค้นหาวัตถุดิบ"
                                label="ค้นหาวัตถุดิบ"
                                value={searchText}
                                onChange={(e) => onSearchTextChange(e.target.value)}
                            />
                            <Grid container spacing={2} columns={{ xs: 1, md: 4 }} sx={{ height: 350, minHeight: "sm", }}>
                                {filteredMaterials.map(material => {
                                    return (<MaterialVariantCard key={material.id} material={material} onClick={() => onSelectVariant(material)} isSelected={findSelectedVariant(material)} />)
                                }
                                )}
                            </Grid>
                        </Stack>
                        <Typography variant="h6" sx={{ padding: 1 }}>
                            {`เลือกแล้ว ${selectedVariants.length} รายการ `}
                        </Typography>
                    </DialogContent>}
                {step === 3 &&
                    <DialogContent>
                        <Typography variant="subtitle2" sx={{ padding: 1 }}>วัตถุประสงค์การสั่งซื้อ</Typography>
                        {purchasePurpose && (
                            <PurchasesTypeCard purchasePurpose={purchasePurpose} onClick={() => { }} isSelected={true} />
                        )}
                        <Table size="small">
                            <TableHead>
                                <TableRow>
                                    <TableCell>รายการ</TableCell>
                                    <TableCell align="right">จำนวน</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody >
                                {selectedVariants.length > 0 && selectedVariants.map((variant, key) => (
                                    <TableRow key={key}>
                                        <TableCell>
                                            {`#${key + 1}`}
                                            {variant.variant.item?.name} - {variant.variant.sku}</TableCell>
                                        <TableCell align="justify" sx={{}}>
                                            <DisplayQuantity quantity={variant.quantity} variant={variant} on={{ incrementQuantity: on.incrementQuantity, decrementQuantity: on.decrementQuantity }} />
                                        </TableCell>
                                    </TableRow>
                                ))}
                                {
                                    selectedVariants.length === 0 && (
                                        <TableRow>
                                            <TableCell colSpan={2} align="center">
                                                <Stack sx={{ alignContent: "center", alignItems: "center", height: "100%", padding: 4 }} spacing={2}>
                                                    <Typography variant="subtitle2"> ไม่มีรายการที่เลือก </Typography>
                                                    <Button sx={{ width: "fit-content" }} onClick={on.clickSelectProductButton}>กลับไปเลือกสินค้า</Button>
                                                </Stack>
                                            </TableCell>
                                        </TableRow>
                                    )
                                }
                            </TableBody>
                        </Table>
                    </DialogContent>
                }
                <DialogActions sx={{ height: 60 }} >
                    <form action={formAction} >
                        <input
                            type="hidden"
                            name="plantDate"
                            value={new Date().toISOString().split("T")[0]}
                        />
                        <input
                            type="hidden"
                            name="selectedVariants"
                            value={JSON.stringify(selectedVariants)}
                        />
                        <input
                            type="hidden"
                            name="purchaseRequestPurposeId"
                            value={purchasePurpose?.id ?? 1}
                        />
                        {step === 2 && selectedVariants.length > 0 && (
                            <Button
                                type="button"
                                hidden={!purchasePurpose}
                                onClick={on.clickNextButton}
                                variant="contained"
                            >
                                ถัดไป
                            </Button>
                        )}
                        {step === 3 && (
                            <ButtonConfirm disable={isPending} />
                        )}
                    </form>
                </DialogActions>
                {state.error != null && (
                    <Alert severity="error" sx={{ mx: 2, mb: 2 }}>
                        {String(state.error)}
                    </Alert>
                )}
            </Dialog>
        </Box >
    )
};


function DisplayQuantity({ quantity, variant, on }: { quantity: number, variant: SelectedVariant_Type, on: { incrementQuantity: (id: number) => void, decrementQuantity: (id: number) => void } }) {
    return (
        <Stack direction="row" spacing={1} sx={{ alignItems: "center", justifyContent: "end", width: "100%" }} >
            <ButtonDecrementQuantity onClick={() => { on.decrementQuantity(variant.variant.id); }} />
            <Typography variant="body2"> {`${quantity}`} </Typography>
            <ButtonIncrementQuantity onClick={() => { on.incrementQuantity(variant.variant.id); }} />
        </Stack>
    );
}

function ButtonIncrementQuantity({ onClick }: { onClick: () => void }) {
    return (
        <IconButton onClick={onClick} color="primary" sx={{ width: "fit-content" }} >
            <AddCircleIcon />
        </IconButton>
    );
}

function ButtonDecrementQuantity({ onClick }: { onClick: () => void }) {
    return (
        <IconButton onClick={onClick} color="primary" sx={{ width: "fit-content" }}  >
            <DoNotDisturbOnIcon />
        </IconButton>
    );
}
function ButtonConfirm({ disable }: { disable: boolean }) {
    return (
        <Button variant="contained" startIcon={<CheckIcon />} type="submit" disabled={disable}>
            ยืนยันการสร้างรายการ
        </Button>
    );
}
function ButtonBack({ onClick }: { onClick: () => void }) {
    return (
        <IconButton onClick={onClick} color="primary" sx={{ width: "fit-content" }} >
            <ArrowBackIcon />
        </IconButton>
    );
}

// function SupplierCard() {
//     return (
//         <Grid>
//             <Button>เลือกผู้จัดจำหน่าย</Button>
//         </Grid>
//     )
// }

// function MaterialTypeCard({ material, onClick, isSelected }: { material: Material_Variant_Type, onClick: () => void, isSelected: boolean }) {
//     return (
//         <Grid size={1} sx={{ padding: 1 }} >
//             <ListItemButton onClick={onClick} sx={{ bgcolor: isSelected ? "secondary.main" : "divider", borderRadius: 2, }}>
//                 <Checkbox checked={isSelected} onClick={onClick} />
//                 <ListItemText primary={material.item?.name} />
//                 <ListItemText secondary={material.sku} />
//             </ListItemButton>
//         </Grid>
//     );
// }

function MaterialVariantCard({ material, onClick, isSelected }: { material: Material_Variant_Type, onClick: () => void, isSelected: boolean }) {
    const price = `${material.price?.toLocaleString()} บาท`;
    const attributes = material.variantAttribute
        .map(attribute => attribute.attributeValue?.value)
    const name = `${material.item?.name} ${attributes.join(" ")}`;
    return (
        <Grid size={1} sx={{ padding: 1 }} >
            <ListItemButton onClick={onClick} sx={{ bgcolor: isSelected ? "secondary.main" : "divider", borderRadius: 4 }}>
                <Checkbox checked={isSelected} onClick={onClick} />
                <ListItemText
                    primary={price}
                    secondary={
                        <>
                            <Typography variant="body2" component="span">{name}</Typography>
                        </>
                    } />
            </ListItemButton>
        </Grid >
    );
}

type PurchasePurpose_Type = {
    title: string,
    description: string,
    disable?: boolean
};

function PurchasesTypeCard({ purchasePurpose, onClick, isSelected, disable }: { disable?: boolean, purchasePurpose: PurchasePurpose_Type, onClick: () => void, isSelected: boolean, }) {
    return (
        <Grid size={1} >
            <ListItemButton
                disabled={purchasePurpose?.disable || disable}
                onClick={purchasePurpose?.disable || disable ? undefined : onClick}
                sx={{ height: "100%", maxWidth: "xs", borderRadius: 4, padding: 2, borderColor: isSelected ? "primary.main" : "divider", bgcolor: isSelected ? "secondary.main" : "divider", pointerEvents: purchasePurpose?.disable || disable ? "none" : "auto" }}
            >
                <Stack direction="row" sx={{ width: "100%", height: "100%", display: "flex", justifyContent: "center", alignItems: "center" }}>
                    <Checkbox checked={isSelected && !(purchasePurpose?.disable || disable)} disabled={purchasePurpose?.disable || disable} icon={<CheckBoxOutlineBlankIcon />} checkedIcon={<CheckBoxIcon />} />
                    <ListItemText primary={purchasePurpose?.title} secondary={purchasePurpose?.description} />
                </Stack>
            </ListItemButton >
        </Grid>
    );
}
const steps = [
    {
        title: "เลือกวัตถุประสงค์การจัดซื้อ",
        description: "กรุณาเลือกวัตถุประสงค์การจัดซื้อที่ต้องการ"
    },
    {
        title: "เลือกวัตถุดิบ",
        description: "กรุณาเลือกวัตถุดิบที่ต้องการจัดซื้อ"
    },
    {
        title: "ยืนยันการจัดซื้อ",
        description: "ตรวจสอบรายละเอียดการจัดซื้อและยืนยัน"
    }
];