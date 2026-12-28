# ภาพรวมและสถานะโปรเจค

**อัปเดตล่าสุด:** 28 ธันวาคม 2026
**ขอบเขต:** ตรวจ source code และ Git worktree, Prisma schema, migration status, lint และ production build รวมถึงทดสอบ workflow บางส่วนผ่าน browser บนฐานข้อมูลแยก

## ภาพรวม

Thai BBQ ERP เป็นเว็บแอปภายในสำหรับจัดการข้อมูลประกอบการดำเนินงานร้านอาหาร โครงสร้างหลักเป็น Next.js App Router และ TypeScript โดยใช้ Material UI สำหรับ UI, Prisma สำหรับ data access และ MySQL เป็นฐานข้อมูล

รูปแบบโดยรวม:

- `app/` เก็บ route และ page ของแอป
- `action/` เก็บ server actions และฟังก์ชันอ่าน/เขียนข้อมูลผ่าน Prisma
- `components/` เก็บ UI ที่ใช้ร่วมกัน
- `prisma/schema.prisma` เก็บโมเดลข้อมูล, `prisma/migrations/` เก็บ migration และ `prisma/seed/` เก็บข้อมูลตั้งต้น
- `hooks/`, `theme/` และ `lib/` เก็บ UI state, theme และโค้ดประกอบ

หน้าภายในกลุ่ม `app/(home)` ถูกครอบด้วย `requireUser()` จึงต้องมี session ก่อนเข้าหน้าหลัก ระบบเข้าสู่ระบบใช้ cookie ชื่อ `token` และตาราง `Session`

## ความคืบหน้าตามโมดูล

| โมดูล | สถานะจาก source code | รายละเอียด |
| --- | --- | --- |
| เข้าสู่ระบบ | มีโครงและ flow หลัก | มีหน้า login/register, ตรวจรหัสผ่าน, สร้าง session และ guard สำหรับหน้าภายใน |
| ข้อมูลหลัก (Master Data) | มีหลายหน้าจอและ action | มีหน้าสินค้า/วัตถุดิบ/variant, attribute, หน่วย, supplier, ประเภทคลัง และ Bill of Materials |
| การผลิต (Manufacturing) | มี flow หลักใน UI และ action | มีรายการ/หน้ารายละเอียด สร้างงาน และเปลี่ยนสถานะรอดำเนินการ, กำลังทำ, เสร็จ, ยกเลิก หรือพักไว้ |
| จัดซื้อ (Purchasing) | เพิ่ม flow และทดสอบบางส่วนแล้ว | มีการสร้าง/อนุมัติ/ปฏิเสธคำขอ, แปลงคำขอที่อนุมัติเป็น PO แยกตาม supplier, หน้า PO detail และบันทึกรับสินค้า; ยังต้องทดสอบกรณีขอบและ concurrency |
| คลังสินค้า | ยังไม่สมบูรณ์ | หน้าหลัก `/warehouse` ปัจจุบันแสดงข้อความ placeholder ส่วนเส้นทางรายละเอียดมีไฟล์อยู่ |
| แดชบอร์ด | ยังเป็น placeholder | หน้าแรกภายในแสดงข้อความ `Dash board` ยังไม่มีข้อมูลสรุป |
| บัญชี/โปรไฟล์ | มี route แต่ยังไม่เห็นงานหลัก | หน้า account และ profile มีอยู่ แต่หน้าบัญชีที่ตรวจแสดง placeholder |

### หมายเหตุเรื่องจัดซื้อ

โค้ดเพิ่มการตรวจ role สำหรับผู้อนุมัติ/สร้าง PO และผู้รับสินค้า โดยรับสินค้าแบบบางส่วนและไม่เพิ่ม stock จนกว่าจะมีโมดูลคลัง มีการทดสอบบางส่วนบนฐานข้อมูลแยก แต่ยังไม่ครบ end-to-end

## สถานะ Git ที่พบ

ขณะสำรวจมีการเปลี่ยนแปลงที่ยังไม่ commit จำนวนมากในหลายส่วนของแอป รวมถึงไฟล์ที่ถูกลบและไฟล์ใหม่ โดยเฉพาะ:

