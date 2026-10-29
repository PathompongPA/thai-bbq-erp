-- AlterTable
ALTER TABLE `Bill_of_material_items` MODIFY `sequence` INTEGER NULL;

-- AlterTable
ALTER TABLE `Item` ADD COLUMN `unitId` INTEGER NULL;

-- AddForeignKey
ALTER TABLE `Item` ADD CONSTRAINT `Item_unitId_fkey` FOREIGN KEY (`unitId`) REFERENCES `Unit`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
