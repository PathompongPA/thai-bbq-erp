/*
  Warnings:

  - Added the required column `updatedAt` to the `Approve_Status` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `Receive_Status` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `Approve_Status` ADD COLUMN `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    ADD COLUMN `updatedAt` DATETIME(3) NOT NULL;

-- AlterTable
ALTER TABLE `Purchases_Request` ADD COLUMN `net_price` DOUBLE NULL DEFAULT 0,
    ADD COLUMN `net_product` DOUBLE NOT NULL DEFAULT 0,
    ADD COLUMN `net_quantity` DOUBLE NOT NULL DEFAULT 0,
    ADD COLUMN `plantDate` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3);

-- AlterTable
ALTER TABLE `Receive_Status` ADD COLUMN `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    ADD COLUMN `updatedAt` DATETIME(3) NOT NULL;

-- CreateTable
CREATE TABLE `Purchases_Type` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(191) NOT NULL,
    `name_en` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
