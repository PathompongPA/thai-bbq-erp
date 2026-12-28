import { Prisma } from "@/generated/prisma/client";
import { ExtendedTransactionClient } from "../prisma";

export const warehouseTypes: Prisma.Warehouse_typeCreateManyInput[] = [
  {
    id: 1,
    code: "GEN",
    name: "คลังสินค้าทั่วไป",
    name_en: "General Warehouse",
    maxTemperature: 35,
    minTemperature: 15,
  },
  {
    id: 2,
    code: "CHL_RAW",
    name: "คลังวัตถุดิบแช่เย็น",
    name_en: "Chilled Raw Material Warehouse",
    maxTemperature: 4,
    minTemperature: 0,
  },
  {
    id: 3,
    code: "FRZ_RAW",
    name: "คลังวัตถุดิบแช่แข็ง",
    name_en: "Frozen Raw Material Warehouse",
    maxTemperature: -18,
    minTemperature: -25,
  },
  {
    id: 4,
    code: "DRY_RAW",
    name: "คลังวัตถุดิบแห้ง",
    name_en: "Dry Raw Material Warehouse",
    maxTemperature: 35,
    minTemperature: 15,
  },
  {
    id: 5,
    code: "PKG",
    name: "คลังบรรจุภัณฑ์",
    name_en: "Packaging Material Warehouse",
    maxTemperature: 35,
    minTemperature: 15,
  },
  {
    id: 6,
    code: "WIP",
    name: "คลังสินค้าระหว่างผลิต",
    name_en: "Work In Progress Warehouse",
    maxTemperature: 10,
    minTemperature: 0,
  },
  {
    id: 7,
    code: "CHL_FG",
    name: "คลังสินค้าพร้อมขายแช่เย็น",
    name_en: "Chilled Finished Goods Warehouse",
    maxTemperature: 4,
    minTemperature: 0,
  },
  {
    id: 8,
    code: "FRZ_FG",
    name: "คลังสินค้าพร้อมขายแช่แข็ง",
    name_en: "Frozen Finished Goods Warehouse",
    maxTemperature: -18,
    minTemperature: -25,
  },
  {
    id: 9,
    code: "QC",
    name: "คลังสินค้ารอตรวจสอบ",
    name_en: "Quality Inspection Warehouse",
    maxTemperature: 35,
    minTemperature: 0,
  },
  {
    id: 10,
    code: "DMG",
    name: "คลังสินค้าชำรุด",
    name_en: "Damaged Goods Warehouse",
    maxTemperature: 35,
    minTemperature: 0,
  },
];

export const createSeedWarehouseTypes = async (
  tx: ExtendedTransactionClient,
) => {
  await tx.warehouse_type.createMany({ data: warehouseTypes });
};
