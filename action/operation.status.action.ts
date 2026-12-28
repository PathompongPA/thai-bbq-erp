import { prisma } from "@/prisma/prisma";

type Counting_Operation_status = {
  padding: number;
  in_process: number;
  complete: number;
  cancel: number;
  on_hole: number;
};
export const countOperationStatus =
  async (): Promise<Counting_Operation_status> => {
    const padding = await prisma.manufacturing.count({
      where: { operation_status_id: 1 },
    });
    const in_process = await prisma.manufacturing.count({
      where: { operation_status_id: 2 },
    });
    const complete = await prisma.manufacturing.count({
      where: { operation_status_id: 3 },
    });
    const cancel = await prisma.manufacturing.count({
      where: { operation_status_id: 4 },
    });
    const on_hole = await prisma.manufacturing.count({
      where: { operation_status_id: 5 },
    });
    return {
      padding,
      in_process,
      complete,
      cancel,
      on_hole,
    };
  };
