-- DropForeignKey
ALTER TABLE `Purchases_Request` DROP FOREIGN KEY `Purchases_Request_purchase_Request_PurposeId_fkey`;

-- DropIndex
DROP INDEX `Purchases_Request_purchase_Request_PurposeId_fkey` ON `Purchases_Request`;

-- AlterTable
ALTER TABLE `Purchases_Request` MODIFY `purchase_Request_PurposeId` INTEGER NULL;

-- AddForeignKey
ALTER TABLE `Purchases_Request` ADD CONSTRAINT `Purchases_Request_purchase_Request_PurposeId_fkey` FOREIGN KEY (`purchase_Request_PurposeId`) REFERENCES `Purchase_Request_Purpose`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
