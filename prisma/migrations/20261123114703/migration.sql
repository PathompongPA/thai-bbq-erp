/*
  Warnings:

  - You are about to drop the column `actualEnd` on the `Purchasing` table. All the data in the column will be lost.
  - You are about to drop the column `actualStart` on the `Purchasing` table. All the data in the column will be lost.
  - You are about to drop the column `plantStart` on the `Purchasing` table. All the data in the column will be lost.
  - Added the required column `approveAt` to the `Purchasing` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `Purchasing_Item` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `Purchasing_Receiving` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `Purchasing` DROP COLUMN `actualEnd`,
    DROP COLUMN `actualStart`,
    DROP COLUMN `plantStart`,
    ADD COLUMN `approveAt` DATETIME(3) NOT NULL,
    ADD COLUMN `approveBy` INTEGER NULL,
    ADD COLUMN `createBy` INTEGER NULL,
    ADD COLUMN `receive_StatusId` INTEGER NULL;

-- AlterTable
ALTER TABLE `Purchasing_Item` ADD COLUMN `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    ADD COLUMN `receive_StatusId` INTEGER NULL,
    ADD COLUMN `updatedAt` DATETIME(3) NOT NULL;

-- AlterTable
ALTER TABLE `Purchasing_Receiving` ADD COLUMN `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    ADD COLUMN `purchasing_ItemId` INTEGER NULL,
    ADD COLUMN `updatedAt` DATETIME(3) NOT NULL;

-- CreateTable
CREATE TABLE `Receive_Status` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(191) NOT NULL,
    `name_en` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Purchasing` ADD CONSTRAINT `Purchasing_createBy_fkey` FOREIGN KEY (`createBy`) REFERENCES `User`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Purchasing` ADD CONSTRAINT `Purchasing_approveBy_fkey` FOREIGN KEY (`approveBy`) REFERENCES `User`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Purchasing` ADD CONSTRAINT `Purchasing_receive_StatusId_fkey` FOREIGN KEY (`receive_StatusId`) REFERENCES `Receive_Status`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Purchasing_Item` ADD CONSTRAINT `Purchasing_Item_receive_StatusId_fkey` FOREIGN KEY (`receive_StatusId`) REFERENCES `Receive_Status`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Purchasing_Receiving` ADD CONSTRAINT `Purchasing_Receiving_purchasing_ItemId_fkey` FOREIGN KEY (`purchasing_ItemId`) REFERENCES `Purchasing_Item`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
