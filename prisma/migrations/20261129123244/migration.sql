/*
  Warnings:

  - You are about to drop the column `approve` on the `Purchasing` table. All the data in the column will be lost.
  - You are about to drop the `demo` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `demo_2` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `demo_2` DROP FOREIGN KEY `demo_2_demoId_fkey`;

-- AlterTable
ALTER TABLE `Purchasing` DROP COLUMN `approve`,
    ADD COLUMN `approve_StatusId` INTEGER NULL;

-- DropTable
DROP TABLE `demo`;

-- DropTable
DROP TABLE `demo_2`;

-- CreateTable
CREATE TABLE `Approve_Status` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(191) NULL,
    `name_en` VARCHAR(191) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Purchasing` ADD CONSTRAINT `Purchasing_approve_StatusId_fkey` FOREIGN KEY (`approve_StatusId`) REFERENCES `Approve_Status`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
