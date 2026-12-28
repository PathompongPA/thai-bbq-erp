import { Prisma } from "@/generated/prisma/client";
import { ExtendedTransactionClient } from "../prisma";

export const itemTypes: Prisma.Item_typeCreateManyInput[] = [
  {
    id: 1,
    code: "RAW",
    name: "วัตถุดิบ",
  },
  {
    id: 2,
    code: "SFG",
    name: "สินค้ากึ่งสำเร็จรูป",
  },
  {
    id: 3,
    code: "FG",
    name: "สินค้าพร้อมขาย",
  },
  {
    id: 4,
    code: "PKG",
    name: "บรรจุภัณฑ์",
  },
  {
    id: 5,
    code: "CON",
    name: "วัสดุสิ้นเปลือง",
  },
  {
    id: 6,
    code: "EQP",
    name: "อุปกรณ์",
  },
  {
    id: 7,
    code: "TRD",
    name: "สินค้าซื้อมาเพื่อขาย",
  },
];

export const seedItemTypes = async (tx: ExtendedTransactionClient) =>
  await tx.item_type.createMany({ data: itemTypes });
