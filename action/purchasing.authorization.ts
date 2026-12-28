import { prisma } from "@/prisma/prisma";

export const purchaseApprovalRoles = [
  "admin",
  "owner",
  "purchasing_manager",
] as const;

export const purchaseReceivingRoles = [
  ...purchaseApprovalRoles,
  "warehouse_manager",
  "warehouse_staff",
] as const;

export async function hasPurchasingRole(
  userId: number,
  roles: readonly string[],
) {
  if (roles.length === 0) return false;

  const assignment = await prisma.userRole.findFirst({
    where: {
      userId,
      role: {
        is: {
          name: { in: [...roles] },
        },
      },
    },
    select: { userId: true },
  });

  return assignment !== null;
}
