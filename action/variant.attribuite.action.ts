"use server";
import { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/prisma/prisma";

const variant_attribute_include: Prisma.VariantAttributeInclude = {
  variant: true,
  attributeValue: true,
};

export type Variant_Attribute_Type = Prisma.VariantAttributeGetPayload<{
  include: typeof variant_attribute_include;
}>;

export async function getVariantAttribute(variantId: number) {
  return await prisma.variantAttribute.findMany({
    where: {
      variant: {
        id: variantId,
      },
    },
    include: variant_attribute_include,
  });
}
