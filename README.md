<div align="center">

# KosMakan Sby

**Peta Kos & Tempat Makan Terjangkau untuk Mahasiswa Surabaya**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-0F766E?style=for-the-badge&logo=vercel&logoColor=white)](https://kosma-surabaya-fas3.vercel.app/)
[![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![PostgreSQL](https://img.shields.io/badge/Neon-PostgreSQL-00E599?style=for-the-badge&logo=postgresql&logoColor=white)](https://neon.tech/)
[![Firebase](https://img.shields.io/badge/Firebase-Auth-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)](https://firebase.google.com/)

<br />

<img src="docs/banner-kosmakan-sby.jpg" alt="KosMakan Sby Preview Banner" width="100%" />

</div>

---

## Tentang Proyek

**KosMakan Sby** membantu mahasiswa baru maupun mahasiswa aktif di Surabaya menemukan **kos** dan **tempat makan hemat** di sekitar kampus acuan (ITS Sukolilo, UNAIR Kampus B & C, UNESA Ketintang & Lidah Wetan, UPN Veteran Jawa Timur, UBAYA Tenggilis, dan UK Petra) lengkap dengan jarak tempuh, rute di peta, ulasan komunitas, dan moderasi admin.

Demo online: **[https://kosma-surabaya-fas3.vercel.app/](https://kosma-surabaya-fas3.vercel.app/)**

---

## Fitur Utama

- **Peta Interaktif & Clustering (`MapLibre GL JS`)** — Menampilkan pin kampus, kos, dan tempat makan di atas peta OpenStreetMap dengan pengelompokan marker otomatis saat zoom out.
- **Filter Berbasis Kampus & Budget** — Pilih kampus acuan, atur radius jarak (`≤ 500 m` hingga `Semua Surabaya`), cari nama/area, filter harga maksimal, tipe kos (`Putra`, `Putri`, `Campur`), fasilitas (`WiFi`, `AC`, `Kamar Mandi Dalam`, dll.), kategori kuliner (`Penyetan`, `Soto/Rawon`, `Warkop`, `Warteg`, `Mie`, `Nasi`), serta filter `Halal`.
- **Rute Menuju Kampus (`OSRM` + Fallback)** — Tampilkan garis rute langsung di peta beserta estimasi waktu jalan kaki & berkendara, ditambah tautan langsung ke Google Maps.
- **Bandingkan Kos (`Compare Modal`)** — Pilih hingga 3 kos untuk membandingkan harga, jarak ke kampus, gender, sisa kamar, dan fasilitas secara berdampingan.
- **Favorit Lokal** — Simpan daftar tempat favorit di browser (`localStorage`) untuk akses cepat.
- **Kontribusi & Ulasan Komunitas** — Pengguna yang login dengan Google dapat menambah tempat baru (maks. 5 kiriman/hari untuk non-admin), menulis ulasan, mengusulkan pembaruan harga/WA, dan melaporkan data kedaluwarsa. Akun email `.ac.id` otomatis ditandai sebagai mahasiswa terverifikasi.
- **Panel Moderasi Admin (`/admin`)** — Moderator dapat menyetujui/menolak kiriman tempat baru, memverifikasi ulang data, memproses usulan edit, serta menyelesaikan laporan pengguna.

---

## Galeri Contoh Listing

Beberapa foto kos dan kuliner Surabaya yang tersedia di `src/assets/images/`:

| Kos Ekonomis | Kos Ketintang AC | Kos Putri Minimalis |
| :---: | :---: | :---: |
| <img src="src/assets/images/kos_ekonomis_bersih_1796822982716.jpg" alt="Kos Ekonomis Bersih" width="260" /> | <img src="src/assets/images/kos_ketintang_ac_1796822979749.jpg" alt="Kos Ketintang AC" width="260" /> | <img src="src/assets/images/kos_putri_minimalis_1796822981472.jpg" alt="Kos Putri Minimalis" width="260" /> |

| Penyetan Mahasiswa | Warung Rawon & Soto | Warkop Nugas 24 Jam |
| :---: | :---: | :---: |
| <img src="src/assets/images/warung_nasi_penyet_1796822981236.jpg" alt="Warung Nasi Penyet" width="260" /> | <img src="src/assets/images/warung_rawon_soto_1796822983929.jpg" alt="Warung Rawon Soto" width="260" /> | <img src="src/assets/images/warkop_mahasiswa_sby_1796822982776.jpg" alt="Warkop Mahasiswa Surabaya" width="260" /> |

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite 8, Tailwind CSS v4, Lucide React, MapLibre GL JS
- **Backend API:** Express 4, Zod, bundled ke CommonJS untuk Vercel Serverless Functions (`api/index.js` + `api/_app.js`)
- **Database:** PostgreSQL (Neon) dengan Drizzle ORM (`drizzle-orm/node-postgres`) & Drizzle Kit
- **Autentikasi:** Firebase Authentication (Google Sign-In) & Firebase Admin SDK (`verifyIdToken`)

---

## Struktur Proyek

```text
├── api/
│   ├── index.js             # Entrypoint Serverless Vercel (CommonJS)
│   ├── _app.js              # Hasil bundle Express API dari src/app.ts
│   └── package.json         # Menandai direktori api/ sebagai CommonJS
├── docs/
│   └── banner-kosmakan-sby.jpg
├── src/
│   ├── app.ts               # Definisi seluruh route Express & validasi Zod
│   ├── App.tsx              # Shell aplikasi & navigasi Jelajah / Admin
│   ├── components/          # Peta, sidebar filter, modal detail, bandingkan, admin
│   ├── context/             # AuthContext (Firebase Google Auth)
│   ├── db/
│   │   ├── index.ts         # Pool PostgreSQL (mendukung DATABASE_URL & SQL_*)
│   │   ├── schema.ts        # Skema tabel Drizzle (campuses, places, reviews, dll.)
│   │   ├── places.ts        # Query listing, ulasan, laporan, dan antrean admin
│   │   ├── users.ts         # Sinkronisasi user & pengecekan admin/mahasiswa (.ac.id)
│   │   ├── seed.ts          # Data awal 8 kampus Surabaya & 10 contoh tempat
│   │   └── drizzle.config.ts
│   ├── lib/
│   │   ├── api.ts           # Client fetch API
│   │   ├── firebase.ts      # Config Firebase Web SDK
│   │   └── firebase-admin.ts# Config Firebase Admin SDK
│   ├── middleware/
│   │   └── auth.ts          # requireAuth, optionalAuth, requireAdmin
│   ├── types/
│   │   └── kosmakan.ts
│   └── utils/
│       └── geo.ts           # Kalkulasi jarak Haversine, clustering, filter/sort
├── server.ts                # Server Express + Vite middleware untuk lokal
├── vercel.json              # Rewrite /api/* dan fallback SPA
└── vite.config.ts
```

---

## Menjalankan Secara Lokal

### 1. Clone & Install Dependensi

```bash
git clone https://github.com/Rissal-10/kosma-surabaya.git
cd kosma-surabaya
npm install --legacy-peer-deps
```

### 2. Konfigurasi Environment Variables

Salin `.env.example` menjadi `.env` lalu isi kredensial PostgreSQL (Neon) dan Firebase Web App kamu:

```env
DATABASE_URL=postgresql://user:password@host/dbname?sslmode=require
DATABASE_URL_UNPOOLED=postgresql://user:password@host/dbname?sslmode=require

VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
FIREBASE_PROJECT_ID=...
```

### 3. Push Skema Database & Isi Data Awal

```bash
npm run db:push
npm run db:seed
```

### 4. Jalankan Development Server

```bash
npm run dev
```

Aplikasi akan berjalan di `http://localhost:3000`.

---

## Ringkasan API Endpoint

| Method | Endpoint | Akses | Deskripsi |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/campuses` | Publik | Daftar kampus acuan Surabaya |
| `GET` | `/api/places` | Publik | Daftar kos & tempat makan berstatus `approved` |
| `GET` | `/api/places/:id` | Publik | Detail tempat beserta ulasan |
| `GET` | `/api/route` | Publik | Rute OSRM dari kampus ke tempat (dengan fallback estimasi) |
| `GET` | `/api/auth/me` | Auth | Profil user login saat ini |
| `GET` | `/api/my-submissions` | Auth | Daftar kiriman milik user |
| `POST` | `/api/places` | Auth | Tambah tempat baru (maks. 5/hari untuk user biasa) |
| `POST` | `/api/places/:id/reviews` | Auth | Tambah/perbarui ulasan tempat |
| `POST` | `/api/places/:id/reports` | Publik/Auth | Laporkan data tidak akurat |
| `POST` | `/api/places/:id/edits` | Auth | Usulkan perubahan harga/WA/catatan |
| `GET/PATCH/DELETE` | `/api/admin/*` | Admin | Antrean moderasi, edit listing, laporan, & usulan perubahan |

---

## Deploy ke Vercel

1. Import repository ke **Vercel** dengan preset **Vite** (`npm run build` otomatis mem-bundle `api/_app.js` dan membangun frontend ke `dist/`).
2. Masukkan variabel `.env` (`DATABASE_URL`, `VITE_FIREBASE_*`, `FIREBASE_PROJECT_ID`) di **Project Settings → Environment Variables**.
3. Daftarkan domain Vercel (misal `kosma-surabaya-fas3.vercel.app`) di **Firebase Console → Authentication → Settings → Authorized domains** dan aktifkan metode login **Google**.
