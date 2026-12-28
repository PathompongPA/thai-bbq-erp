-- AlterTable
ALTER TABLE `Purchasing` ADD COLUMN `net_item` INTEGER NULL DEFAULT 0,
    ADD COLUMN `net_quantity` INTEGER NULL DEFAULT 0,
    ADD COLUMN `net_receive_percent` INTEGER NULL DEFAULT 0,
    ADD COLUMN `supplierId` INTEGER NULL;

-- AddForeignKey
ALTER TABLE `Purchasing` ADD CONSTRAINT `Purchasing_supplierId_fkey` FOREIGN KEY (`supplierId`) REFERENCES `supplier`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
