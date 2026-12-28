import { Prisma } from "@/generated/prisma/client";
import { extractData } from ".";

export const purchases_request_item_extension = Prisma.defineExtension(
  (client) =>
    client.$extends({
      query: {
        purchases_Request_Item: {
          create: async ({ args, query }) => {
            const itemVariant = await client.item_Variant.findUnique({
              where: { id: Number(args.data.item_VariantId) },
            });
            await client.purchases_Request.update({
              where: {
                id: Number(args.data.purchases_RequestId),
              },
              data: {
                net_price: {
                  increment: (itemVariant?.price ?? 0) * args.data.quantity,
                },
                net_product: {
                  increment: 1,
                },
                net_quantity: {
                  increment: args.data.quantity,
                },
              },
            });

            return await query({
              ...args,
              data: {
                ...args.data,
                price: itemVariant?.price,
                net_price: (itemVariant?.price ?? 0) * args.data.quantity,
              },
            });
          },
          createMany: async ({ args, query }) => {
            const oldData = await extractData(args);

            const data = await Promise.all(
              oldData.map(async (old) => {
                const item_variant = await client.item_Variant.findUnique({
                  where: { id: Number(old.item_VariantId) },
                });

                return {
                  ...old,
                  price: Number(item_variant?.price ?? 0),
                  net_price: Number(item_variant?.price ?? 0) * old.quantity,
                };
              }),
            );

            await Promise.all(
              data.map(async (item) => {
                await client.purchases_Request.update({
                  where: {
                    id: Number(item.purchases_RequestId),
                  },
                  data: {
                    net_price: {
                      increment: item.net_price,
                    },
                    net_product: {
                      increment: 1,
                    },
                    net_quantity: {
                      increment: item.quantity,
                    },
                  },
                });
              }),
            );

            return query({
              ...args,
              data,
            });
          },
        },
      },
    }),
);
