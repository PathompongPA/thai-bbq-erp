
import { getManufacturing, Manufacturings_Type } from "@/action/manufacturing.action";
import HeaderSession from "@/components/shared/session/header.session.component";
import Session from "@/components/shared/session/session.component";
import SubSession from "@/components/shared/session/sub.session.component";

import {
    Box,
    Grid,
    Link,
    Stack,
    Typography,
    SpeedDialAction,
    SpeedDial,
} from "@mui/material";

import { getAllMfOperationStatus } from "@/action/manufacturing.operation.status.action";
import BlockIcon from '@mui/icons-material/Block';
import dayjs from "dayjs";
import "dayjs/locale/th";
import buddhistEra from "dayjs/plugin/buddhistEra";
import ManufacturingActionButton from "./manufacturing.action.button";
import MenuIcon from '@mui/icons-material/Menu';
import OperationStatusStepper from "./oparation.status.stepper";

dayjs.extend(buddhistEra);

type Manufacturing_Page_Type = {
    params: Promise<{ code: string }>
};

const toThaiFormat = (date: Date | undefined | null) =>
    date ? dayjs(date).locale("th").format("DD MMMM BBBB") : " - ";

export default async function ManufacturingCodePage({
    params
}: Manufacturing_Page_Type) {

    const { code } = await params;

    const manufacturing: Manufacturings_Type = await getManufacturing(code);
    const operationStatus = await getAllMfOperationStatus();

    // Status
    const mf_operation = manufacturing?.manufacturingOperationStatus;

    // Operation Stepper
    const operations = operationStatus.slice(0, 3);

    const activeIndex = operations.findIndex(
        op => op.name === mf_operation?.name
    );

    // General information
    const title = "คำสั่งผลิต";
    const subtitle = code;

    const createAt = toThaiFormat(manufacturing?.createdAt);
    const plannedStart = toThaiFormat(manufacturing?.plannedStartAt);
    const plannerStartAt = toThaiFormat(manufacturing?.plannedEndAt);
    const actualStateAt = toThaiFormat(manufacturing?.actualStartAt);
    const actualEndAt = toThaiFormat(manufacturing?.actualEndAt);

    const assigned = manufacturing?.user_assigned;

    const assignee = manufacturing?.assignee
        ?.map(user => user.user?.name)
        .filter(Boolean)
        .join(" , ");

    const products = manufacturing?.products;

    return (
        <Box sx={{ paddingBottom: 8 }}>

            <HeaderSession
                title={subtitle}
                subTitle={title}
                button={
                    <ManufacturingActionButton mf={manufacturing} />
                }
            />

            <SubSession>
                <OperationStatusStepper activeIndex={activeIndex} operations={operations} />
            </SubSession>

            <Session columns={{ xs: 1, md: 1 }} >
                {/* General information */}
                <SubSession title="ข้อมูลทั่วไป">
                    <SubSession columns={1}>
                        <Label
                            title="ผู้สร้าง"
                            value={assigned?.name ?? " - "}
                        />

                        <Label
                            title="ผู้ได้รับมอบหมาย"
                            value={assignee || " - "}
                        />
                    </SubSession>

                    <SubSession>
                        <Label title="วันที่สร้าง" value={createAt} />
                        <Label title="กำหนดผลิต" value={plannedStart} />
                        <Label title="กำหนดเสร็จ" value={plannerStartAt} />
                    </SubSession>

                    <SubSession columns={1}>
                        <Label title="เริ่มผลิต" value={actualStateAt} />
                        <Label title="เสร็จสิ้น" value={actualEndAt} />
                    </SubSession>
                </SubSession>

                {/* Products */}
                <SubSession title="รายการสินค้า">
                    {products?.map((_product, key) => {
                        const variant = _product.itemVariant;
                        const item = variant?.item;
                        const plannedQuantity = _product.plannedQuantity ? ` * ${_product.plannedQuantity}` : " - "
                        const actualQuantity = _product.actualQuantity ? ` * ${_product.actualQuantity} ` : " - "
                        const title = `#${key + 1} ${item?.name} (${variant?.sku})`
                        const value = `${plannedQuantity} ${actualQuantity}`
                        return <Label key={key} title={title} value={value} />;
                    })}
                </SubSession>

                {/* Materials */}
                <SubSession title="รายการวัตถุดิบ">
                    {products?.map((_product) =>
                        _product.itemVariant?.bill_of_material?.items?.map(
                            (_bom_item, key) => {
                                const title = `#${key + 1} ${_bom_item.variant?.sku}`;
                                const value = `${_bom_item.quantity * _product.plannedQuantity} ${_bom_item.unit?.symbol}`;
                                return <Label key={key} title={title} value={value} />;
                            }
                        )
                    )}
                </SubSession>

            </Session>

            <SpeedDial
                ariaLabel="SpeedDial basic example"
                sx={{ position: "fixed", bottom: 32, right: 32 }}
                icon={<MenuIcon />}

            >
                <SpeedDialAction key={"some"} icon={<BlockIcon />} slotProps={{ tooltip: { open: true, title: "ยกเลิก" } }} />
            </SpeedDial>
        </Box>
    );
}

type Label_Type = {
    title: string;
    value: string | number;
    link?: string;
    isLink?: boolean;
};

export const Label = ({
    title = "",
    value = "",
    link = "",
    isLink = false
}: Label_Type) => (
    <Grid size={1}>
        <Stack
            direction="row"
            spacing={2}
            sx={{
                justifyContent: "space-between"
            }}
        >
            <Typography variant="subtitle2" color="textDisabled">
                {title}
            </Typography>

            {isLink ? (
                <Typography
                    variant="subtitle2"
                    component={Link}
                    href={link}
                >
                    {value}
                </Typography>
            ) : (
                <Typography variant="subtitle2">
                    {value}
                </Typography>
            )}
        </Stack>

    </Grid>
);
