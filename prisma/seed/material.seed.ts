import { Prisma } from "@/generated/prisma/client";
import { ExtendedTransactionClient } from "../prisma";

const materials: Prisma.ItemCreateManyArgs = {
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
export const seedMaterial = async (tx: ExtendedTransactionClient) => {
  await tx.item.createMany(materials);
  await tx.item_Variant.createMany(material_variants);
};