- โค้ดและ schema ของการจัดซื้อมีการเปลี่ยนแปลง
- migration 8 โฟลเดอร์ที่อยู่ใน commit ปัจจุบันถูกลบจาก worktree และมี migration 22 โฟลเดอร์ใหม่ที่ยังไม่ถูกติดตาม รวมถึง migration ใหม่สำหรับเชื่อมคำขอซื้อกับ PO
- route `app/(home)/inventory/` ที่เคยอยู่ใน Git ถูกลบใน worktree ปัจจุบัน
- มีการเปลี่ยนแปลง UI และ Prisma นอกเหนือจากโมดูลจัดซื้อ

นี่เป็นภาพสถานะเฉพาะ working tree ในเครื่อง ไม่ใช่ข้อสรุปว่าไฟล์เหล่านี้ถูก merge หรือ deploy แล้ว การตรวจครั้งนี้ไม่ได้แก้ไขหรือกู้คืนไฟล์ที่เปลี่ยนอยู่ก่อน

กู้คืน migration `20261228100522_add_order_to_attribute` จากคอลัมน์จริงในฐานข้อมูลและตรวจ checksum ตรงกับ `_prisma_migrations`; เพิ่ม `Attribute.order Int? @default(999)` ใน schema ให้ตรงกันแล้ว หลังผู้ใช้อนุมัติ ได้ apply `20261228180000_purchase_request_order_link` กับฐานข้อมูลที่ตั้งค่าไว้ โดยไม่ reset หรือลบข้อมูล

สถานะ Git ล่าสุดอยู่บน branch `wip/preserve-current-work-20261228`; มีงานเดิมปะปนกับการแก้ไขใน session นี้ และยังไม่มี staged changes หรือ commit ใหม่

## โครงสร้างข้อมูลหลัก

โมเดลใน Prisma ครอบคลุมผู้ใช้และ session, role/permission, สินค้าและ variant, attribute, หน่วย, supplier, ประเภทคลัง, BOM, manufacturing, purchasing request/order/receiving และสถานะที่เกี่ยวข้อง

แม้มีโมเดล role และ permission แต่ route guard หลักยังตรวจเพียง session; action จัดซื้อเพิ่มการตรวจ role เฉพาะ workflow แล้ว ส่วนหน้าส่วนอื่นยังไม่มีการบังคับสิทธิ์ตาม role ใน guard นี้

## การพัฒนาและการตรวจสอบ

คำสั่งที่กำหนดไว้ใน `package.json`:

- `npm run dev` — เปิด development server
- `npm run build` — สร้าง production build
- `npm run lint` — รัน ESLint
- `npm run setup` — สร้าง `.env` ด้วยการถามค่าผ่าน terminal
- `npm run docker` — เรียก Docker Desktop และ Docker Compose เพื่อเปิด MySQL
- `npm run prisma` — รีเซ็ตฐานข้อมูล, migrate, seed และ generate Prisma client

ผลตรวจล่าสุด:

- `npx prisma validate` — schema ผ่าน validation
- `npx tsc --noEmit` — ผ่าน
- `npx prisma migrate status` — ฐานข้อมูล up to date กับ migration ทั้ง 23 ชุด
- `npm run lint` — ผ่านโดยมี 9 warnings และไม่มี errors
- `npm run build` — ผ่าน รวมถึง prerender ทุกหน้า หลัง schema ฐานข้อมูลตรงกับ migration
- Browser บนฐานข้อมูลทดสอบยืนยันว่า PR/PO detail เปิดได้, breadcrumb กลับหน้ารายการที่ถูกต้อง และไม่พบ 404 หรือ page error หลังแก้ไข
- ทดสอบ receiving บนฐานข้อมูลแยก: PO-261228-001 มีประวัติรับบางส่วน 18/20 แล้วรับเพิ่ม 2 จนครบ 20/20 และสถานะเปลี่ยนเป็นครบ 100%; browser ป้องกันการกรอก 3 จากจำนวนคงเหลือ 2 โดยฐานข้อมูลไม่เปลี่ยน และผู้ไม่มี role เห็นแจ้งเตือนไม่มีฟอร์มบันทึกรับ ทั้งนี้ยังไม่ได้ทดสอบการปฏิเสธคำขอโดยตรงที่ server หรือการรับพร้อมกัน
- Prisma Client ที่ generate แล้วมี `Purchasing_Order.purchasesRequest`; หลัง restart development server ที่พอร์ต 3000 รัน query ที่เคยเกิด validation error สำเร็จกับฐานข้อมูลที่ตั้งค่าไว้ (อ่านข้อมูลเท่านั้น) และ server log แสดง `GET /purchasing?type=request` ตอบ 200 โดยหน้านี้เรียก query ดังกล่าวด้วย

