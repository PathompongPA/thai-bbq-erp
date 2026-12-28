import { PrismaClient } from "@/generated/prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { purchasing_order_extension } from "./extensions/purchasing.order.extension";
import { purchasing_order_item_extension } from "./extensions/purchasing.order.item.extension";
import { purchasing_receiving } from "./extensions/purchasing.receive.extension";
import { purchases_request_extension } from "./extensions/purchases.request.extension";
import { purchases_request_item_extension } from "./extensions/purchases.request.item.extension";

const globalForPrisma = globalThis as unknown as {
  prisma: ReturnType<typeof createPrismaClient> | undefined;
};

const createPrismaClient = () => {
  const adapter = new PrismaMariaDb({
    host: "localhost",
    port: Number(process.env.DB_PORT),
    user: "root",
    password: process.env.DB_ROOT_PASSWORD,
    database: process.env.DB_NAME,
    connectionLimit: 5,
  });

  return new PrismaClient({ adapter })
    .$extends(purchasing_order_extension)
    .$extends(purchasing_order_item_extension)
    .$extends(purchasing_receiving)
    .$extends(purchases_request_extension)
    .$extends(purchases_request_item_extension);
};

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

export type ExtendedTransactionClient = Omit<
  typeof prisma,
  "$connect" | "$disconnect" | "$on" | "$transaction" | "$extends"
>;
