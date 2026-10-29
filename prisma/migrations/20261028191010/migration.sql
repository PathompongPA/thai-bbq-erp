/*
  Warnings:

  - You are about to alter the column `quantity` on the `Bill_of_material_items` table. The data in that column could be lost. The data in that column will be cast from `Decimal(3,3)` to `Decimal(10,3)`.

*/
-- AlterTable
ALTER TABLE `Bill_of_material_items` MODIFY `quantity` DECIMAL(10, 3) NOT NULL;
