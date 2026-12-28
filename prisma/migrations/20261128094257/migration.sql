/*
  Warnings:

  - Made the column `price` on table `Purchasing_Item` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE `Purchasing` MODIFY `net_price` DOUBLE NULL DEFAULT 0;

-- AlterTable
ALTER TABLE `Purchasing_Item` MODIFY `price` DOUBLE NOT NULL DEFAULT 0;
