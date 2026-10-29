import { Box, Link, Stack, Typography } from "@mui/material";
import Session from "@/components/shared/session/session.component";
import SubSession from "@/components/shared/session/sub.session.component";
import HeaderSession from "@/components/shared/session/header.session.component";
import { Item_type, Prisma, supplier, Unit, Warehouse_type } from "@/generated/prisma/client";
import EditItemButton from "./edit.item.button";
import AttributesItem, { ItemAttributeWithInclude } from "./list.attribute";
import CreateItemVariantButton from "./create.item.variant.button";
import ListVariantItems from "./list.item.variant";

type prop = {
    item: Prisma.ItemGetPayload<{
        include: {
            itemType: true,
            warehouseType: true,
            supplier: true,
            item_attributes: true,
        }
    }> | null

    attributes: Prisma.AttributeGetPayload<{
        include: {
            attributeValue: true,
            item_attribute: true,
            variantAttribute: true,
        },
    }>[] | []

    item_attribute: ItemAttributeWithInclude[]
    warehouse_types: Warehouse_type[] | []
    item_type: Item_type[] | []
    suppliers: supplier[] | []
    units: Unit[]

    type: "product" | "material"

    item_variant: Prisma.Item_VariantGetPayload<{
        include: {
            variantAttribute: {
                include: {
                    attribute: true,
                },
            },
        }
    }>[] | []
}

export default async function ItemDetail({ item, warehouse_types, item_type, suppliers, item_variant, attributes, item_attribute }: prop) {
    const title = item?.name ?? " - "
    const subtitle = item?.name_en ?? " - "
    return (
        <Box>
            <HeaderSession
                title={title}
                subTitle={subtitle}
            />

            <Session
                columns={{ sm: 1, md: 1 }}
                title="ข้อมูลทั่วไป"
                button={
                    <EditItemButton
                        item={item}
                        itemTypes={item_type}
                        attribute={attributes}
                        warehouse_type={warehouse_types}
                        suppliers={suppliers}
                    />
                }
            >
                <SubSession>
                    <Stack direction={"row"} spacing={1}>
                        <Typography variant="subtitle2" color="textSecondary"> รหัสสินค้า :  </Typography>
                        <Typography variant="subtitle2" color="textPrimary"> {item?.code ?? " - "} </Typography>
                    </Stack>

                    <Stack direction="row" spacing={1}>
                        <Typography variant="subtitle2" color="textSecondary"> ชื่อภาษาไทย : </Typography>
                        <Typography variant="subtitle2" color="textPrimary"> {item?.name ?? " - "} </Typography>
                    </Stack>

                    <Stack direction="row" spacing={1}>
                        <Typography variant="subtitle2" color="textSecondary"> ชื่อภาษาอังกฤษ : </Typography>
                        <Typography variant="subtitle2" color="textPrimary"> {item?.name_en ?? " - "} </Typography>
                    </Stack>
                </SubSession>

                <SubSession>
                    <Stack direction="row" spacing={1}>
                        <Typography variant="subtitle2" color="textSecondary"> อายุในการเก็บ : </Typography>
                        <Typography variant="subtitle2" color="textPrimary"> {item?.day_of_inventory ?? " - "} วัน </Typography>
                    </Stack>

                    <Stack direction="row" spacing={1}>
                        <Typography variant="subtitle2" color="textSecondary"> ประเภทการจัดเก็บ : </Typography>
                        <Link href={`/data/warehouse-type/${item?.warehouseType?.id}`} variant="subtitle2" color="primary" >{item?.warehouseType?.name ?? " - "}</Link>
                    </Stack>
                </SubSession>

                <SubSession>
                    <Stack direction="row" spacing={1}>
                        <Typography variant="subtitle2" color="textSecondary"> แหล่งที่มา : </Typography>
                        <Link href={`/data/warehouse-type/${item?.supplier?.id}`} variant="subtitle2" color="primary" >{item?.supplier?.name ?? " - "}</Link>
                    </Stack>
                </SubSession>
            </Session>

            <Session title="ข้อมูลที่จัดเก็บ">

                <AttributesItem attributes={item_attribute} />

            </Session>

            <Session
                button={
                    <CreateItemVariantButton
                        itemId={item?.id}
                        itemName={item?.name}
                        itemAttribute={item_attribute}
                        attributes={attributes}
                    />
                }
                title="รูปแบบ"
            >
                <ListVariantItems
                    item={item}
                    itemVariants={item_variant}
                    itemAttributes={item_attribute}
                    type="materials"
                />
            </Session>
        </Box>
    )

};
