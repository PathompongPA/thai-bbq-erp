"use server"

import { prisma } from "@/prisma/prisma";
import { Action_Form, Action_State_interface } from ".";
import { Prisma } from "@/generated/prisma/client";

export async function get_BOM_items(BOM_Id: number) {
    const bill = await prisma.bill_of_material_items.findMany({
        where: {
            bill_of_materialId: BOM_Id
        },
        include: {
            variant: true,
            billOfMaterial: true,
            unit: true
        }

    })

    const data = bill.map((item) => ({
        ...item,
        quantity: Number(item.quantity),
    }));
    return data
};


export async function create_BOM_item(
    state: Action_State_interface,
    formData: FormData
): Promise<Action_State_interface> {
    try {
        const bill_of_material_id = Number(
            formData.get("bill_of_material_id")
        )
        const material_id = Number(formData.get("material_id"))
        const unit_id = Number(formData.get("unit_id"))

        const quantityValue = formData.get("quantity")
        const noteValue = formData.get("note")

        if (
            !Number.isInteger(bill_of_material_id) ||
            bill_of_material_id <= 0
        ) {
            throw new Error("กรุณาระบุสูตรการผลิตให้ถูกต้อง")
        }

        if (!Number.isInteger(material_id) || material_id <= 0) {
            throw new Error("กรุณาเลือกวัตถุดิบ")
        }

        if (!Number.isInteger(unit_id) || unit_id <= 0) {
            throw new Error("กรุณาเลือกหน่วยนับ")
        }

        if (
            typeof quantityValue !== "string" ||
            quantityValue.trim() === ""
        ) {
            throw new Error("กรุณากรอกปริมาณวัตถุดิบ")
        }

        const quantity = new Prisma.Decimal(quantityValue)

        if (!quantity.isFinite() || quantity.lessThanOrEqualTo(0)) {
            throw new Error("ปริมาณวัตถุดิบต้องมากกว่า 0")
        }

        const note =
            typeof noteValue === "string"
                ? noteValue.trim()
                : ""

        await prisma.bill_of_material_items.create({
            data: {
                bill_of_materialId: bill_of_material_id,
                materialId: material_id,
                unitId: unit_id,
                quantity,
                note,
            },
        })

        return {
            ...state,
            success: true,
            error: undefined,
        }
    } catch (error) {
        console.error("create_BOM_item:", error)

        return {
            ...state,
            success: false,
            error:
                error instanceof Error
                    ? error.message
                    : "เกิดข้อผิดพลาดในการเพิ่มวัตถุดิบ",
        }
    }
}
export const edit_BOM_item: Action_Form =
    async (state, formData) => {
        try {
            const bill_of_material_item_id = Number(
                formData.get("bill_of_material_item_id")
            )
            const bill_of_material_id = Number(
                formData.get("bill_of_material_id")
            )
            const material_id = Number(formData.get("material_id"))
            const unit_id = Number(formData.get("unit_id"))

            const quantityValue = formData.get("quantity")
            const noteValue = formData.get("note")

            if (
                !Number.isInteger(bill_of_material_id) ||
                bill_of_material_id <= 0
            ) {
                throw new Error("กรุณาระบุสูตรการผลิตให้ถูกต้อง")
            }

            if (!Number.isInteger(material_id) || material_id <= 0) {
                throw new Error("กรุณาเลือกวัตถุดิบ")
            }

            if (!Number.isInteger(unit_id) || unit_id <= 0) {
                throw new Error("กรุณาเลือกหน่วยนับ")
            }

            if (
                typeof quantityValue !== "string" ||
                quantityValue.trim() === ""
            ) {
                throw new Error("กรุณากรอกปริมาณวัตถุดิบ")
            }

            const quantity = new Prisma.Decimal(quantityValue)

            if (!quantity.isFinite() || quantity.lessThanOrEqualTo(0)) {
                throw new Error("ปริมาณวัตถุดิบต้องมากกว่า 0")
            }

            const note =
                typeof noteValue === "string"
                    ? noteValue.trim()
                    : ""
            await prisma.bill_of_material_items.update({
                where: { id: bill_of_material_item_id },
                data: {
                    bill_of_materialId: bill_of_material_id,
                    materialId: material_id,
                    unitId: unit_id,
                    quantity,
                    note,
                }
            })
            return { ...state }
        } catch (error) {
            return { ...state, success: false, error }

        }
    }