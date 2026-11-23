import { Prisma } from "@/generated/prisma/client";
import { ExtendedTransactionClient } from "../prisma";

const purchasing: Prisma.PurchasingCreateManyInput[] = [
  {
    id: 1,

    createBy: 1,
    approveBy: 1,

    receive_StatusId: 1,
    approveAt: new Date(),
  },
];

const purchasing_item: Prisma.Purchasing_ItemCreateManyInput[] = [
  {
    id: 1,
    plantQuantity: 20,
    receiveQuantity: 0,

    item_VariantId: 211,
    purchasingId: 1,
    unitId: 1,
  },
];
const purchasing_receiving: Prisma.Purchasing_ReceivingCreateManyInput[] = [
  { id: 1, purchasing_ItemId: 1, quantity: 2 },
];

export const seedPurchasing = async (tx: ExtendedTransactionClient) => {
  await tx.purchasing.createMany({ data: purchasing });
  await tx.purchasing_Item.createMany({ data: purchasing_item });
  await tx.purchasing_Receiving.createMany({ data: purchasing_receiving });
};
