import { Prisma } from "@/generated/prisma/client";
import { ExtendedTransactionClient } from "../prisma";

const item_materials: Prisma.ItemCreateManyArgs = {
  data: [
    {
      id: 21,
      name: "ซอส",
      name_en: "sauce",
      code: "SAUCE",
      day_of_inventory: 15,

      item_typeId: 1,
      warehouse_typeId: 2,
      supplierId: 2,
      unitId: 1,
    },
  ],
};

const item_attributes: Prisma.Item_attributeCreateManyArgs = {
  data: [
    {
      itemId: 21,
      attributeId: 2,
    },
    {
      itemId: 21,
      attributeId: 3,
    },
  ],
};

const material_variants: Prisma.Item_VariantCreateManyArgs = {
  data: [
    {
      itemId: 21,

      id: 211,
      sku: "RAW-211",
      price: 37,
      minimum_stock: 5,
    },
  ],
};

const variant_attributes: Prisma.VariantAttributeCreateManyArgs = {
  data: [
    {
      variantId: 211,
      attributeValueId: 7,
    },
    {
      variantId: 211,
      attributeValueId: 8,
    },
  ],
};

export const seedMaterial = async (tx: ExtendedTransactionClient) => {
  await tx.item.createMany(item_materials);
  await tx.item_attribute.createMany(item_attributes);
  await tx.item_Variant.createMany(material_variants);
  await tx.variantAttribute.createMany(variant_attributes);
};
