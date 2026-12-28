/*
  Warnings:

  - Made the column `code` on table `Purchases_Request` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE `Purchases_Request` MODIFY `code` VARCHAR(191) NOT NULL;
