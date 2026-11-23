import { Prisma } from "@/generated/prisma/client";
import { ExtendedTransactionClient } from "../prisma";

const BomItem: Prisma.Bill_of_material_itemsCreateManyInput[] = [
  {
    bill_of_materialId: 1,
    materialId: 211,
    quantity: 2,
    unitId: 1,
  },
];
export const seedBOMItem = async (tx: ExtendedTransactionClient) => {
  await tx.bill_of_material_items.createMany({ data: BomItem });
};
