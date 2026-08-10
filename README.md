#  E-Commerce CRUD

**E-Commerce CRUD** adalah aplikasi web e-commerce yang dikembangkan untuk mengelola produk, pengguna, keranjang belanja, pesanan, serta proses pengelolaan data berdasarkan peran pengguna.

Aplikasi ini dikembangkan sebagai **Final Project mata kuliah Pemrograman Berbasis Kerangka Kerja (PBKK)**.

Project ini terdiri dari dua bagian utama:

* **Frontend** menggunakan React dan TypeScript.
* **Backend** menggunakan NestJS dan TypeScript.
* **Prisma ORM** digunakan untuk mengelola akses dan struktur database.

---

##  Fitur

###  Autentikasi

Aplikasi menyediakan sistem autentikasi pengguna yang meliputi:

* Registrasi pengguna
* Login pengguna
* Autentikasi menggunakan JWT
* Proteksi terhadap halaman dan resource tertentu
* Role-based access control

Terdapat beberapa role pengguna:

* **Customer**
* **Seller**
* **Admin**

---

###  Manajemen Produk

Pengguna dengan hak akses yang sesuai dapat melakukan pengelolaan data produk melalui operasi CRUD:

* Menambahkan produk
* Melihat daftar produk
* Melihat detail produk
* Mengubah data produk
* Menghapus produk
* Mengelola gambar produk
* Mengelola kategori produk
* Mengatur ketersediaan produk

Komponen frontend yang berkaitan dengan produk antara lain:

```text
ProductForm.tsx
ProductCardCustomer.tsx
ProductDetailModal.tsx
ImageGallery.tsx
```

---

###  Keranjang Belanja

Customer dapat mengelola produk yang ingin dibeli melalui fitur keranjang.

Fitur yang tersedia meliputi:

* Menambahkan produk ke keranjang
* Melihat isi keranjang
* Mengubah jumlah produk
* Menghapus produk dari keranjang
* Menambahkan catatan pada item keranjang

---

###  Manajemen Pesanan

Aplikasi menyediakan fitur pengelolaan pesanan.

Customer dapat:

* Membuat pesanan dari keranjang
* Melihat daftar pesanan
* Melihat detail pesanan

Seller dapat:

* Melihat pesanan yang berkaitan dengan produk yang dijual
* Mengelola pesanan

---

###  Seller Dashboard

Seller memiliki dashboard khusus untuk mengelola produk dan pesanan.

Fitur seller meliputi:

* Mengelola produk
* Menambahkan produk
* Mengubah produk
* Menghapus produk
* Melihat pesanan
* Mengelola pesanan

---

###  Admin Dashboard

Admin memiliki dashboard khusus untuk pengelolaan sistem.

Frontend menyediakan halaman:

```text
AdminDashboard.tsx
```

yang digunakan sebagai bagian dari antarmuka administrator.

---

###  Email Notification

Backend menyediakan module untuk menangani kebutuhan email.

Module email terdiri dari beberapa komponen seperti:

* Email service
* Email controller
* Email scheduler
* Sistem notifikasi melalui email

---

###  Shipping

Aplikasi juga memiliki fitur yang berkaitan dengan informasi pengiriman untuk mendukung proses pemesanan.

---

#  Arsitektur Sistem

Project menggunakan arsitektur **client-server** yang terdiri dari frontend dan backend.

```text
┌───────────────────────────┐
│         FRONTEND          │
│                           │
│    React + TypeScript     │
│                           │
│  Customer Dashboard       │
│  Seller Dashboard         │
│  Admin Dashboard          │
│  Product                  │
│  Cart                     │
│  Orders                   │
└─────────────┬─────────────┘
              │
              │ REST API
              ▼
┌───────────────────────────┐
│          BACKEND          │
│                           │
│          NestJS           │
│                           │
│ Authentication            │
│ Products                  │
│ Carts                     │
│ Orders                    │
│ Dashboard                 │
│ Mail                      │
│ Shipping                  │
└─────────────┬─────────────┘
              │
              ▼
┌───────────────────────────┐
│       Prisma ORM          │
└─────────────┬─────────────┘
              │
              ▼
┌───────────────────────────┐
│         Database          │
└───────────────────────────┘
```

Frontend bertanggung jawab terhadap antarmuka dan interaksi pengguna, sedangkan backend menangani business logic, autentikasi, API, dan komunikasi dengan database.

---

#  Teknologi yang Digunakan

## Frontend

* **React** — library untuk membangun antarmuka pengguna.
* **TypeScript** — bahasa pemrograman yang digunakan pada frontend.
* **Vite** — development server dan build tool.
* **CSS** — styling antarmuka.
* **ESLint** — membantu menjaga kualitas dan konsistensi kode.

## Backend

