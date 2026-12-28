import { Prisma } from "@/generated/prisma/client";
import { prisma } from "../prisma";

export const seedApproveStatus = async () => {
  await prisma.approve_Status.createMany({ data: approve_status });
};

export const approve_status: Prisma.Approve_StatusCreateManyInput[] = [
  {
    id: 1,
    name: "รออนุมัติ",
    name_en: "Padding Approval",
  },
  {
    id: 2,
    name: "อนุมัติ",
    name_en: "Approve",
  },
  {
    id: 3,
    name: "ถูกปฎิเสธิ",
    name_en: "Rejected",
  },
];