การแก้ไขก่อนหน้าครอบคลุม type ของ Prisma Supplier/variant, การเชื่อม attribute value, การเลือกประเภท item FG/RAW และ slot ของ MUI notification menu; TypeScript check ผ่านใน worktree ปัจจุบัน

ยังไม่มี test script ใน `package.json`; มีการทดสอบ flow จัดซื้อบางส่วนผ่าน browser บนฐานข้อมูลแยก แต่ยังไม่ครบ end-to-end

งานตรวจสอบจัดซื้อถูกแบ่งเป็นงานย่อยพร้อม dependency, owner และเกณฑ์ผ่านไว้ใน [PURCHASING_TEST_TASKS.md](./PURCHASING_TEST_TASKS.md)

**หมายเหตุ role:** ผู้ใช้เลือกไม่ผูก role `admin` ให้บัญชี seed อัตโนมัติ ดังนั้นต้องกำหนด role ให้บัญชีผู้อนุมัติ/ผู้รับสินค้าเองก่อนใช้งาน; ไม่มีหน้า UI จัดการ role ในปัจจุบัน

**คำเตือนสำคัญ:** `npm run prisma` เริ่มด้วย `prisma migrate reset --force` ซึ่งล้างข้อมูลฐานข้อมูล ห้ามใช้กับฐานข้อมูลที่ต้องเก็บข้อมูล migration history ได้รับการกู้คืนและ migration จัดซื้อถูก apply แล้ว รวมถึงทดสอบ migration ทั้ง 23 ชุดบนฐานข้อมูลว่างแยกแล้ว

## สรุปภาพรวม

โค้ด flow จัดซื้อหลักเพิ่มแล้ว, schema ฐานข้อมูลที่ตรวจ up to date และ production build ผ่าน การทดสอบ browser ในฐานข้อมูลแยกยืนยันการสร้างคำขอ, อนุมัติ/ปฏิเสธ, แยก PO ตาม supplier, เปิดหน้า PR/PO และรับสินค้าจนครบแล้ว; ยังต้องทดสอบกรณีขอบก่อนยืนยันการใช้งานจริง

## งานที่ยังต้องทำ

เรียงตามความสำคัญ:

1. **ทดสอบ flow จัดซื้อ end-to-end ต่อ** — ทดสอบสร้างซ้ำ, สิทธิ์และข้อมูลไม่ถูกต้องที่ server รวมถึง concurrency; browser ตรวจรับครบ, ข้อจำกัดรับเกิน และการซ่อนฟอร์มสำหรับผู้ไม่มีสิทธิ์แล้ว
2. **ตรวจหน้ารายละเอียดและ flow จัดซื้อเพิ่มเติม** — หลัง restart หน้ารายการคำขอตอบ 200 แล้ว แต่ยังต้องตรวจ workflow และกรณีขอบที่เหลือ
3. **กำหนด role ให้ผู้ใช้จริง** — ต้องมี role `admin`/`owner`/`purchasing_manager` สำหรับอนุมัติและออก PO; role คลังที่เลือกไว้สำหรับบันทึกรับ
4. **ทบทวนและบันทึกงานใน branch** — ตรวจการเปลี่ยนแปลงทั้งหมดก่อน stage/commit เพราะ worktree มีงานเดิมหลายส่วนปะปนกับการแก้ไขล่าสุด
5. **ทำ Warehouse/Inventory และ Dashboard** — ทั้งสองส่วนยังไม่พร้อมใช้งาน; ต้องออกแบบข้อมูล stock และตัวชี้วัดก่อนลงมือ
6. **เพิ่ม regression tests และเก็บ lint warnings** — ไม่มี test script และยังเหลือ 9 warnings จาก ESLint
