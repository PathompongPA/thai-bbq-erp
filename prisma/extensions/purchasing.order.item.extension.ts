import { Prisma } from "@/generated/prisma/client";

export const purchasing_order_item_extension = Prisma.defineExtension(
  (client) =>
    client.$extends({
      name: "purchasing-item-extension",
      query: {
        purchasing_Order_Item: {
          createMany: async ({ args, query }) => {
            const data = await Promise.all(
              (Array.isArray(args.data) ? args.data : [args.data]).map(
                async (item) => {
                  const item_variant = await client.item_Variant.findFirst({
                    where: { id: Number(item.item_VariantId) },
                  });
                  await client.purchasing_Order.update({
                    where: { id: Number(item.purchasingId) },
                    data: {
                      net_price: {
                        increment:
                          Number(item_variant?.price) *
                          Number(item.plantQuantity),
                      },
                      net_quantity: {
                        increment: Number(item.plantQuantity),
                      },
                      net_item: {
                        increment: 1,
                      },
                    },
                  });
                  return { ...item, price: Number(item_variant?.price) };
                },
              ),
            );
            return await query({ ...args, data });
          },
        },
      },
    }),
);
