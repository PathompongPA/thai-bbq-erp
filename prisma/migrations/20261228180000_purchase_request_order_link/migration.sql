-- AlterTable
ALTER TABLE `Purchasing_Order`
    ADD COLUMN `purchasesRequestId` INTEGER NULL;

-- AlterTable
ALTER TABLE `Purchasing_Order_Item`
    ADD COLUMN `purchasesRequestItemId` INTEGER NULL;

-- CreateIndex
CREATE UNIQUE INDEX `Purchasing_Order_purchasesRequestId_supplierId_key`
    ON `Purchasing_Order`(`purchasesRequestId`, `supplierId`);

-- CreateIndex
CREATE UNIQUE INDEX `Purchasing_Order_Item_purchasesRequestItemId_key`
    ON `Purchasing_Order_Item`(`purchasesRequestItemId`);

-- AddForeignKey
ALTER TABLE `Purchasing_Order`
    ADD CONSTRAINT `Purchasing_Order_purchasesRequestId_fkey`
    FOREIGN KEY (`purchasesRequestId`) REFERENCES `Purchases_Request`(`id`)
    ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Purchasing_Order_Item`
    ADD CONSTRAINT `Purchasing_Order_Item_purchasesRequestItemId_fkey`
    FOREIGN KEY (`purchasesRequestItemId`) REFERENCES `Purchases_Request_Item`(`id`)
    ON DELETE SET NULL ON UPDATE CASCADE;
