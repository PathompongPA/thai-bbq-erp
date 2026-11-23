import { Prisma } from "@/generated/prisma/client";
import { ExtendedTransactionClient } from "../prisma";

export const items: Prisma.ItemCreateManyInput[] = [
  {
    id: 1,
    name: "ซี่โครง BBQ",
    name_en: "pork rib",
    code: "pork rib",
    day_of_inventory: 14,

    item_typeId: 3,
    warehouse_typeId: 8,
    supplierId: 1,
    unitId: 1,
  },
];

const item_attributes: Prisma.Item_attributeCreateManyInput[] = [
  {
    itemId: 1,
    attributeId: 1,
  },
  {
    itemId: 1,
    attributeId: 2,
  },
];
export const seedProducts = async (tx: ExtendedTransactionClient) => {
  await tx.item.createMany({ data: items });
  await tx.item_attribute.createMany({ data: item_attributes });
};