* **NestJS** — framework backend berbasis Node.js.
* **TypeScript** — bahasa pemrograman backend.
* **Prisma ORM** — ORM untuk berinteraksi dengan database.
* **JWT** — digunakan untuk autentikasi pengguna.
* **Node.js** — runtime backend.

## Tools

* **Git**
* **GitHub**
* **npm**

---

#  Autentikasi dan Otorisasi

Sistem autentikasi pada backend menggunakan **JWT (JSON Web Token)**.

Module authentication berada pada:

```text
backend/src/auth/

├── auth.controller.ts
├── auth.module.ts
├── auth.service.ts
│
├── dto/
│   ├── login.dto.ts
│   └── register.dto.ts
│
├── jwt-auth.guard.ts
├── jwt.strategy.ts
├── roles.decorator.ts
└── roles.guard.ts
```

### JWT Authentication

JWT digunakan untuk memastikan bahwa request berasal dari pengguna yang telah terautentikasi.

### Role-Based Authorization

Aplikasi juga menerapkan pembatasan akses berdasarkan role pengguna.

Role yang digunakan:

```text
Customer
Seller
Admin
```

Dengan demikian, setiap role dapat memiliki akses terhadap fitur yang berbeda sesuai dengan kebutuhan aplikasi.

---

#  Database

Project menggunakan **Prisma ORM** untuk mengelola interaksi antara backend dengan database.

Struktur database dan migration berada pada:

```text
backend/
└── prisma/
    ├── migrations/
    └── schema.prisma
```

`schema.prisma` digunakan untuk mendefinisikan struktur data yang digunakan oleh aplikasi.

Sedangkan folder `migrations` digunakan untuk mencatat perubahan struktur database selama proses pengembangan.

---

#  Implementasi CRUD

Salah satu fokus utama project ini adalah penerapan operasi **CRUD (Create, Read, Update, Delete)**.

## Product CRUD

Pengelolaan produk dilakukan melalui module:

```text
backend/src/products/

├── dto/
│   ├── create-product.dto.ts
│   └── update-product.dto.ts
│
├── products.controller.ts
├── products.module.ts
└── products.service.ts
```

### Create

Digunakan untuk menambahkan produk baru.

```text
User
 │
 ▼
Product Form
 │
 ▼
Backend API
 │
 ▼
Products Service
 │
 ▼
Prisma
 │
 ▼
Database
```

### Read

Digunakan untuk mengambil dan menampilkan data produk.

### Update

Digunakan untuk mengubah informasi produk yang sudah tersimpan.

### Delete

Digunakan untuk menghapus produk dari database.

---

#  Struktur Project

```text
ecommerce-crud/
│
├── backend/
│   │
│   ├── prisma/
│   │   ├── migrations/
│   │   └── schema.prisma
│   │
│   ├── src/
│   │   ├── auth/
│   │   │   ├── auth.controller.ts
│   │   │   ├── auth.module.ts
│   │   │   ├── auth.service.ts
│   │   │   ├── dto/
│   │   │   ├── jwt-auth.guard.ts
│   │   │   ├── jwt.strategy.ts
│   │   │   ├── roles.decorator.ts
│   │   │   └── roles.guard.ts
│   │   │
│   │   ├── carts/
│   │   ├── dashboard/
│   │   ├── mail/
│   │   ├── orders/
│   │   ├── products/
│   │   │   └── dto/
│   │   ├── prisma/
│   │   ├── scripts/
│   │   ├── stores/
│   │   ├── app.controller.ts
│   │   ├── app.module.ts
│   │   ├── app.service.ts
│   │   └── main.ts
│   │
│   ├── test/
│   ├── package.json
│   ├── nest-cli.json
│   ├── tsconfig.json
│   └── tsconfig.build.json
│
├── frontend/
│   │
│   ├── public/
│   │
│   ├── src/
│   │   ├── components/
│   │   │   ├── ImageGallery.tsx
│   │   │   ├── ProductCardCustomer.tsx
│   │   │   ├── ProductDetailModal.tsx
│   │   │   └── ProductForm.tsx
│   │   │
│   │   ├── pages/
│   │   │   ├── AdminDashboard.tsx
│   │   │   ├── Cart.tsx
│   │   │   ├── CustomerDashboard.tsx
│   │   │   ├── Dashboard.tsx
│   │   │   ├── Inbox.tsx
│   │   │   ├── Login.tsx
│   │   │   ├── Orders.tsx
│   │   │   ├── Register.tsx
│   │   │   ├── SellerDashboard.tsx
│   │   │   └── SellerOrders.tsx
│   │   │
│   │   ├── api.ts
│   │   ├── App.tsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.tsx
│   │
│   ├── package.json
│   ├── vite.config.ts
│   ├── tsconfig.json
│   └── index.html
│
└── README.md
```

---

#  Alur Aplikasi

Secara umum, alur aplikasi adalah:

