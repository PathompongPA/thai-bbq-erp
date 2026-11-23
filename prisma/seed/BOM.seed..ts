import { Prisma } from "@/generated/prisma/client";
import { ExtendedTransactionClient } from "../prisma";

const bill_of_material: Prisma.Bill_of_materialCreateManyInput[] = [
  { id: 1, variantId: 1 },
];

export const seedBillOfMaterial = async (tx: ExtendedTransactionClient) => {
  await tx.bill_of_material.createMany({
    data: bill_of_material,
  });
};
