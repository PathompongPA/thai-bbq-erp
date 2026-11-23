/*
  Warnings:

  - You are about to drop the `inventory` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
DROP TABLE `inventory`;

-- CreateTable
CREATE TABLE `Purchasing` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `code` VARCHAR(191) NULL,
    `plantStart` DATETIME(3) NULL,
    `actualStart` DATETIME(3) NULL,
    `actualEnd` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Purchasing_Item` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `plantQuantity` INTEGER NOT NULL,
    `receiveQuantity` INTEGER NOT NULL,
    `item_VariantId` INTEGER NULL,
    `purchasingId` INTEGER NULL,
    `unitId` INTEGER NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Purchasing_Receiving` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Purchasing_Item` ADD CONSTRAINT `Purchasing_Item_item_VariantId_fkey` FOREIGN KEY (`item_VariantId`) REFERENCES `Item_Variant`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Purchasing_Item` ADD CONSTRAINT `Purchasing_Item_purchasingId_fkey` FOREIGN KEY (`purchasingId`) REFERENCES `Purchasing`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Purchasing_Item` ADD CONSTRAINT `Purchasing_Item_unitId_fkey` FOREIGN KEY (`unitId`) REFERENCES `Unit`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
