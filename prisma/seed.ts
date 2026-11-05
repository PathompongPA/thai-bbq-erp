import { PrismaClient } from "@/generated/prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { createSeedUnit as seedUnit } from "./seed/unit.seed";
import { createManufacturingOperationStatus as seedOperationStatusManufacturing } from "./seed/operation.status.seed";
import { createSeedUser as seedUser } from "./seed/user.seed";
import { createSeedRole as seedRole } from "./seed/role.seed";
import { createSeedWarehouseTypes as seedWarehouseTypes } from "./seed/warehouse.type.seed";
import { createSeedSupplier as seedSupplier } from "./seed/supplier.seed";
import { seedItemTypes } from "./seed/item.type.seed";
import { seedProducts } from "./seed/product.seed";
import { seedAttributes } from "./seed/arrtibute.seed";
import { seedItemVariants } from "./seed/item.variant.seed";
import { seedBillOfMaterial } from "./seed/BOM.seed.";
import { seedBOMItem } from "./seed/BOM.item.seed";
import { seedMaterial } from "./seed/material.seed";

const adapter = new PrismaMariaDb(process.env.DATABASE_URL!);
const prisma = new PrismaClient({ adapter });

// async function createPermission(tx: Prisma.TransactionClient) {
//   const resources = ["attribute", "item", "variant"];

//   const actions = ["view", "create", "update", "delete"];

//   for (const resource of resources) {
//     for (const action of actions) {
//       await tx.permission.upsert({
//         where: {
//           resource_action: {
//             resource,
//             action,
//           },
//         },
//         update: {},
//         create: {
//           resource,
//           action,
//         },
//       });
//     }
//   }
// }

async function main() {
  await prisma
    .$transaction(async (tx) => {
      await seedRole(tx);
      await seedUser(tx);
      await seedWarehouseTypes(tx);
      await seedSupplier(tx);
      await seedItemTypes(tx);
      await seedOperationStatusManufacturing(tx);
      await seedUnit(tx);
      await seedAttributes(tx);
      await seedProducts(tx);
      await seedItemVariants(tx);
      await seedBillOfMaterial(tx);
      await seedMaterial(tx);
      await seedBOMItem(tx);
    })
    .catch((err) => {
      console.log("err ::: ", err);
    });
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
