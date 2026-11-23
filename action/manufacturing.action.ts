"use server";

import { prisma } from "@/prisma/prisma";
import { Action_Form } from ".";
import { ProductVariant } from "./product.variant.action";
import dayjs from "dayjs";
import { Manufacturing_Status_value } from "@/app/(home)/manufacturing/page";
import { manufacturing_item, Prisma, User } from "@/generated/prisma/client";

// ==========================================
// Manufacturing Include
// ==========================================

const manufacturingInclude = {
  user_assigned: true,
  assignee: {
    include: {
      user: true,
    },
  },
  manufacturingOperationStatus: true,
  manufacturingScheduleStatus: true,
  products: {
    include: {
      itemVariant: {
        include: {
          item: true,
          bill_of_material: {
            include: {
              items: {
                include: {
                  unit: true,
                  variant: {
                    include: {
                      item: true,
                    },
                  },
                },
              },
            },
          },
          bill_of_item: {
            include: {
              variant: {
                include: {
                  item: true,
                },
              },
            },
          },
        },
      },
    },
  },
} satisfies Prisma.ManufacturingInclude;

// ==========================================
// Types
// ==========================================

export type ManufacturingPayload = Prisma.ManufacturingGetPayload<{
  include: typeof manufacturingInclude;
}>;

// แปลง Prisma.Decimal เป็น number ใน Type
type Serialized<T> = T extends Prisma.Decimal
  ? number
  : T extends Date
    ? Date
    : T extends readonly (infer U)[]
      ? Serialized<U>[]
      : T extends object
        ? { [K in keyof T]: Serialized<T[K]> }
        : T;

export type Manufacturings_Type = Serialized<ManufacturingPayload> | null;

// ==========================================
// Serialize Manufacturing
// ==========================================

const serializeManufacturing = <T extends ManufacturingPayload>(
  manufacturing: T,
): Serialized<T> => {
  return {
    ...manufacturing,
    products: manufacturing.products.map((product) => ({
      ...product,
      itemVariant: product.itemVariant
        ? {
            ...product.itemVariant,

            // Bill of Item
            bill_of_item: product.itemVariant.bill_of_item.map((item) => ({
              ...item,
              quantity: Number(item.quantity),
            })),

            // Bill of Material
            bill_of_material: product.itemVariant.bill_of_material
              ? {
                  ...product.itemVariant.bill_of_material,
                  items: product.itemVariant.bill_of_material.items.map(
                    (item) => ({
                      ...item,
                      quantity: Number(item.quantity),
                    }),
                  ),
                }
              : null,
          }
        : null,
    })),
  } as Serialized<T>;
};

// ==========================================
// Get Quantity All
// ==========================================

export const getQuantityAll = async () => {
  return await prisma.manufacturing;
};

// ==========================================
// Get Manufacturings
// ==========================================

export const getManufacturings = async (
  search: Manufacturing_Status_value | undefined,
): Promise<Serialized<ManufacturingPayload>[]> => {
  const recode = await prisma.manufacturing.findMany({
    orderBy: [{ operation_status_id: "asc" }, { createdAt: "asc" }],
    where: {
      manufacturingOperationStatus: {
        is: {
          name_en: {
            contains: search,
          },
        },
      },
    },
    include: manufacturingInclude,
  });

  return recode.map((mf) => serializeManufacturing(mf));
};

// ==========================================
// Get Manufacturing By Code
// ==========================================

export const getManufacturing = async (
  code: string,
): Promise<Manufacturings_Type> => {
  const recode = await prisma.manufacturing.findFirst({
    where: { code },
    include: manufacturingInclude,
  });

  if (!recode) return null;

  return serializeManufacturing(recode);
};

// ==========================================
// Create Manufacturing
// ==========================================

