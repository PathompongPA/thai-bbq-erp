import { Prisma } from "@/generated/prisma/client";

const bill_of_material: Prisma.Bill_of_materialCreateManyInput[] = [
  { id: 1, variantId: 1 },
];

export const seedBillOfMaterial = async (tx: Prisma.TransactionClient) => {
  await tx.bill_of_material.createMany({
    data: bill_of_material,
  });
};
