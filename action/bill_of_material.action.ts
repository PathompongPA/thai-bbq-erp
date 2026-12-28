import { prisma } from "@/prisma/prisma";

export async function countBillOfMaterial() {
  return await prisma.bill_of_material.count();
}

export async function getBillOfMaterial(variantId: number) {
  return await prisma.bill_of_material.findFirst({
    where: {
      variant: { id: variantId },
    },
  });
}

export async function getBillOfMaterials(search: string = "") {
  return await prisma.bill_of_material.findMany({
    where: {
      OR: [
        {
          variant: {
            item: {
              name: { contains: search },
            },
          },
        },
      ],
    },
    include: {
      variant: true,
    },
  });
}
