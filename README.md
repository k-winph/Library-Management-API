## วิธีการรันโปรเจกต์
- พิมพ์คำสั่ง npm run dev ใน Terminal

## API Endpoints
# Books
- GET /api/books – รายการหนังสือทั้งหมด
- GET /api/books/stats – สถิติรวมของหนังสือ
- GET /api/books/id – ข้อมูลหนังสือรายตัว
- POST /api/books – เพิ่มหนังสือใหม่
- PUT /api/books/id – แก้ไขหนังสือ
- DELETE /api/books/id – ลบหนังสือ
# Authors
- GET /api/authors – รายการนักเขียนทั้งหมด
- GET /api/authors/id – ข้อมูลนักเขียนรายบุคคล
- POST /api/authors – เพิ่มนักเขียนใหม่
- PUT /api/authors/id – แก้ไขข้อมูลนักเขียน
- DELETE /api/authors/id – ลบนักเขียน
# Categories
- GET /api/categories – รายการหมวดหมู่ทั้งหมด
- GET /api/categories/id – ข้อมูลหมวดหมู่รายตัว
- POST /api/categories – เพิ่มหมวดหมู่ใหม่
- PUT /api/categories/id – แก้ไขข้อมูลหมวดหมู่
- DELETE /api/categories/id – ลบหมวดหมู่