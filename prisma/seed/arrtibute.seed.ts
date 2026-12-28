import { ExtendedTransactionClient } from "../prisma";
import { Prisma } from "./../../generated/prisma/client/index.d";

export const seedAttributes = async (tx: ExtendedTransactionClient) => {
  const attributes: Prisma.AttributeCreateManyInput[] = [
    {
      id: 1,
      name: "ขนาด",
      code: "size",
    },
    {
      id: 2,
      name: "รสชาติ",
      code: "flavor",
    },
    {
      id: 3,
      name: "น้ำหนัก",
      code: "weight",
    },
  ];

  await tx.attribute.createMany({ data: attributes });

  const valueAttribute: Prisma.AttributeValueCreateManyInput[] = [
    {
      id: 1,
      attributeId: 1,
      value: "เล็ก",
      code: "s",
    },
    {
      id: 2,
      attributeId: 1,
      value: "กลาง",
      code: "L",
    },
    {
      id: 3,
      attributeId: 1,
      value: "ใหญ่",
      code: "XL",
    },
    {
      id: 4,
      attributeId: 2,
      value: "ดั่งเดิม",
      code: "original",
    },
    {
      id: 5,
      attributeId: 2,
      value: "เท็กซัส",
      code: "texas",
    },
    {
      id: 6,
      attributeId: 2,
      value: "หม่าล่า",
      code: "mala",
    },
    {
      id: 7,
      attributeId: 2,
      value: "มะเขือเทศ",
      code: "tomato",
    },
    {
      id: 8,
      attributeId: 3,
      value: "1 กิโลกรัม",
      code: "1KG",
    },
  ];

  await tx.attributeValue.createMany({ data: valueAttribute });
};
