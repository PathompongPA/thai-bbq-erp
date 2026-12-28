import { Prisma } from "@/generated/prisma/client";
import dayjs from "dayjs";

export const purchasing_order_extension = Prisma.defineExtension((client) =>
  client.$extends({
    name: "purchasing_extension",

    query: {
      purchasing_Order: {
        async create({ args, query }) {
          return query(args);
        },

        async createMany({ args, query }) {
          const data = Array.isArray(args.data)
            ? args.data.map((item) => ({
                ...item,
                code: `PO-${dayjs().format("YYMMDD")}-${item.id?.toString().padStart(3, "0")}`,
              }))
            : {
                ...args.data,
                code: "code-test",
              };
          const result = await query({
            ...args,
            data,
          });
          console.log("create purchasing many :: ", result);
          return result;
        },
      },
    },
  }),
);
