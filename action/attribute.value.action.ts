"use server";

import { prisma } from "@/prisma/prisma";
import { Action_State_interface } from ".";

export async function getAttributeValues(attributeId: number) {
  return await prisma.attributeValue.findMany({
    where: {
      attributeId,
    },
    include: {
      attribute: true,
    },
  });
}

export async function createAttributeValue(
  state: Action_State_interface,
  formData: FormData,
): Promise<Action_State_interface> {
  try {
    const attributeId = Number(formData.get("attributeId"));
    const value = formData.get("value") as string;
    const code = formData.get("code") as string;

    if (!attributeId) throw "ไม่พบ attribute id ";
    if (!value) throw "กรุณากรอก ค่า";
    if (!code) throw "กรุณากรอก ตัวย่อ";
    await prisma.attributeValue.create({
      data: {
        attributeId,
        value,
        code,
      },
    });
    return { ...state };
  } catch (error) {
    return { ...state, success: false, error };
  }
}

export async function updateAttributeValue(
  state: Action_State_interface,
  formData: FormData,
): Promise<Action_State_interface> {
  try {
    const id = Number(formData.get("attributeValueId"));
    const value = formData.get("value") as string;
    const code = formData.get("code") as string;

    if (!id) throw "ไม่พบ attribute value id ";
    if (!value) throw "กรุณากรอก ค่า";
    if (!code) throw "กรุณากรอก ตัวย่อ";
    await prisma.attributeValue.update({
      where: { id },
      data: {
        value,
        code,
      },
    });
    return { ...state };
  } catch (error) {
    return { ...state, success: false, error };
  }
}

export async function toggleActiveAttributeValue(
  state: Action_State_interface,
  formData: FormData,
): Promise<Action_State_interface> {
  try {
    const variantId = Number(formData.get("attributeValueId"));
    await prisma.$transaction(async (tx) => {
      const attributeValue = await tx.attributeValue.findFirst({
        where: { id: variantId },
      });
      await tx.attributeValue.update({
        where: {
          id: attributeValue?.id,
        },
        data: {
          isActive: !attributeValue?.isActive,
        },
      });
    });
    return { ...state };
  } catch (error) {
    return { ...state, success: false, error: error };
  }
}
