import { Prisma } from "@/generated/prisma/client";
import dayjs from "dayjs";
import { extractData } from ".";

export const purchases_request_extension = Prisma.defineExtension((client) =>
  client.$extends({
    query: {
      purchases_Request: {
        create: async ({ args, query }) => {
          const result = await client.purchases_Request.count();
          return query({
            ...args,
            data: {
              ...args.data,
              code: `PR-${dayjs().format("YYMMDD")}-${String(result + 1).padStart(4, "0")}`,
            },
          });
        },
        createMany: async ({ args, query }) => {
          const oldData = await extractData(args);
          const amountPr = await client.purchases_Request.count();
          const data = await Promise.all(
            oldData.map(async (item, key) => {
              const code = `PR-${dayjs().format("YYMMDD")}-${String(amountPr + key + 1).padStart(4, "0")}`;
              return { ...item, code };
            }),
          );
          await query({ ...args, data });
        },
      },
    },
  }),
);
