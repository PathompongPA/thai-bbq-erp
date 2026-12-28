/*
  Warnings:

  - Made the column `purchase_Request_PurposeId` on table `Purchases_Request` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE `Purchases_Request` DROP FOREIGN KEY `Purchases_Request_purchase_Request_PurposeId_fkey`;

-- DropIndex
DROP INDEX `Purchases_Request_purchase_Request_PurposeId_fkey` ON `Purchases_Request`;

-- AlterTable
ALTER TABLE `Purchases_Request` MODIFY `purchase_Request_PurposeId` INTEGER NOT NULL DEFAULT 1;

-- AddForeignKey
ALTER TABLE `Purchases_Request` ADD CONSTRAINT `Purchases_Request_purchase_Request_PurposeId_fkey` FOREIGN KEY (`purchase_Request_PurposeId`) REFERENCES `Purchase_Request_Purpose`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
