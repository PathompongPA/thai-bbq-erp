/*
  Warnings:

  - You are about to drop the column `attributeId` on the `VariantAttribute` table. All the data in the column will be lost.
  - You are about to drop the column `value` on the `VariantAttribute` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE `VariantAttribute` DROP FOREIGN KEY `VariantAttribute_attributeId_fkey`;

-- DropIndex
DROP INDEX `VariantAttribute_attributeId_fkey` ON `VariantAttribute`;

-- AlterTable
ALTER TABLE `VariantAttribute` DROP COLUMN `attributeId`,
    DROP COLUMN `value`,
    ADD COLUMN `attributeValueId` INTEGER NULL;

-- AddForeignKey
ALTER TABLE `VariantAttribute` ADD CONSTRAINT `VariantAttribute_attributeValueId_fkey` FOREIGN KEY (`attributeValueId`) REFERENCES `AttributeValue`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
