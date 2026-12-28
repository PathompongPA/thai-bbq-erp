# Thai BBQ ERP

เว็บแอป ERP สำหรับจัดการข้อมูลสินค้า วัตถุดิบ การผลิต และการจัดซื้อของธุรกิจร้านอาหาร พัฒนาด้วย Next.js, React, TypeScript, Prisma และ MySQL

## เริ่มต้นใช้งาน

1. ติดตั้ง dependencies ด้วย `npm install`
2. รัน `npm run setup` เพื่อสร้าง `.env` ตามคำถามใน terminal
3. เปิด MySQL ให้พร้อมใช้งาน และตั้งค่า `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD` และ `DB_ROOT_PASSWORD` ใน `.env` ให้ตรงกับสภาพแวดล้อม
4. รัน `npm run dev` แล้วเปิด [http://localhost:3000](http://localhost:3000)

โปรเจคมี `npm run docker` สำหรับสั่ง Docker Desktop และ Docker Compose บนเครื่องที่รองรับ แต่ควรตรวจสอบผลของคำสั่งใน `package.json` ก่อนใช้กับฐานข้อมูลที่มีข้อมูลอยู่

> **ระวังฐานข้อมูล:** `npm run prisma` เรียก `prisma migrate reset --force` ซึ่งล้างข้อมูลฐานข้อมูลก่อน migrate และ seed ห้ามใช้กับฐานข้อมูลที่ต้องการเก็บข้อมูล

หากแก้ `prisma/schema.prisma` ให้รัน `npx prisma generate` แล้วหยุดและเปิด development server ใหม่ด้วย `npm run dev` เพื่อให้ server โหลด Prisma Client รุ่นล่าสุด คำสั่ง generate ไม่ reset ฐานข้อมูล และไม่ได้ apply migration

## เอกสาร

- [ภาพรวมและสถานะโปรเจค](docs/PROJECT_STATUS.md) — โมดูลที่มีอยู่ ขอบเขตงานที่ยังไม่เสร็จ และข้อควรระวังจากสถานะ repository ปัจจุบัน

## คำสั่งที่มี

| คำสั่ง | หน้าที่ |
| --- | --- |
| `npm run dev` | เปิด Next.js development server |
| `npm run build` | สร้าง production build |
| `npm run start` | เปิด production server หลัง build |
| `npm run lint` | รัน ESLint |
| `npm run setup` | สร้างไฟล์ `.env` แบบโต้ตอบ |
| `npm run docker` | สั่ง Docker Desktop และสร้าง/เปิดบริการ Docker Compose |
| `npm run prisma` | รีเซ็ตฐานข้อมูล, migrate, seed และ generate Prisma client (**ล้างข้อมูล**) |

รายละเอียดเพิ่มเติมและสถานะการทำงานที่สำรวจได้อยู่ใน [docs/PROJECT_STATUS.md](docs/PROJECT_STATUS.md)
