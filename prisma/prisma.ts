import { PrismaClient } from "@/generated/prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { purchasing_extension } from "./extensions/purchasing.extension";

const globalForPrisma = globalThis as unknown as {
  prisma: ReturnType<typeof createPrismaClient> | undefined;
};

const createPrismaClient = () => {
  console.log("Prissss maaaaa Clint");

  const adapter = new PrismaMariaDb({
    host: "localhost",
    port: Number(process.env.DB_PORT),
    user: "root",
    password: process.env.DB_ROOT_PASSWORD,
    database: process.env.DB_NAME,
    connectionLimit: 5,
  });

  return new PrismaClient({ adapter }).$extends(purchasing_extension);
};

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

export type ExtendedTransactionClient = Omit<
  typeof prisma,
  "$connect" | "$disconnect" | "$on" | "$transaction" | "$extends"
>;
