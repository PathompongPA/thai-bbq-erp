import { Prisma } from "@/generated/prisma/client";
import bcrypt from "bcryptjs";
import { ExtendedTransactionClient } from "../prisma";

export const userSeed: Prisma.UserCreateManyInput[] = [
  {
    name: "admin",
    lastName: "ThaiBBQ1999",
    email: process.env.APP_DEFAULT_EMAIL!,
    password: bcrypt.hashSync(process.env.APP_DEFAULT_PASSWORD!),
  },
];

export const createSeedUser = async (tx: ExtendedTransactionClient) => {
  await tx.user.createMany({
    data: userSeed,
  });
};
