-- DropForeignKey
ALTER TABLE `Purchases_Request` DROP FOREIGN KEY `Purchases_Request_approve_StatusId_fkey`;

-- DropIndex
DROP INDEX `Purchases_Request_approve_StatusId_fkey` ON `Purchases_Request`;

-- AlterTable
ALTER TABLE `Purchases_Request` MODIFY `approve_StatusId` INTEGER NULL DEFAULT 1;

-- AddForeignKey
ALTER TABLE `Purchases_Request` ADD CONSTRAINT `Purchases_Request_approve_StatusId_fkey` FOREIGN KEY (`approve_StatusId`) REFERENCES `Approve_Status`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
