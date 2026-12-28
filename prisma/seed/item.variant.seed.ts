import { Prisma } from "@/generated/prisma/client";
import { ExtendedTransactionClient } from "../prisma";

const itemVariants: Prisma.Item_VariantCreateManyInput[] = [
  {
    id: 1,
    sku: "PG-01",
    price: 129,
    minimum_stock: 10,
    itemId: 1,
  },
];

const variantAttributes: Prisma.VariantAttributeCreateManyInput[] = [
  {
    id: 1,
    variantId: 1,
    attributeValueId: 1,
  },
  {
    id: 2,
    variantId: 1,
    attributeValueId: 6,
  },
];

export const seedItemVariants = async (tx: ExtendedTransactionClient) => {
  await tx.item_Variant.createMany({
    data: itemVariants,
  });

  await tx.variantAttribute.createMany({
    data: variantAttributes,
  });
};
