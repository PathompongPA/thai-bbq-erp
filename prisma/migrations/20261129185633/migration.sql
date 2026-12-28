/*
  Warnings:

  - You are about to drop the `Purchasing` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Purchasing_Item` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Purchasing_Receiving` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `Purchasing` DROP FOREIGN KEY `Purchasing_approveBy_fkey`;

-- DropForeignKey
ALTER TABLE `Purchasing` DROP FOREIGN KEY `Purchasing_approve_StatusId_fkey`;

-- DropForeignKey
ALTER TABLE `Purchasing` DROP FOREIGN KEY `Purchasing_createBy_fkey`;

-- DropForeignKey
ALTER TABLE `Purchasing` DROP FOREIGN KEY `Purchasing_receive_StatusId_fkey`;

-- DropForeignKey
ALTER TABLE `Purchasing` DROP FOREIGN KEY `Purchasing_supplierId_fkey`;

-- DropForeignKey
ALTER TABLE `Purchasing_Item` DROP FOREIGN KEY `Purchasing_Item_item_VariantId_fkey`;

-- DropForeignKey
ALTER TABLE `Purchasing_Item` DROP FOREIGN KEY `Purchasing_Item_purchasingId_fkey`;

-- DropForeignKey
ALTER TABLE `Purchasing_Item` DROP FOREIGN KEY `Purchasing_Item_unitId_fkey`;

-- DropForeignKey
ALTER TABLE `Purchasing_Receiving` DROP FOREIGN KEY `Purchasing_Receiving_purchasing_ItemId_fkey`;

-- DropTable
DROP TABLE `Purchasing`;

-- DropTable
DROP TABLE `Purchasing_Item`;

-- DropTable
DROP TABLE `Purchasing_Receiving`;

-- CreateTable
CREATE TABLE `Purchases_Request` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `code` VARCHAR(191) NULL,
    `createBy` INTEGER NULL,
    `approveBy` INTEGER NULL,
    `approve_StatusId` INTEGER NULL,
    `approveAt` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Purchases_Request_Item` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `quantity` INTEGER NOT NULL,
    `price` DOUBLE NULL,
    `net_price` DOUBLE NULL,
    `purchases_RequestId` INTEGER NULL,
    `item_VariantId` INTEGER NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Purchasing_Order` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `code` VARCHAR(191) NULL,
    `complete` BOOLEAN NOT NULL DEFAULT false,
    `net_item` INTEGER NULL DEFAULT 0,
    `net_quantity` INTEGER NULL DEFAULT 0,
    `net_price` DOUBLE NULL DEFAULT 0,
    `net_receive_percent` INTEGER NULL DEFAULT 0,
    `supplierId` INTEGER NULL,
    `receive_StatusId` INTEGER NULL,
    `completeAt` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Purchasing_Order_Item` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `plantQuantity` INTEGER NOT NULL,
    `receiveQuantity` INTEGER NULL DEFAULT 0,
    `receivePercent` INTEGER NULL DEFAULT 0,
    `price` DOUBLE NOT NULL DEFAULT 0,
    `item_VariantId` INTEGER NULL,
    `purchasingId` INTEGER NULL,
    `unitId` INTEGER NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Purchasing_Item_Receiving` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `quantity` INTEGER NOT NULL,
    `purchasing_ItemId` INTEGER NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Purchases_Request` ADD CONSTRAINT `Purchases_Request_createBy_fkey` FOREIGN KEY (`createBy`) REFERENCES `User`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Purchases_Request` ADD CONSTRAINT `Purchases_Request_approveBy_fkey` FOREIGN KEY (`approveBy`) REFERENCES `User`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Purchases_Request` ADD CONSTRAINT `Purchases_Request_approve_StatusId_fkey` FOREIGN KEY (`approve_StatusId`) REFERENCES `Approve_Status`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Purchases_Request_Item` ADD CONSTRAINT `Purchases_Request_Item_purchases_RequestId_fkey` FOREIGN KEY (`purchases_RequestId`) REFERENCES `Purchases_Request`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Purchases_Request_Item` ADD CONSTRAINT `Purchases_Request_Item_item_VariantId_fkey` FOREIGN KEY (`item_VariantId`) REFERENCES `Item_Variant`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Purchasing_Order` ADD CONSTRAINT `Purchasing_Order_supplierId_fkey` FOREIGN KEY (`supplierId`) REFERENCES `supplier`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Purchasing_Order` ADD CONSTRAINT `Purchasing_Order_receive_StatusId_fkey` FOREIGN KEY (`receive_StatusId`) REFERENCES `Receive_Status`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Purchasing_Order_Item` ADD CONSTRAINT `Purchasing_Order_Item_item_VariantId_fkey` FOREIGN KEY (`item_VariantId`) REFERENCES `Item_Variant`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Purchasing_Order_Item` ADD CONSTRAINT `Purchasing_Order_Item_purchasingId_fkey` FOREIGN KEY (`purchasingId`) REFERENCES `Purchasing_Order`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Purchasing_Order_Item` ADD CONSTRAINT `Purchasing_Order_Item_unitId_fkey` FOREIGN KEY (`unitId`) REFERENCES `Unit`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Purchasing_Item_Receiving` ADD CONSTRAINT `Purchasing_Item_Receiving_purchasing_ItemId_fkey` FOREIGN KEY (`purchasing_ItemId`) REFERENCES `Purchasing_Order_Item`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
