/*
  Warnings:

  - Made the column `approve_StatusId` on table `Purchases_Request` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE `Purchases_Request` DROP FOREIGN KEY `Purchases_Request_approve_StatusId_fkey`;

-- DropIndex
DROP INDEX `Purchases_Request_approve_StatusId_fkey` ON `Purchases_Request`;

-- AlterTable
ALTER TABLE `Purchases_Request` MODIFY `approve_StatusId` INTEGER NOT NULL DEFAULT 1;

-- AddForeignKey
ALTER TABLE `Purchases_Request` ADD CONSTRAINT `Purchases_Request_approve_StatusId_fkey` FOREIGN KEY (`approve_StatusId`) REFERENCES `Approve_Status`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
