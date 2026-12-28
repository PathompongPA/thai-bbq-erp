"use server";
import { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/prisma/prisma";

const Item_include = {
  itemType: true,
  warehouseType: true,
  supplier: true,
  item_attributes: true,
  variants: true,
  unit: true,
} satisfies Prisma.ItemInclude;

export async function countMaterial() {
  return prisma.$transaction(async (tx) => {
    const item_type_product = await tx.item_type.findFirst({
      where: {
        name: "material",
      },
    });
    return await tx.item.count({
      where: { item_typeId: item_type_product?.id },
    });
  });
}

export async function getMaterial(materialId: number) {
  return await prisma.item.findFirst({
    where: {
      id: materialId,
    },
    include: Item_include,
  });
}

export async function getMaterials(search: string = "") {
  return prisma.$transaction(async (tx) => {
    const item_type_product = await tx.item_type.findFirst({
      where: {
        code: "RAW",
      },
    });
    return await tx.item.findMany({
      where: {
        itemType: {
          id: item_type_product?.id,
        },
        OR: [{ name: { contains: search } }, { name_en: { contains: search } }],
      },
      include: Item_include,
    });
  });
}
const Material_Variant_include = {
  variantAttribute: {
    include: {
      attributeValue: {
        include: {
          attribute: true,
        },
      },
    },
  },
  item: {
    include: Item_include,
  },
} satisfies Prisma.Item_VariantInclude;

export type Material_Variant_Type = Prisma.Item_VariantGetPayload<{
  include: typeof Material_Variant_include;
}>;

export async function getMaterialVariants(search: string = "") {
  return prisma.$transaction(async (tx) => {
    const item_type_product = await tx.item_type.findFirst({
      where: {
        code: "RAW",
      },
    });
    return await tx.item_Variant.findMany({
      where: {
        item: {
          itemType: {
            id: item_type_product?.id,
          },
        },
        OR: [{ sku: { contains: search } }],
      },
      include: Material_Variant_include,
    });
  });
}
