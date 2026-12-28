import { Prisma } from "@/generated/prisma/client";

export const purchasing_receiving = Prisma.defineExtension((client) =>
  client.$extends({
    name: "purchasing-receiving-extension",
    query: {
      purchasing_Item_Receiving: {
        create: ({ args, query }) => query(args),
        createMany: ({ args, query }) => query(args),
      },
    },
  }),
);
