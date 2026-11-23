import { ExtendedTransactionClient } from "../prisma";

const operation_status = [
  {
    id: 1,
    name: "รอดำเนินการ",
    name_en: "padding",
  },
  {
    id: 2,
    name: "กำลังดำเนินการ",
    name_en: "in_process",
  },
  {
    id: 3,
    name: "เสร็จสิ้น",
    name_en: "complete",
  },
  {
    id: 4,
    name: "ระงับชั่วคราว",
    name_en: "on_hole",
  },
  {
    id: 5,
    name: "ยกเลิก",
    name_en: "cancel",
  },
];

export const createManufacturingOperationStatus = async (
  tx: ExtendedTransactionClient,
) => {
  await tx.manufacturing_Operation_Status.createMany({
    data: operation_status,
  });
};
