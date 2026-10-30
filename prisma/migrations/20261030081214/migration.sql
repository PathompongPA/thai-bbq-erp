-- AlterTable
ALTER TABLE `Warehouse_type` ADD COLUMN `code` VARCHAR(191) NULL,
    ADD COLUMN `description` VARCHAR(191) NULL,
    ADD COLUMN `maxTemperature` INTEGER NULL,
    ADD COLUMN `minTemperature` INTEGER NULL,
    ADD COLUMN `name_en` VARCHAR(191) NULL;
