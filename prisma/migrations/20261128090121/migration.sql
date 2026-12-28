/*
  Warnings:

  - You are about to alter the column `net_price` on the `Purchasing` table. The data in that column could be lost. The data in that column will be cast from `Decimal(65,30)` to `Double`.

*/
-- AlterTable
ALTER TABLE `Purchasing` MODIFY `net_price` DOUBLE NULL;
