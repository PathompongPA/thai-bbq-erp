"use server";
import {
  Action_Form,
  action_init_state,
  Action_State_interface,
} from "@/action";
import { prisma } from "@/prisma/prisma";

// export async function getWarehouseTypes(search?: string) {
//   const [items, total] = await prisma.$transaction([
//     prisma.warehouse_type.findMany({
//       where: {
//         OR: [{ name: { contains: search } }],
//       },
//     }),

//     prisma.warehouse_type.count(),
//   ]);
//   return [items, total];
// }

export async function getWarehouseType(id: number) {
  return await prisma.warehouse_type.findFirst({ where: { id } });
}

export async function getWarehouseTypes(search: string = "") {
  return await prisma.warehouse_type.findMany({
    where: {
      OR: [
        { name: { contains: search } },
        { name_en: { contains: search } },
        { code: { contains: search } },
      ],
    },
  });
}

export async function countWarehouseType() {
  return await prisma.warehouse_type.count();
}

export const createWarehouseType: Action_Form = async (state, formData) => {
  try {
    const name = formData.get("name") as string;
    const name_en = formData.get("name_en") as string;
    const description = formData.get("description") as string;
    const minTemperature = Number(formData.get("minTemperature"));
    const maxTemperature = Number(formData.get("maxTemperature"));

    if (!name)
      return {
        ...state,
        success: false,
        error: "กรุณากรอก 'ชื่อ'",
      };

    await prisma.$transaction(async (tx) => {
      await tx.warehouse_type.create({
        data: {
          name,
          name_en,
          description,
          maxTemperature,
          minTemperature,
        },
      });
    });

    return { ...state };

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    return {
      ...state,
      success: false,
      error: error,
    };
  }
};

export const updateWarehouseType: Action_Form = async (state, formData) => {
  try {
    const warehouseTypeId = Number(formData.get("warehouse_type_id"));
    const name = formData.get("name") as string;
    const name_en = formData.get("name_en") as string;
    const description = formData.get("description") as string;
    const minTemperature = Number(formData.get("minTemperature"));
    const maxTemperature = Number(formData.get("maxTemperature"));

    if (!name)
      return {
        ...state,
        success: false,
        error: "กรุณากรอก 'ชื่อ'",
      };

    await prisma.$transaction(async (tx) => {
      await tx.warehouse_type.update({
        where: { id: warehouseTypeId },
        data: {
          name,
          name_en,
          description,
          maxTemperature,
          minTemperature,
        },
      });
    });

    return { ...state };

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    return {
      ...state,
      success: false,
      error: error,
    };
  }
};
export async function deleteWarehouseType(
  state: Action_State_interface,
  formData: FormData,
): Promise<Action_State_interface> {
  try {
    const id = Number(formData.get("id"));
    if (!id)
      return {
        ...action_init_state,
        success: false,
        error: "ไม่พบ warehouse id.",
      };
    await prisma.warehouse_type.delete({
      where: {
        id,
      },
    });
    return { ...action_init_state };
  } catch (error) {
    return {
      ...action_init_state,
      error: error,
      success: false,
    };
  }
}
