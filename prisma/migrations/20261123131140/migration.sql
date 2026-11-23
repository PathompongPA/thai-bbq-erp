/*
  Warnings:

  - Added the required column `quantity` to the `Purchasing_Receiving` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `Purchasing_Receiving` ADD COLUMN `quantity` INTEGER NOT NULL;
