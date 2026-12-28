import { Prisma } from "@/generated/prisma/client";
import { ExtendedTransactionClient } from "../prisma";

export const roles: Prisma.RoleCreateManyInput[] = [
  { id: 1, name: "admin" },
  { id: 2, name: "owner" },
  { id: 3, name: "manager" },
  { id: 4, name: "supervisor" },
  { id: 5, name: "production_manager" },
  { id: 6, name: "production_staff" },
  { id: 7, name: "warehouse_manager" },
  { id: 8, name: "warehouse_staff" },
  { id: 9, name: "purchasing_manager" },
  { id: 10, name: "purchasing_staff" },
  { id: 11, name: "sales_manager" },
  { id: 12, name: "sales_staff" },
  { id: 13, name: "accountant" },
  { id: 14, name: "finance" },
  { id: 15, name: "inventory_controller" },
  { id: 16, name: "quality_control" },
  { id: 17, name: "viewer" },
];

export const createSeedRole = async (tx: ExtendedTransactionClient) => {
  await tx.role.createMany({ data: roles });
};
