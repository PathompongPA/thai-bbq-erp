import { prisma } from "@/prisma/prisma";
export async function getPurchaseRequestPurposes() {
  return await prisma.purchase_Request_Purpose.findMany();
}
