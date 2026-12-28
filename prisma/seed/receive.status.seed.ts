import { Prisma } from "@/generated/prisma/client";
import { ExtendedTransactionClient } from "../prisma";

export const seedReceiveStatus = async (tx: ExtendedTransactionClient) => {
  const receive_status: Prisma.Receive_StatusCreateManyInput[] = [
    {
      id: 1,
      name: "ยังไม่ได้รับสินค้า",
      name_en: "Not Received",
    },

    {
      id: 2,
      name: "ได้รับสินค้าเพียงบางส่วน",
      name_en: "Partially Received",
    },
    {
      id: 3,
      name: "ได้รับสินค้าครบแล้ว",
      name_en: "Fully Received",
    },
  ];
  await tx.receive_Status.createMany({ data: receive_status });
};
