import { prisma } from "../prisma"

const purchaseRequestPurposes = [
    {
        title: "ทดสอบระบบ",
        description: "ทดสอบระบบ การจัดซื้อ",
    },
    {
        title: "เติมสต็อกสินค้า",
        description: "เติมสินค้าและวัตถุดิบที่ใกล้หมด เช่น บรรจุภัณฑ์หรือวัตถุดิบอาหาร",
    },
    {
        title: "ซื้อวัตถุดิบเพื่อผลิต",
        description: "ซื้อวัตถุดิบและอุปกรณ์สำหรับการผลิต เช่น เนื้อสัตว์หรือเครื่องปรุง",
    },
    {
        title: "ซื้ออุปกรณ์สำนักงาน",
        description: "ซื้ออุปกรณ์สำหรับใช้ในบริษัท เช่น เครื่องเขียนหรืออุปกรณ์ทำความสะอาด",
    },
    {
        title: "เปลี่ยนของชำรุด",
        description: "ทดแทนของที่ชำรุดหรือหมดอายุ เช่น เครื่องมือหรืออะไหล่",
    },
    {
        title: "ซื้อของเร่งด่วน",
        description: "แก้ไขปัญหาเร่งด่วน เช่น วัตถุดิบขาดหรืออุปกรณ์เสีย",
    },
    {
        title: "เพิ่มกำลังการผลิต",
        description: "รองรับงานที่เพิ่มขึ้น เช่น เครื่องจักรหรืออุปกรณ์การผลิต",
    },
    {
        title: "สำหรับโครงการ",
        description: "ซื้อของสำหรับโครงการเฉพาะ เช่น เปิดสาขาหรือปรับปรุงพื้นที่",
    },
    {
        title: "อื่นๆ",
        description: "สำหรับการจัดซื้อที่ไม่ตรงกับหมวดหมู่ข้างต้น พร้อมระบุรายละเอียดเพิ่มเติม",
    }
];
export type PurchaseRequestPurpose_Type = {
    id: number,
    title: string,
    description: string,
}
export const seedPurchaseRequestPurposes = async () => {
    for (const purpose of purchaseRequestPurposes) {
        await prisma.purchase_Request_Purpose.create({
            data: purpose
        })
    }
}