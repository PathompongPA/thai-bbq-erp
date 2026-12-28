"use server";

import { Action_State_interface } from "@/action";
import { Attribute_Value_State_Type } from "@/app/(home)/data/materials/[materialId]/create.item.variant.button";
import { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/prisma/prisma";

export async function toggleActiveVariant(
  state: Action_State_interface,
  formData: FormData,
): Promise<Action_State_interface> {
  try {
    const variantId = Number(formData.get("variantId"));
    await prisma.$transaction(async (tx) => {
      const variant = await tx.item_Variant.findFirst({
        where: { id: variantId },
      });
      await tx.item_Variant.update({
        where: { id: variantId },
        data: {
          isActive: !variant?.isActive,
        },
      });
    });
    return { ...state };
  } catch (error) {
    return { ...state, success: false, error: error };
  }
}

const item_variant_include = {
  variantAttribute: {
    include: {
      attributeValue: {
        include: {
          attribute: true,
        },
      },
      variant: true,
    },
  },
} satisfies Prisma.Item_VariantInclude;

export type Item_Variant_Type = Prisma.Item_VariantGetPayload<{
  include: typeof item_variant_include;
}>;

export async function getItemVariants(itemId: number) {
  return await prisma.item_Variant.findMany({
    where: { itemId },
    include: item_variant_include,
    orderBy: {
      sku: "asc",
    },
  });
}

export async function createItemVariant(
  state: Action_State_interface,
  formdata: FormData,
): Promise<Action_State_interface> {
  try {
    const itemId = Number(formdata.get("itemId"));
    const price = Number(formdata.get("price"));
    const minimum_stock = Number(formdata.get("minimumStock"));
    const itemType = formdata.get("itemType") as string;

    // ดึง Attribute ทั้งหมดจาก FormData
    const attributes = JSON.parse(
      formdata.get("attributeValue") as string,
    ) as Attribute_Value_State_Type[];

    if (!Number.isInteger(itemId) || itemId <= 0) {
      throw new Error("ไม่พบข้อมูลสินค้า");
    }

    if (!Number.isFinite(price) || price < 0) {
      throw new Error("ราคาสินค้าไม่ถูกต้อง");
    }

    if (!Number.isInteger(minimum_stock) || minimum_stock < 0) {
      throw new Error("สต๊อกขั้นต่ำไม่ถูกต้อง");
    }

    if (attributes.length === 0) {
      throw new Error("กรุณาเลือก Attribute อย่างน้อย 1 รายการ");
    }

    await prisma.$transaction(async (tx) => {
      const item = await tx.item.findUnique({
        where: { id: itemId },
        select: { id: true, code: true },
      });

      if (!item) {
        throw new Error("ไม่พบสินค้า");
      }

      // สร้าง Variant
      const amount_variant = await tx.item_Variant.count();
      const sku = `${itemType}-${String(amount_variant + 1).padStart(3, "0")}`;
      const variant = await tx.item_Variant.create({
        data: {
          sku,
          itemId: item.id,
          price,
          minimum_stock,
        },
      });

      // สร้างความสัมพันธ์ Attribute กับ Variant
      await tx.variantAttribute.createMany({
        data: attributes.map(({ attributeValueId }) => ({
          variantId: variant.id,
          attributeValueId,
        })),
      });

      await tx.bill_of_material.create({
        data: {
          variantId: variant.id,
        },
      });
    });

    return {
      ...state,
      success: true,
    };
  } catch (error) {
    console.error("createItemVariant error:", error);

    return {
      ...state,
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "เกิดข้อผิดพลาดในการสร้าง Variant",
    };
  }
}

export async function updateItemVariant(
  state: Action_State_interface,
  formdata: FormData,
): Promise<Action_State_interface> {
  try {
    const variantId = Number(formdata.get("variantId"));
    const itemId = Number(formdata.get("itemId"));
    const price = Number(formdata.get("price"));
    const minimum_stock = Number(formdata.get("minimumStock"));

    if (!Number.isInteger(variantId) || variantId <= 0) {
      throw new Error("รหัส Variant ไม่ถูกต้อง");
    }

    if (!Number.isInteger(itemId) || itemId <= 0) {
      throw new Error("รหัสสินค้าไม่ถูกต้อง");
    }

    if (!Number.isFinite(price) || price < 0) {
      throw new Error("ราคาสินค้าไม่ถูกต้อง");
    }

    if (!Number.isInteger(minimum_stock) || minimum_stock < 0) {
      throw new Error("จำนวนสต็อกขั้นต่ำไม่ถูกต้อง");
    }

    // อ่าน Attribute จาก FormData: att-1, att-2, att-3, ...
    const attributes = Array.from(formdata.entries())
      .filter(([key]) => /^att-\d+$/.test(key))
      .map(([key, value]) => ({
        attributeId: Number(key.slice(4)),
        value: String(value).trim(),
      }));

    if (attributes.length === 0) {
      throw new Error("กรุณาระบุ Attribute อย่างน้อย 1 รายการ");
    }

    if (
      attributes.some(
        ({ attributeId, value }) =>
          !Number.isInteger(attributeId) || attributeId <= 0 || !value,
      )
    ) {
      throw new Error("ข้อมูล Attribute ไม่ถูกต้อง");
    }

    if (
      new Set(attributes.map(({ attributeId }) => attributeId)).size !==
      attributes.length
    ) {
      throw new Error("ไม่สามารถส่ง Attribute ซ้ำกันได้");
    }

    await prisma.$transaction(async (tx) => {
      // ตรวจสอบสินค้า
      const item = await tx.item.findUnique({
        where: { id: itemId },
        select: { id: true, code: true },
      });

      if (!item) {
        throw new Error("ไม่พบสินค้า");
      }

      // ตรวจสอบว่า Variant เป็นของสินค้านี้จริง
      const existingVariant = await tx.item_Variant.findFirst({
        where: {
          id: variantId,
          itemId,
        },
        select: { id: true },
      });

      if (!existingVariant) {
        throw new Error("ไม่พบ Variant ของสินค้านี้");
      }

      // ตรวจสอบว่า Attribute ที่ส่งมาเป็นของสินค้านี้จริง
      const validAttributes = await tx.item_attribute.findMany({
        where: {
          itemId,
          attributeId: {
            in: attributes.map(({ attributeId }) => attributeId),
          },
        },
        select: {
          attributeId: true,
        },
      });

      const validAttributeIds = new Set(
        validAttributes.map((attribute) => attribute.attributeId),
      );

      if (
        attributes.some(
          ({ attributeId }) => !validAttributeIds.has(attributeId!),
        )
      ) {
        throw new Error("พบ Attribute ที่ไม่ได้กำหนดให้กับสินค้านี้");
      }

      // สร้าง SKU จาก Attribute ชุดใหม่
      const skuSuffix = attributes
        .map(({ value }) => value.toUpperCase())
        .join("-");

      const sku = `${item.code}-${skuSuffix}`;

      // อัปเดต Variant เดิม
      const variant = await tx.item_Variant.update({
        where: {
          id: variantId,
          itemId,
        },
        data: {
          price,
          minimum_stock,
          sku,
        },
      });

      // ลบ Attribute เดิมของ Variant นี้
      await tx.variantAttribute.deleteMany({
        where: {
          variantId: variant.id,
        },
      });

      // บันทึก Attribute ชุดใหม่
      const attributeValueIds = await Promise.all(
        attributes.map(async ({ attributeId, value }) => {
          const attributeValue = await tx.attributeValue.create({
            data: {
              value,
              code: `${attributeId}-${value}`,
              attributeId,
            },
          });
          return attributeValue.id;
        }),
      );

      await tx.variantAttribute.createMany({
        data: attributeValueIds.map((attributeValueId) => ({
          attributeValueId,
          variantId: variant.id,
        })),
      });
    });

    return {
      ...state,
      success: true,
      error: null,
    };
  } catch (error) {
    console.error("updateItemVariant error:", error);

    return {
      ...state,
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "เกิดข้อผิดพลาดในการอัปเดต Variant",
    };
  }
}