export const createManufacturing: Action_Form = async (state, formData) => {
  try {
    const plannedStartAtValue = formData.get("plannedStartAt");
    const plannedEndAtValue = formData.get("plannedEndAt");

    const userId = Number(formData.get("userId"));

    const products = JSON.parse(formData.get("products") as string) as {
      product: ProductVariant;
      plannedQuantity: number;
    }[];

    const assignees = JSON.parse(formData.get("assignees") as string) as User[];

    const plannedStartAt = plannedStartAtValue
      ? new Date(String(plannedStartAtValue))
      : null;

    const plannedEndAt = plannedEndAtValue
      ? new Date(String(plannedEndAtValue))
      : null;

    await prisma.$transaction(async (tx) => {
      const amount_manufacturings = await tx.manufacturing.count({
        where: {
          createdAt: {
            gte: dayjs().startOf("day").toDate(),
            lte: dayjs().endOf("day").toDate(),
          },
        },
      });

      const code = `MO-${dayjs().format("YYMMDD")}-${(amount_manufacturings + 1)
        .toString()
        .padStart(3, "0")}`;

      const manufacturing = await tx.manufacturing.create({
        data: {
          code,
          assigned: userId,
          plannedEndAt,
          plannedStartAt,
          operation_status_id: 1,
        },
      });

      const data = products.map((p) => ({
        manufacturingId: manufacturing.id,
        item_VariantId: Number(p.product.id),
        plannedQuantity: Number(p.plannedQuantity),
      }));

      const data_assignees = assignees.map((u) => ({
        manufacturingId: manufacturing.id,
        userId: Number(u.id),
      }));

      await tx.manufacturing_item.createMany({
        data,
      });

      await tx.assignment.createMany({
        data: data_assignees,
      });
    });

    return { ...state };
  } catch (error) {
    return {
      ...state,
      success: false,
      error,
    };
  }
};

export const changeToInProcess: Action_Form = async (state, formDate) => {
  try {
    const mf_id = Number(formDate.get("mf_id"));
    const data: Record<string, string | number | Date> = {
      operation_status_id: 2,
      actualStartAt: new Date(),
    };

    await prisma.$transaction(async (tx) => {
      await tx.manufacturing.update({ where: { id: mf_id }, data });
    });

    return { ...state };
  } catch (error) {
    return { ...state, error, success: false };
  }
};

export const changeToComplete: Action_Form = async (state, formDate) => {
  try {
    const mf_id = Number(formDate.get("mf_id"));

    const products = JSON.parse(
      formDate.get("products") as string,
    ) as manufacturing_item[];

    const data: Record<string, string | number | Date> = {
      operation_status_id: 3,
      actualEndAt: new Date(),
    };

    const data_item = products.map((p) => ({
      id: p.id,
      actualQuantity: Number(p.plannedQuantity),
    }));

    await prisma.$transaction(async (tx) => {
      await tx.manufacturing.update({ where: { id: mf_id }, data });
      await Promise.all(
        data_item.map((item) =>
          tx.manufacturing_item.update({
            where: { id: item.id },
            data: {
              actualQuantity: item.actualQuantity,
            },
          }),
        ),
      );
    });

    return { ...state };
  } catch (error) {
    return { ...state, error, success: false };
  }
};

export const changeToOnHold: Action_Form = async (state, formData) => {
  try {
    const mf_id = Number(formData.get("mf_id"));
    await prisma.manufacturing.update({
      where: { id: mf_id },
      data: { operation_status_id: 5 },
    });
    return { ...state };
  } catch (error) {
    return { ...state, error, success: false };
  }
};

export const changeToCancel: Action_Form = async (state, formData) => {
  try {
    const mf_id = Number(formData.get("mf_id"));
    await prisma.manufacturing.update({
      where: { id: mf_id },
      data: { operation_status_id: 4 },
    });
    return { ...state };
  } catch (error) {
    return { ...state, error, success: false };
  }
};
export const changeToPadding: Action_Form = async (state, formData) => {
  try {
    const mf_id = Number(formData.get("mf_id"));
    await prisma.manufacturing.update({
      where: { id: mf_id },
      data: { operation_status_id: 1 },
    });
    return { ...state };
  } catch (error) {
    return { ...state, error, success: false };
  }
};
