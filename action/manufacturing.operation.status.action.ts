"use server";
import { prisma } from "@/lib/prisma";

export const getAllMfOperationStatus = async () => {
  return await prisma.manufacturing_Operation_Status.findMany();
};
