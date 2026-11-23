"use server";
import { prisma } from "@/prisma/prisma";

export const getAllMfOperationStatus = async () => {
  return await prisma.manufacturing_Operation_Status.findMany();
};