```text
                  User
                   │
                   ▼
            ┌─────────────┐
            │  Register   │
            └──────┬──────┘
                   │
                   ▼
            ┌─────────────┐
            │    Login    │
            └──────┬──────┘
                   │
                   ▼
             Authentication
                   │
                   ▼
              Dashboard
                   │
        ┌──────────┼──────────┐
        │          │          │
        ▼          ▼          ▼
     Product      Cart       Order
        │          │          │
        └──────────┴──────────┘
                   │
                   ▼
              Database
```

### Customer

```text
Customer
   │
   ▼
Customer Dashboard
   │
   ├── Melihat Produk
   │
   ├── Melihat Detail Produk
   │
   ├── Tambah ke Keranjang
   │
   ├── Mengelola Keranjang
   │
   └── Membuat & Melihat Pesanan
```

### Seller

```text
Seller
   │
   ▼
Seller Dashboard
   │
   ├── Tambah Produk
   ├── Edit Produk
   ├── Hapus Produk
   └── Kelola Pesanan
```

### Admin

```text
Admin
   │
   ▼
Admin Dashboard
   │
   └── Pengelolaan Sistem
```

---

#  Cara Menjalankan Project

## Prasyarat

Pastikan perangkat sudah memiliki:

* Node.js
* npm
* Git
* Database yang sesuai dengan konfigurasi Prisma

---

## 1. Clone Repository

```bash
git clone https://github.com/jasmiineputri/ecommerce-crud.git
cd ecommerce-crud
```

---

## 2. Menjalankan Backend

Masuk ke folder backend:

```bash
cd backend
```

Install dependency:

```bash
npm install
```

Konfigurasikan environment variable sesuai dengan konfigurasi database dan backend.

Kemudian generate Prisma Client:

```bash
npx prisma generate
```

Jalankan migration:

```bash
npx prisma migrate dev
```

Jalankan backend dalam mode development:

```bash
npm run start:dev
```

---

## 3. Menjalankan Frontend

Buka terminal baru dan masuk ke folder frontend:

```bash
cd frontend
```

Install dependency:

```bash
npm install
```

Jalankan development server:

```bash
npm run dev
```

Setelah berhasil dijalankan, Vite akan memberikan alamat lokal yang dapat dibuka melalui browser.

---

#  Testing

Backend menyediakan struktur testing dari NestJS.

Untuk menjalankan unit test:

```bash
npm test
```

Untuk menjalankan end-to-end test:

```bash
npm run test:e2e
```

---

#  Tujuan Project

Project ini dibuat untuk menerapkan konsep pengembangan aplikasi web menggunakan framework dan teknologi modern.

Beberapa konsep yang diterapkan antara lain:

* Pengembangan aplikasi full-stack.
* Implementasi CRUD.
* Pembuatan REST API.
* Pengembangan frontend menggunakan React.
* Penggunaan TypeScript.
* Pengembangan backend menggunakan NestJS.
* Penggunaan Prisma ORM.
* Pengelolaan database.
* Implementasi JWT Authentication.
* Implementasi Role-Based Authorization.
* Pengelolaan produk.
* Pengelolaan keranjang belanja.
* Pengelolaan pesanan.
* Integrasi frontend dan backend.
* Database migration.

---

#  Pembelajaran yang Didapat

Melalui project ini, beberapa konsep yang dipelajari dan diterapkan adalah:

1. Memahami konsep pengembangan aplikasi full-stack.
2. Memahami komunikasi antara frontend dan backend melalui REST API.
3. Mengimplementasikan operasi CRUD.
4. Menggunakan React dan TypeScript untuk membangun frontend.
5. Menggunakan NestJS untuk membangun backend.
6. Menggunakan Prisma ORM untuk mengakses database.
7. Mengimplementasikan autentikasi menggunakan JWT.
8. Mengimplementasikan otorisasi berdasarkan role pengguna.
9. Mengelola data produk, keranjang, dan pesanan.
10. Mengintegrasikan frontend dengan backend.
11. Mengelola perubahan struktur database menggunakan migration.

---

#  Informasi Project

| Informasi          | Detail                                     |
| ------------------ | ------------------------------------------ |
| **Nama Project**   | E-Commerce CRUD                            |
| **Jenis**          | Full-Stack Web Application                 |
| **Mata Kuliah**    | Pemrograman Berbasis Kerangka Kerja (PBKK) |
| **Frontend**       | React + TypeScript                         |
| **Backend**        | NestJS + TypeScript                        |
| **ORM**            | Prisma                                     |
| **Authentication** | JWT                                        |
| **Repository**     | `ecommerce-crud`                           |

---

#  Author

**Jasmine Putri**

GitHub: [@jasmiineputri](https://github.com/jasmiineputri)

---

#  License

Project ini dibuat untuk keperluan **Final Project mata kuliah Pemrograman Berbasis Kerangka Kerja (PBKK)**.
