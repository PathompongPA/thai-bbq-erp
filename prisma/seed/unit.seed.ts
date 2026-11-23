import { Prisma } from "@/generated/prisma/client";
import { ExtendedTransactionClient } from "../prisma";

export const units: Prisma.UnitCreateManyInput[] = [
  // Weight / Mass (น้ำหนัก)
  { name: "มิลลิกรัม", name_en: "milligram", symbol: "mg" },
  { name: "กรัม", name_en: "gram", symbol: "g" },
  { name: "กิโลกรัม", name_en: "kilogram", symbol: "kg" },
  { name: "เมตริกตัน", name_en: "metric ton", symbol: "t" },
  { name: "ออนซ์", name_en: "ounce", symbol: "oz" },
  { name: "ปอนด์", name_en: "pound", symbol: "lb" },
  { name: "สโตน", name_en: "stone", symbol: "st" },
  { name: "ตันสั้น", name_en: "short ton", symbol: "US ton" },
  { name: "ตันยาว", name_en: "long ton", symbol: "long ton" },

  // Length (ความยาว)
  { name: "มิลลิเมตร", name_en: "millimeter", symbol: "mm" },
  { name: "เซนติเมตร", name_en: "centimeter", symbol: "cm" },
  { name: "เมตร", name_en: "meter", symbol: "m" },
  { name: "กิโลเมตร", name_en: "kilometer", symbol: "km" },
  { name: "นิ้ว", name_en: "inch", symbol: "in" },
  { name: "ฟุต", name_en: "foot", symbol: "ft" },
  { name: "หลา", name_en: "yard", symbol: "yd" },
  { name: "ไมล์", name_en: "mile", symbol: "mi" },

  // Area (พื้นที่)
  { name: "ตารางมิลลิเมตร", name_en: "square millimeter", symbol: "mm²" },
  { name: "ตารางเซนติเมตร", name_en: "square centimeter", symbol: "cm²" },
  { name: "ตารางเมตร", name_en: "square meter", symbol: "m²" },
  { name: "ตารางกิโลเมตร", name_en: "square kilometer", symbol: "km²" },
  { name: "ไร่", name_en: "rai", symbol: "rai" },
  { name: "งาน", name_en: "ngan", symbol: "ngan" },
  { name: "ตารางวา", name_en: "square wah", symbol: "sq.wah" },
  { name: "เอเคอร์", name_en: "acre", symbol: "ac" },
  { name: "เฮกตาร์", name_en: "hectare", symbol: "ha" },
  { name: "ตารางฟุต", name_en: "square foot", symbol: "ft²" },

  // Volume (ปริมาตร)
  { name: "มิลลิลิตร", name_en: "milliliter", symbol: "mL" },
  { name: "ลิตร", name_en: "liter", symbol: "L" },
  { name: "ลูกบาศก์เซนติเมตร", name_en: "cubic centimeter", symbol: "cm³" },
  { name: "ลูกบาศก์เมตร", name_en: "cubic meter", symbol: "m³" },
  { name: "ลูกบาศก์นิ้ว", name_en: "cubic inch", symbol: "in³" },
  { name: "ลูกบาศก์ฟุต", name_en: "cubic foot", symbol: "ft³" },
  { name: "ช้อนชา", name_en: "teaspoon", symbol: "tsp" },
  { name: "ช้อนโต๊ะ", name_en: "tablespoon", symbol: "tbsp" },
  { name: "ถ้วย", name_en: "cup", symbol: "cup" },
  { name: "ไพนต์", name_en: "pint", symbol: "pt" },
  { name: "ควอร์ต", name_en: "quart", symbol: "qt" },
  { name: "แกลลอน", name_en: "gallon", symbol: "gal" },
  { name: "บาร์เรล", name_en: "barrel", symbol: "bbl" },
  { name: "ออนซ์ของเหลว", name_en: "fluid ounce", symbol: "fl oz" },

  // Count / Quantity (จำนวน)
  { name: "ชิ้น", name_en: "piece", symbol: "pc" },
  { name: "อัน", name_en: "unit", symbol: "unit" },
  { name: "ตัว", name_en: "item", symbol: "item" },
  { name: "คู่", name_en: "pair", symbol: "pr" },
  { name: "โหล", name_en: "dozen", symbol: "doz" },
  { name: "ครึ่งโหล", name_en: "half dozen", symbol: "half doz" },
  { name: "ชุด", name_en: "set", symbol: "set" },
  { name: "แพ็ค", name_en: "pack", symbol: "pack" },
  { name: "กล่อง", name_en: "box", symbol: "box" },
  { name: "ลัง", name_en: "case", symbol: "case" },
  { name: "ถุง", name_en: "bag", symbol: "bag" },
  { name: "ซอง", name_en: "sachet", symbol: "sachet" },
  { name: "ขวด", name_en: "bottle", symbol: "btl" },
  { name: "กระป๋อง", name_en: "can", symbol: "can" },
  { name: "ม้วน", name_en: "roll", symbol: "roll" },
  { name: "แผ่น", name_en: "sheet", symbol: "sheet" },
  { name: "ถาด", name_en: "tray", symbol: "tray" },
  { name: "พาเลท", name_en: "pallet", symbol: "pallet" },
  { name: "ห่อ", name_en: "bundle", symbol: "bundle" },
  { name: "กระสอบ", name_en: "sack", symbol: "sack" },

  // Time (เวลา)
  { name: "วินาที", name_en: "second", symbol: "s" },
  { name: "นาที", name_en: "minute", symbol: "min" },
  { name: "ชั่วโมง", name_en: "hour", symbol: "h" },
  { name: "วัน", name_en: "day", symbol: "d" },
  { name: "สัปดาห์", name_en: "week", symbol: "wk" },
  { name: "เดือน", name_en: "month", symbol: "mo" },
  { name: "ปี", name_en: "year", symbol: "yr" },

  // Temperature (อุณหภูมิ)
  { name: "องศาเซลเซียส", name_en: "degree Celsius", symbol: "°C" },
  { name: "องศาฟาเรนไฮต์", name_en: "degree Fahrenheit", symbol: "°F" },
  { name: "เคลวิน", name_en: "kelvin", symbol: "K" },

  // Other (หน่วยอื่น ๆ)
  { name: "เปอร์เซ็นต์", name_en: "percent", symbol: "%" },
  { name: "ส่วนในล้านส่วน", name_en: "parts per million", symbol: "ppm" },
  { name: "ส่วนในพันล้านส่วน", name_en: "parts per billion", symbol: "ppb" },
  { name: "กิโลวัตต์", name_en: "kilowatt", symbol: "kW" },
  { name: "วัตต์", name_en: "watt", symbol: "W" },
  { name: "กิโลวัตต์ชั่วโมง", name_en: "kilowatt-hour", symbol: "kWh" },
  { name: "บาร์", name_en: "bar", symbol: "bar" },
  { name: "ปาสกาล", name_en: "pascal", symbol: "Pa" },
  { name: "กิโลปาสกาล", name_en: "kilopascal", symbol: "kPa" },
  { name: "บรรยากาศ", name_en: "standard atmosphere", symbol: "atm" },
];

export const createSeedUnit = async (tx: ExtendedTransactionClient) => {
  await tx.unit.createMany({
    data: units,
  });
};
