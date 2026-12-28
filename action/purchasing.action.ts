"use server";

import { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/prisma/prisma";
import { Action_Form } from ".";
import dayjs from "dayjs";
import { revalidatePath } from "next/cache";
import { getCurrentUser } from "./auth";
import {
  hasPurchasingRole,
  purchaseApprovalRoles,
  purchaseReceivingRoles,
} from "./purchasing.authorization";

const purchasing_order_include = {
  _count: {
    select: { purchasing_Item: true },
  },

  supplier: true,
  receiveStatus: true,
  purchasesRequest: {
    select: { id: true, code: true },
  },

  purchasing_Item: {
    include: {
      itemVariant: {
        include: {
          item: {
            include: { unit: true },
          },
        },
      },
      purchasing_receiving: true,
    },
  },
} satisfies Prisma.Purchasing_OrderInclude;

export type Purchasing_Order_Type = Prisma.Purchasing_OrderGetPayload<{
  include: typeof purchasing_order_include;
}>;

export const get_purchasing_order = async () => {
  return await prisma.purchasing_Order.findMany({
    include: purchasing_order_include,
    orderBy: { createdAt: "desc" },
  });
};

export const get_purchasing_order_by_code = async (code: string) => {
  return await prisma.purchasing_Order.findFirst({
    where: { code },
    include: purchasing_order_include,
  });
};

export const create_purchasing_request: Action_Form = async (
  state,
  formData,
) => {
  try {
    const user = await getCurrentUser();
    if (!user) throw new Error("Please sign in before creating a request");

    const purchase_request_purpose_id = formData.get(
      "purchaseRequestPurposeId",
    );
    const purchaseRequestPurposeId = Number(purchase_request_purpose_id);
    if (
      typeof purchase_request_purpose_id !== "string" ||
      !Number.isInteger(purchaseRequestPurposeId) ||
      purchaseRequestPurposeId <= 0
    ) {
      throw new Error("Invalid purchase request purpose ID");
    }
    // Validate plant date
    const plant = formData.get("plantDate") as string;
    const plantDate = new Date(typeof plant === "string" ? plant : "");
    if (
      typeof plant !== "string" ||
      !plant.trim() ||
      Number.isNaN(plantDate.getTime())
    ) {
      throw new Error("Invalid plant date");
    }

    // Parse and validate variants
    const variantsInput = formData.get("selectedVariants");
    if (typeof variantsInput !== "string" || !variantsInput.trim()) {
      throw new Error("Select at least one variant");
    }

    const selectedVariants: unknown = JSON.parse(variantsInput);
    if (!Array.isArray(selectedVariants) || selectedVariants.length === 0) {
      throw new Error("Select at least one variant");
    }

    // Transform variants to items
    const items = selectedVariants.map((entry) => {
      if (!entry || typeof entry !== "object") {
        throw new Error("Invalid variant entry");
      }

      const { quantity, variant } = entry as {
        quantity?: unknown;
        variant?: unknown;
      };

      const variantId =
        variant && typeof variant === "object"
          ? (variant as { id?: unknown }).id
          : undefined;

      if (
        typeof quantity !== "number" ||
        !Number.isInteger(quantity) ||
        quantity <= 0 ||
        typeof variantId !== "number" ||
        !Number.isInteger(variantId) ||
        variantId <= 0
      ) {
        throw new Error("Invalid variant or quantity");
      }

      return { quantity, item_VariantId: variantId };
    });

    const variantIds = items.map((item) => item.item_VariantId);
    if (new Set(variantIds).size !== variantIds.length) {
      throw new Error("A variant can only appear once in a request");
    }

    const request = await prisma.$transaction(async (tx) => {
      const purpose = await tx.purchase_Request_Purpose.findUnique({
        where: { id: purchaseRequestPurposeId },
        select: { id: true },
      });
      if (!purpose) throw new Error("Purchase request purpose not found");

      const variants = await tx.item_Variant.findMany({
        where: { id: { in: variantIds } },
        select: {
          id: true,
          price: true,
          isActive: true,
          item: {
            select: {
              itemType: { select: { code: true } },
            },
          },
        },
      });
      const variantsById = new Map(variants.map((variant) => [variant.id, variant]));
      const requestItems = items.map((item) => {
        const variant = variantsById.get(item.item_VariantId);
        if (
          !variant ||
          !variant.isActive ||
          variant.item?.itemType?.code !== "RAW"
        ) {
          throw new Error("Selected material variant is unavailable");
        }

        const netPrice = variant.price * item.quantity;
        return {
          ...item,
          price: variant.price,
          net_price: netPrice,
        };
      });

      return tx.purchases_Request.create({
        data: {
          plantDate,
          createBy: user.id,
          purchase_Request_PurposeId: purchaseRequestPurposeId,
          approve_StatusId: 1,
          net_product: requestItems.length,
          net_quantity: requestItems.reduce(
            (total, item) => total + item.quantity,
            0,
          ),
          net_price: requestItems.reduce(
            (total, item) => total + (item.net_price ?? 0),
            0,
          ),
          item: { create: requestItems },
        },
        select: { code: true },
      });
    });

    revalidatePath("/purchasing");
    if (request.code) {
      revalidatePath(`/purchasing/request/${request.code}`);
    }

    return { ...state };
  } catch (error) {
    return {
      ...state,
      success: false,
      error: error instanceof Error ? error.message : "Invalid request data",
    };
  }
};

const purchases_request_include = {
  userCreate: true,
  userApprove: true,
  approveStatus: true,
  purchaseRequestPurpose: true,
  item: {
    include: {
      itemVariant: {
        include: {
          item: {
            include: {
              supplier: true,
              unit: true,
              warehouseType: true,
              itemType: true,
            },
          },
        },
      },
    },
  },
  purchasingOrders: {
    select: {
      id: true,
      code: true,
      supplier: { select: { name: true } },
    },
    orderBy: { createdAt: "asc" },
  },
} satisfies Prisma.Purchases_RequestInclude;

export type Purchases_Request_Type = Prisma.Purchases_RequestGetPayload<{
  include: typeof purchases_request_include;
}>;

export const get_purchases_requests = async () => {
  return await prisma.purchases_Request.findMany({
    include: purchases_request_include,
  });
};

export const get_purchases_requests_by_code = async (code: string) => {
  return await prisma.purchases_Request.findFirst({
    where: { code },
    include: purchases_request_include,
  });
};

export async function canManagePurchases(userId: number) {
  return hasPurchasingRole(userId, purchaseApprovalRoles);
}

export async function canReceivePurchases(userId: number) {
  return hasPurchasingRole(userId, purchaseReceivingRoles);
}

export const reviewPurchasesRequest: Action_Form = async (state, formData) => {
  try {
    const user = await getCurrentUser();
    if (!user) throw new Error("Please sign in to review purchase requests");
    if (!(await canManagePurchases(user.id))) {
      throw new Error("You do not have permission to review purchase requests");
    }

    const requestId = Number(formData.get("purchases_request_id"));
    const decision = formData.get("decision");
    if (!Number.isInteger(requestId) || requestId <= 0) {
      throw new Error("Invalid purchase request ID");
    }
    if (decision !== "approve" && decision !== "reject") {
      throw new Error("Invalid purchase request decision");
    }

    const request = await prisma.purchases_Request.findUnique({
      where: { id: requestId },
      select: { id: true, code: true, approve_StatusId: true },
    });
    if (!request) throw new Error("Purchase request not found");
    if (request.approve_StatusId !== 1) {
      throw new Error("Only pending requests can be reviewed");
    }

    const updated = await prisma.purchases_Request.updateMany({
      where: { id: request.id, approve_StatusId: 1 },
      data: {
        approve_StatusId: decision === "approve" ? 2 : 3,
        approveBy: user.id,
        approveAt: new Date(),
      },
    });
    if (updated.count !== 1) {
      throw new Error("This purchase request has already been reviewed");
    }

    revalidatePath("/purchasing");
    if (request.code) {
      revalidatePath(`/purchasing/request/${request.code}`);
    }
    return { ...state, success: true, error: null };
  } catch (error) {
    return {
      ...state,
      success: false,
      error: error instanceof Error ? error.message : "Unable to review request",
    };
  }
};

export const create_purchasing: Action_Form = async (state, formData) => {
  try {
    const user = await getCurrentUser();
    if (!user) throw new Error("Please sign in to create purchase orders");
    if (!(await canManagePurchases(user.id))) {
      throw new Error("You do not have permission to create purchase orders");
    }

    const requestId = Number(formData.get("purchases_request_id"));
    if (!Number.isInteger(requestId) || requestId <= 0) {
      throw new Error("Invalid purchase request ID");
    }

    const createdOrders = await prisma.$transaction(async (tx) => {
      const request = await tx.purchases_Request.findUnique({
        where: { id: requestId },
        include: {
          item: {
            include: {
              itemVariant: {
                include: {
                  item: {
                    select: { supplierId: true, unitId: true },
                  },
                },
              },
            },
          },
          purchasingOrders: {
            select: { id: true },
          },
        },
      });
      if (!request) throw new Error("Purchase request not found");
      if (request.approve_StatusId !== 2) {
        throw new Error("Only approved requests can become purchase orders");
      }
      if (request.purchasingOrders.length > 0) {
        throw new Error("Purchase orders have already been created");
      }
      if (request.item.length === 0) {
        throw new Error("Cannot create purchase orders without items");
      }

      const groupedItems = new Map<
        number,
        {
          requestItemId: number;
          variantId: number;
          unitId: number | null;
          quantity: number;
          price: number;
        }[]
      >();

      for (const requestItem of request.item) {
        const variant = requestItem.itemVariant;
        const supplierId = variant?.item?.supplierId;
        if (!variant || !supplierId) {
          throw new Error("Every request item must have a variant and supplier");
        }

        const group = groupedItems.get(supplierId) ?? [];
        group.push({
          requestItemId: requestItem.id,
          variantId: variant.id,
          unitId: variant.item?.unitId ?? null,
          quantity: requestItem.quantity,
          price: requestItem.price ?? variant.price,
        });
        groupedItems.set(supplierId, group);
      }

      const codes: string[] = [];
      for (const [supplierId, items] of groupedItems) {
        const order = await tx.purchasing_Order.create({
          data: {
            purchasesRequestId: request.id,
            supplierId,
            receive_StatusId: 1,
            net_item: items.length,
            net_quantity: items.reduce((total, item) => total + item.quantity, 0),
            net_price: items.reduce(
              (total, item) => total + item.price * item.quantity,
              0,
            ),
            net_receive_percent: 0,
            purchasing_Item: {
              create: items.map((item) => ({
                purchasesRequestItemId: item.requestItemId,
                item_VariantId: item.variantId,
                unitId: item.unitId,
                plantQuantity: item.quantity,
                receiveQuantity: 0,
                receivePercent: 0,
                price: item.price,
              })),
            },
          },
          select: { id: true },
        });

        const code = `PO-${dayjs().format("YYMMDD")}-${String(order.id).padStart(4, "0")}`;
        await tx.purchasing_Order.update({
          where: { id: order.id },
          data: { code },
        });
        codes.push(code);
      }

      return { requestCode: request.code, orderCodes: codes };
    });

    revalidatePath("/purchasing");
    if (createdOrders.requestCode) {
      revalidatePath(`/purchasing/request/${createdOrders.requestCode}`);
    }
    for (const code of createdOrders.orderCodes) {
      revalidatePath(`/purchasing/order/${code}`);
    }
    return { ...state, success: true, error: null };
  } catch (error) {
    return {
      ...state,
      success: false,
      error: error instanceof Error ? error.message : "Unable to create purchase orders",
    };
  }
};

export const recordPurchaseReceipt: Action_Form = async (state, formData) => {
  try {
    const user = await getCurrentUser();
    if (!user) throw new Error("Please sign in to record a receipt");
    if (!(await canReceivePurchases(user.id))) {
      throw new Error("You do not have permission to receive purchases");
    }

    const itemId = Number(formData.get("purchasing_order_item_id"));
    const quantity = Number(formData.get("quantity"));
    if (!Number.isInteger(itemId) || itemId <= 0) {
      throw new Error("Invalid purchase order item ID");
    }
    if (!Number.isInteger(quantity) || quantity <= 0) {
      throw new Error("Received quantity must be a positive whole number");
    }

    const orderCode = await prisma.$transaction(async (tx) => {
      const item = await tx.purchasing_Order_Item.findUnique({
        where: { id: itemId },
        include: {
          purchasing: {
            select: { id: true, code: true, complete: true },
          },
          purchasing_receiving: { select: { quantity: true } },
        },
      });
      if (!item?.purchasing) throw new Error("Purchase order item not found");
      if (item.purchasing.complete) {
        throw new Error("This purchase order is already complete");
      }

      const received = item.purchasing_receiving.reduce(
        (total, receipt) => total + receipt.quantity,
        0,
      );
      if ((item.receiveQuantity ?? 0) !== received) {
        throw new Error("Recorded quantity does not match the receiving history");
      }
      if (received + quantity > item.plantQuantity) {
        throw new Error("Received quantity cannot exceed the ordered quantity");
      }

      const itemUpdate = await tx.purchasing_Order_Item.updateMany({
        where: {
          id: item.id,
          receiveQuantity: item.receiveQuantity,
        },
        data: {
          receiveQuantity: received + quantity,
          receivePercent: Math.floor(
            ((received + quantity) / item.plantQuantity) * 100,
          ),
        },
      });
      if (itemUpdate.count !== 1) {
        throw new Error("This purchase order item was updated by another user");
      }

      await tx.purchasing_Item_Receiving.create({
        data: {
          purchasing_ItemId: item.id,
          quantity,
        },
      });

      const orderItems = await tx.purchasing_Order_Item.findMany({
        where: { purchasingId: item.purchasing.id },
        include: {
          purchasing_receiving: { select: { quantity: true } },
        },
      });
      const totals = orderItems.reduce(
        (total, orderItem) => {
          const itemReceived = orderItem.purchasing_receiving.reduce(
            (sum, receipt) => sum + receipt.quantity,
            0,
          );
          return {
            ordered: total.ordered + orderItem.plantQuantity,
            received: total.received + itemReceived,
          };
        },
        { ordered: 0, received: 0 },
      );
      const complete = totals.ordered > 0 && totals.received === totals.ordered;
      const receiveStatusId =
        totals.received === 0 ? 1 : complete ? 3 : 2;
      const receivePercent =
        totals.ordered > 0
          ? Math.floor((totals.received / totals.ordered) * 100)
          : 0;

      await tx.purchasing_Order.update({
        where: { id: item.purchasing.id },
        data: {
          receive_StatusId: receiveStatusId,
          net_receive_percent: receivePercent,
          complete,
          completeAt: complete ? new Date() : null,
        },
      });

      return item.purchasing.code;
    });

    revalidatePath("/purchasing");
    if (orderCode) revalidatePath(`/purchasing/order/${orderCode}`);
    return { ...state, success: true, error: null };
  } catch (error) {
    return {
      ...state,
      success: false,
      error: error instanceof Error ? error.message : "Unable to record receipt",
    };
  }
};
export async function countPurchases() {
  const [pr, po] = await Promise.all([
    prisma.purchases_Request.count(),
    prisma.purchasing_Order.count(),
  ]);
  return { pr, po };
}
