import { Prisma } from "@/generated/prisma/client";
import { ExtendedTransactionClient } from "../prisma";

export const suppliers: Prisma.supplierCreateManyInput[] = [
  {
    id: 1,
    name: "Makro",
  },
  {
    id: 2,
    name: "GO Wholesale",
  },
  {
    id: 3,
    name: "Lotus's",
  },
  {
    id: 4,
    name: "Big C",
  },
  {
    id: 5,
    name: "Tops",
  },
  {
    id: 6,
    name: "Foodland",
  },
  {
    id: 7,
    name: "Gourmet Market",
  },
  {
    id: 8,
    name: "Betagro Shop",
  },
  {
    id: 9,
    name: "CP Freshmart",
  },
  {
    id: 10,
    name: "Freshket",
  },
  {
    id: 11,
    name: "Siam Food Services",
  },
  {
    id: 12,
    name: "Food Project",
  },
  {
    id: 13,
    name: "V.C. Meat",
  },
  {
    id: 14,
    name: "Thai Foods Group",
  },
  {
    id: 15,
    name: "Saha Farms",
  },
];

export const createSeedSupplier = async (tx: ExtendedTransactionClient) => {
  await tx.supplier.createMany({ data: suppliers });
};
