import { Prisma } from "@/generated/prisma/client";
import { prisma } from "../prisma";

const purchases_request: Prisma.Purchases_RequestCreateManyInput[] = [
  {
    id: 1,
    createBy: 1,
    approveBy: 1,
    approve_StatusId: 2,
    approveAt: new Date(),
  },
];

const purchases_request_item: Prisma.Purchases_Request_ItemCreateManyInput[] = [
  {
    id: 1,
    quantity: 30,
    purchases_RequestId: 1,
    item_VariantId: 211,
  },
];

const purchasing_order: Prisma.Purchasing_OrderCreateManyInput[] = [
  {
    id: 1,
    supplierId: 1,
    receive_StatusId: 2,
    net_receive_percent: 90,
  },
];

const purchasing_order_item: Prisma.Purchasing_Order_ItemCreateManyInput[] = [
  {
    id: 1,
    plantQuantity: 20,
    receiveQuantity: 18,
    receivePercent: 90,

    item_VariantId: 211,
    purchasingId: 1,
    unitId: 1,
  },
];

const purchasing_receiving: Prisma.Purchasing_Item_ReceivingCreateManyInput[] =
  [
    { id: 1, purchasing_ItemId: 1, quantity: 14 },
    { id: 2, purchasing_ItemId: 1, quantity: 4 },
  ];

export const seedPurchasing = async () => {
  await prisma.purchases_Request.createMany({ data: purchases_request });
  await prisma.purchases_Request_Item.createMany({
    data: purchases_request_item,
  });
  await prisma.purchasing_Order.createMany({ data: purchasing_order });
  await prisma.purchasing_Order_Item.createMany({
    data: purchasing_order_item,
  });
  await prisma.purchasing_Item_Receiving.createMany({
    data: purchasing_receiving,
  });
};
