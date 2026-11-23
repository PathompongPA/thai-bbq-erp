import { Prisma } from "@/generated/prisma/client";

export const purchasing_extension = Prisma.defineExtension({
  name: "purchasing_extension",

  query: {
    purchasing: {
      async create({ args, query }) {
        return query({
          ...args,
          data: {
            ...args.data,
            code: "code-test",
          },
        });
      },

      async createMany({ args, query }) {
        console.log("create purchasing !!!!!!!!!!!!!");
        const data = Array.isArray(args.data)
          ? args.data.map((item) => ({
              ...item,
              code: "code-test",
            }))
          : {
              ...args.data,
              code: "code-test",
            };

        return query({
          ...args,
          data,
        });
      },
    },
  },
});
