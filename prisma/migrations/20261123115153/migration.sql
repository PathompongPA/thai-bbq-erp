/*
  Warnings:

  - You are about to drop the column `receive_StatusId` on the `Purchasing_Item` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE `Purchasing_Item` DROP FOREIGN KEY `Purchasing_Item_receive_StatusId_fkey`;

-- DropIndex
DROP INDEX `Purchasing_Item_receive_StatusId_fkey` ON `Purchasing_Item`;

-- AlterTable
ALTER TABLE `Purchasing_Item` DROP COLUMN `receive_StatusId`;
