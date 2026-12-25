# Sim Xers — 21st Birthday Card Maker & Wish Wall 🎂🐣

หน้าเว็บแต่งการ์ดวันเกิด DIY และบอร์ดรวมคำอวยพรอายุครบ 21 ปี สำหรับสตรีมเมอร์ **Sim Xers (น้องซิม)** (6 มกราคม)

## ไฟล์ในโปรเจกต์
- `index.html` — โครงสร้างหน้าเว็บ (Countdown, เค้กเป่าเทียน 21, น้องเป็ดเดินเล่น, สตูดิโอแต่งการ์ด, Wish Wall และ Firebase SDK พร้อมใช้)
- `style.css` — ธีมเป็ดเหลืองพาสเทล (`#FFF8DC`) · ครีม · แดงแอปเปิ้ล, ลายกระดาษการ์ด/เทปวาชิ และ Masonry Grid เอียงสไตล์โพลารอยด์
- `script.js` — ระบบ Confetti, นับถอยหลังเวลาไทย (`Asia/Bangkok`), Drag & Drop สติ๊กเกอร์, ดาวน์โหลด PNG ด้วย `html2canvas` และระบบบอร์ด **Realtime Firestore** (fallback เป็น `localStorage` อัตโนมัติถ้ายังไม่ใส่ `firebaseConfig`)

## เปิดบอร์ดออนไลน์ให้พี่แชททุกคนเห็นการ์ดร่วมกัน (Firebase Firestore — ฟรี)

1. เข้า [console.firebase.google.com](https://console.firebase.google.com/) → **Create a project** (ตั้งชื่อ เช่น `simxers-bd21`)
2. เมนูซ้ายเลือก **Build → Firestore Database → Create database** → เลือกโซนใกล้ไทย (`asia-southeast1`)
3. ไปที่แท็บ **Rules** ใน Firestore แล้ววางกฎด้านล่างนี้ → กด **Publish**:

```rules
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /simxers_bd21_wishes/{wishId} {
      allow read: if true;
      allow create: if request.resource.data.message is string
                    && request.resource.data.message.size() > 0
                    && request.resource.data.message.size() <= 300
                    && request.resource.data.sender is string
                    && request.resource.data.sender.size() <= 40;
      allow update: if request.resource.data.diff(resource.data).affectedKeys().hasOnly(['reactions']);
      allow delete: if false;
    }
  }
}
```

4. กดไอคอนฟันเฟือง **Project settings** → เลื่อนลงมาที่ **Your apps** → กดไอคอนเว็บ **`</>`** → ลงทะเบียนแอป แล้วคัดลอก **`firebaseConfig`**
5. นำค่า `firebaseConfig` มาวางแทนที่ในไฟล์ `script.js` (บรรทัด ~14–21) — เว็บจะเปลี่ยนสถานะเป็น **`🟢 ออนไลน์ Realtime (ทุกคนเห็นการ์ดร่วมกัน)`** อัตโนมัติทันที!

## นำขึ้น GitHub Pages
1. สร้าง Repository ใหม่ใน Organization `simxers` ชื่อ **`bd21`** (Public)
2. อัปโหลด `index.html`, `style.css`, `script.js` เข้าไป
3. เปิด **Settings → Pages** → เลือก Branch `main` / `/ (root)` → กด **Save**
   → จะได้ลิงก์ **`https://simxers.github.io/bd21/`**
