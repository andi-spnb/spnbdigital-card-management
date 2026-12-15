# PRD.md — Product Requirements Document
# SPNBDigital Google Review Card Management System

**Versi**: 2.0  
**Tanggal**: 2026-10-15  
**Status**: IN_PROGRESS

---

## 1. RINGKASAN EKSEKUTIF

### 1.1 Tujuan Produk

SPNBDigital adalah sistem manajemen kartu Google Review berbasis QR Code dan NFC. Sistem ini memungkinkan:

1. **Admin** membuat kartu secara massal dengan QR Code dan URL NFC otomatis
2. **Admin** menjual kartu kepada pelanggan (pemilik toko/bisnis)
3. **Pelanggan** mengaktifkan kartu sendiri dengan kode aktivasi unik
4. **Pengunjung** scan QR/tap NFC untuk langsung diarahkan ke Google Review

### 1.2 Value Proposition

- Kartu fisik dengan QR Code permanen yang tidak perlu dicetak ulang
- Pemilik toko dapat mengubah URL Google Review kapan saja
- Sistem aktivasi mandiri yang aman dengan kode unik
- Manajemen batch produksi untuk skala besar

### 1.3 Target Pengguna

| Pengguna | Deskripsi |
|----------|-----------|
| **Admin** | Operator SPNBDigital yang mengelola kartu dan sistem |
| **Pemilik Toko** | Pelanggan yang membeli kartu dan mengaktifkannya |
| **Pengunjung** | Orang yang scan QR/tap NFC untuk memberikan review |

---

## 2. ARSITEKTUR SISTEM

### 2.1 Stack Teknologi

| Layer | Teknologi |
|-------|-----------|
| **Frontend** | HTML5, Tailwind CSS, Vanilla JavaScript |
| **Backend** | Node.js + Express.js |
| **Database** | SQLite (development), MySQL (production) |
| **Domain** | card.spnbdigital.id |

### 2.2 Struktur Aplikasi

```
├── server/                 # Backend Node.js
│   ├── config/            # Konfigurasi database & app
│   ├── models/            # Sequelize models
│   ├── controllers/       # Request handlers
│   ├── middleware/        # Auth, validation, rate limit
│   ├── routes/            # API endpoints
│   ├── services/          # Business logic
│   └── utils/             # Helpers (QR, token, dll)
├── app/                    # Frontend pages
├── assets/                 # CSS, JS, images
├── public/                 # Static files & QR codes
└── database/              # SQLite & migrations
```

---

## 3. MODEL DATA

### 3.1 Entitas Utama

#### users (Admin)
| Field | Type | Description |
|-------|------|-------------|
| id | INTEGER | Primary key |
| username | VARCHAR(50) | Username unik |
| password_hash | VARCHAR(255) | Bcrypt hash |
| name | VARCHAR(100) | Nama lengkap |
| role | ENUM | admin, superadmin |
| is_active | BOOLEAN | Status aktif |
| created_at | DATETIME | Waktu dibuat |
| updated_at | DATETIME | Waktu diupdate |

#### batches (Batch Produksi)
| Field | Type | Description |
|-------|------|-------------|
| id | INTEGER | Primary key |
| batch_number | VARCHAR(20) | Nomor batch (BTH-20261015-001) |
| quantity | INTEGER | Jumlah kartu |
| created_by | INTEGER | FK ke users |
| notes | TEXT | Catatan |
| created_at | DATETIME | Waktu dibuat |

#### cards (Kartu)
| Field | Type | Description |
|-------|------|-------------|
| id | INTEGER | Primary key |
| card_id | VARCHAR(20) | ID kartu (SPNB-00001) |
| public_token | VARCHAR(20) | Token untuk URL publik |
| batch_id | INTEGER | FK ke batches |
| store_id | INTEGER | FK ke stores (nullable) |
| sales_status | ENUM | STOCK, SOLD |
| activation_status | ENUM | UNACTIVATED, ACTIVE |
| access_status | ENUM | ENABLED, DISABLED, REVOKED |
| qr_status | ENUM | GENERATED, PRINTED, VERIFIED |
| nfc_status | ENUM | URL_READY, WRITTEN, VERIFIED |
| activated_at | DATETIME | Waktu aktivasi |
| created_at | DATETIME | Waktu dibuat |
| updated_at | DATETIME | Waktu diupdate |

#### claim_codes (Kode Aktivasi)
| Field | Type | Description |
|-------|------|-------------|
| id | INTEGER | Primary key |
| card_id | INTEGER | FK ke cards |
| code | VARCHAR(10) | Kode aktivasi unik |
| is_used | BOOLEAN | Sudah digunakan |
| used_at | DATETIME | Waktu digunakan |
| created_at | DATETIME | Waktu dibuat |

#### stores (Toko Pelanggan)
| Field | Type | Description |
|-------|------|-------------|
| id | INTEGER | Primary key |
| name | VARCHAR(100) | Nama toko |
| owner_name | VARCHAR(100) | Nama pemilik |
| whatsapp | VARCHAR(20) | Nomor WhatsApp |
| address | TEXT | Alamat (opsional) |
| google_review_url | VARCHAR(500) | URL Google Review |
| created_at | DATETIME | Waktu dibuat |
| updated_at | DATETIME | Waktu diupdate |

#### management_tokens (Token Akses Pemilik)
| Field | Type | Description |
|-------|------|-------------|
| id | INTEGER | Primary key |
| card_id | INTEGER | FK ke cards |
| token_hash | VARCHAR(255) | Hash token |
| is_revoked | BOOLEAN | Status revoke |
| expires_at | DATETIME | Waktu kadaluarsa |
| created_at | DATETIME | Waktu dibuat |

#### audit_logs (Log Aktivitas)
| Field | Type | Description |
|-------|------|-------------|
| id | INTEGER | Primary key |
| action | VARCHAR(50) | Jenis aksi |
| entity_type | VARCHAR(50) | Tipe entitas (card, store, dll) |
| entity_id | INTEGER | ID entitas |
| user_id | INTEGER | FK ke users (nullable) |
| ip_address | VARCHAR(45) | IP address |
| user_agent | VARCHAR(255) | User agent |
| details | JSON | Detail tambahan |
| created_at | DATETIME | Waktu dibuat |

#### orders (Pesanan) - Opsional MVP
| Field | Type | Description |
|-------|------|-------------|
| id | INTEGER | Primary key |
| order_number | VARCHAR(20) | Nomor pesanan |
| customer_name | VARCHAR(100) | Nama pelanggan |
| customer_phone | VARCHAR(20) | Nomor telepon |
| total_cards | INTEGER | Jumlah kartu |
| status | ENUM | PENDING, COMPLETED, CANCELLED |
| notes | TEXT | Catatan |
| created_at | DATETIME | Waktu dibuat |

---

## 4. ALUR SISTEM

### 4.1 Alur Admin - Buat Kartu Massal

```
┌─────────────────────────────────────────────────────────────┐
│                    ADMIN BUAT KARTU                          │
├─────────────────────────────────────────────────────────────┤
│ 1. Admin login                                               │
│ 2. Masukkan kode otorisasi (untuk aksi sensitif)            │
│ 3. Pilih jumlah kartu (1, 10, 100, 1000)                    │
│ 4. Sistem generate untuk setiap kartu:                       │
│    - Card ID: SPNB-00001, SPNB-00002, dst                   │
│    - Public Token: K7M4Q9X2 (random 8 char)                 │
│    - Claim Code: AB3CD5EF (random 8 char, unik)             │
│    - QR Code: berisi URL card.spnbdigital.id/c/{token}      │
│    - Batch Number: BTH-20261015-001                          │
│ 5. Kartu tersimpan dengan status:                            │
│    - sales_status: STOCK                                     │
│    - activation_status: UNACTIVATED                          │
│    - qr_status: GENERATED                                    │
│    - nfc_status: URL_READY                                   │
└─────────────────────────────────────────────────────────────┘
```

### 4.2 Alur Admin - Penjualan Kartu

```
┌─────────────────────────────────────────────────────────────┐
│                    PENJUALAN KARTU                           │
├─────────────────────────────────────────────────────────────┤
│ 1. Admin pilih kartu dari stok                              │
│ 2. Tandai sebagai SOLD                                       │
│ 3. (Opsional) Hubungkan dengan pesanan                      │
│ 4. Serahkan kartu fisik + kode aktivasi ke pelanggan        │
│    - Kode aktivasi bisa dicetak terpisah atau di kartu      │
└─────────────────────────────────────────────────────────────┘
```

### 4.3 Alur Pelanggan - Aktivasi Kartu

```
┌─────────────────────────────────────────────────────────────┐
│                AKTIVASI OLEH PELANGGAN                       │
├─────────────────────────────────────────────────────────────┤
│ 1. Pelanggan scan QR / tap NFC                              │
│ 2. Browser buka: card.spnbdigital.id/c/{token}              │
│ 3. Server cek status kartu:                                  │
│    ├─ UNACTIVATED → Tampilkan form aktivasi                 │
│    ├─ ACTIVE → Redirect ke Google Review                    │
│    ├─ DISABLED → Tampilkan halaman nonaktif                 │
│    └─ Token invalid → Tampilkan halaman error               │
│                                                              │
│ 4. Jika UNACTIVATED, pelanggan isi form:                    │
│    - Kode Aktivasi (dari kartu/penjual)                     │
│    - Nama Toko                                               │
│    - Nama Pemilik                                            │
│    - WhatsApp                                                │
│    - URL Google Review                                       │
│                                                              │
│ 5. Server validasi:                                          │
│    - Token kartu valid                                       │
│    - Kode aktivasi cocok dengan kartu                       │
│    - Kode belum pernah digunakan                            │
│    - URL Google Review valid                                 │
│                                                              │
│ 6. Jika valid:                                               │
│    - Simpan data toko                                        │
│    - Update status kartu: ACTIVE                             │
│    - Tandai kode aktivasi: USED                              │
│    - Generate management token untuk pemilik                 │
│    - Tampilkan halaman sukses + link portal pemilik         │
└─────────────────────────────────────────────────────────────┘
```

### 4.4 Alur Pengunjung - Scan & Review

```
┌─────────────────────────────────────────────────────────────┐
│                  PENGUNJUNG SCAN QR/NFC                      │
├─────────────────────────────────────────────────────────────┤
│ 1. Pengunjung scan QR / tap NFC di toko                     │
│ 2. Browser buka: card.spnbdigital.id/c/{token}              │
│ 3. Server cek status → ACTIVE                               │
│ 4. Server ambil google_review_url dari store terkait        │
│ 5. Redirect 302 ke google_review_url                        │
│ 6. Pengunjung langsung masuk halaman Google Review          │
└─────────────────────────────────────────────────────────────┘
```

### 4.5 Alur Pemilik - Kelola Toko

```
┌─────────────────────────────────────────────────────────────┐
│                  PORTAL PEMILIK TOKO                         │
├─────────────────────────────────────────────────────────────┤
│ 1. Pemilik buka link portal dengan management token         │
│ 2. Server validasi token                                     │
│ 3. Pemilik dapat:                                            │
│    - Lihat info kartu dan toko                              │
│    - Ubah nama toko                                          │
│    - Ubah URL Google Review (langsung berlaku!)             │
│    - Ubah nomor WhatsApp                                     │
│    - Ubah alamat                                             │
│ 4. Perubahan URL langsung efektif tanpa cetak ulang QR     │
└─────────────────────────────────────────────────────────────┘
```

---

## 5. API ENDPOINTS

### 5.1 Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/login | Admin login |
| POST | /api/auth/logout | Admin logout |
| GET | /api/auth/me | Get current user |
| POST | /api/auth/verify-code | Verify authorization code |

### 5.2 Cards
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/cards | List semua kartu |
| GET | /api/cards/:id | Detail kartu |
| POST | /api/cards/generate | Generate kartu massal |
| PUT | /api/cards/:id/status | Update status kartu |
| PUT | /api/cards/:id/sell | Tandai terjual |
| PUT | /api/cards/:id/disable | Nonaktifkan kartu |
| PUT | /api/cards/:id/enable | Aktifkan kembali |

### 5.3 Batches
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/batches | List batch |
| GET | /api/batches/:id | Detail batch |
| GET | /api/batches/:id/cards | Kartu dalam batch |
| GET | /api/batches/:id/export | Export CSV |

### 5.4 QR Codes
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/qr/:cardId | Get QR code |
| GET | /api/qr/:cardId/download | Download QR PNG |
| GET | /api/batches/:id/qr/download | Download batch ZIP |
| GET | /api/batches/:id/qr/print-sheet | Print sheet PDF |

### 5.5 NFC
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/nfc/:cardId | Get NFC URL |
| GET | /api/batches/:id/nfc/export | Export NFC URLs CSV |

### 5.6 Public (No Auth)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /c/:token | Redirect handler |
| GET | /api/public/card/:token | Check card status |
| POST | /api/public/activate | Aktivasi kartu |

### 5.7 Owner Portal
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/owner/verify/:token | Verify owner token |
| GET | /api/owner/:token/store | Get store info |
| PUT | /api/owner/:token/store | Update store info |

### 5.8 Dashboard & Reports
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/dashboard/stats | Dashboard statistics |
| GET | /api/stores | List toko |
| GET | /api/audit-logs | Audit logs |

### 5.9 Orders (MVP Optional)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/orders | List pesanan |
| POST | /api/orders | Buat pesanan |
| PUT | /api/orders/:id | Update pesanan |

---

## 6. HALAMAN FRONTEND

### 6.1 Admin Pages
| Halaman | File | Deskripsi |
|---------|------|-----------|
| Login | login.html | Halaman login admin |
| Dashboard | dashboard.html | Statistik dan ringkasan |
| Daftar Kartu | kartu.html | List kartu + filter |
| Buat Kartu | kartu-buat.html | Form buat kartu massal |
| Daftar Batch | batch.html | List batch produksi |
| Detail Batch | batch-detail.html | Detail & export batch |
| Daftar Toko | toko.html | List toko pelanggan |
| Generator QR | generator-qr.html | Generate & download QR |
| Riwayat | riwayat.html | Audit logs |
| Pengaturan | pengaturan.html | Settings |

### 6.2 Public Pages
| Halaman | File | Deskripsi |
|---------|------|-----------|
| Redirect | redirect.html | Handler redirect |
| Aktivasi | aktivasi-publik.html | Form aktivasi pelanggan |
| Sukses Aktivasi | aktivasi-sukses.html | Konfirmasi aktivasi |
| Kartu Nonaktif | kartu-disabled.html | Status nonaktif |
| Kartu Tidak Ditemukan | kartu-notfound.html | Token invalid |

### 6.3 Owner Portal
| Halaman | File | Deskripsi |
|---------|------|-----------|
| Portal Pemilik | owner-portal.html | Manage store info |

---

## 7. KEAMANAN

### 7.1 Authentication & Authorization
- Session-based authentication untuk admin
- JWT atau secure token untuk owner portal
- Kode otorisasi untuk aksi sensitif (buat kartu massal)
- Rate limiting pada semua endpoint

### 7.2 Token & Codes
| Jenis | Format | Kegunaan |
|-------|--------|----------|
| Public Token | 8 char alphanumeric | URL kartu |
| Claim Code | 8 char alphanumeric | Aktivasi kartu |
| Management Token | 32 char random | Akses owner portal |
| Authorization Code | Configured in .env | Aksi admin sensitif |

### 7.3 Validasi
- Server-side validation untuk semua input
- CSRF protection pada form
- URL Google Review whitelist domain
- Sanitasi data sebelum simpan

### 7.4 Audit
- Log semua aksi sensitif
- Catat IP address dan user agent
- Timestamp semua perubahan

---

## 8. KONFIGURASI

### 8.1 Environment Variables
```env
# App
NODE_ENV=development
PORT=3000
APP_URL=http://localhost:3000
PUBLIC_URL=https://card.spnbdigital.id

# Database
DB_DIALECT=sqlite
DB_STORAGE=./database/spnb_dev.sqlite
# DB_DIALECT=mysql
# DB_HOST=localhost
# DB_NAME=spnb_cards
# DB_USER=root
# DB_PASS=password

# Security
SESSION_SECRET=your-secret-key
ADMIN_AUTH_CODE=your-authorization-code
JWT_SECRET=your-jwt-secret

# Rate Limiting
RATE_LIMIT_WINDOW=15
RATE_LIMIT_MAX=100
```

---

## 9. KRITERIA PENERIMAAN

### 9.1 MVP Features (Must Have)
- [x] Admin login/logout
- [ ] Kode otorisasi admin
- [ ] Buat kartu massal dengan batch
- [ ] Generate QR Code otomatis
- [ ] Export URL NFC
- [ ] Halaman redirect berdasarkan status
- [ ] Form aktivasi pelanggan
- [ ] Validasi kode aktivasi
- [ ] Portal pemilik toko
- [ ] Dashboard statistik
- [ ] Audit log

### 9.2 Nice to Have
- [ ] Export print sheet
- [ ] Manajemen pesanan
- [ ] Bulk actions
- [ ] Dark mode
- [ ] PWA support

---

## 10. TIMELINE

| Tahap | Durasi | Status |
|-------|--------|--------|
| Setup Fondasi | 1 hari | IN_PROGRESS |
| Auth & Admin | 1 hari | NOT_STARTED |
| Kartu & Batch | 2 hari | NOT_STARTED |
| QR & NFC | 1 hari | NOT_STARTED |
| Public Pages | 1 hari | NOT_STARTED |
| Aktivasi | 2 hari | NOT_STARTED |
| Owner Portal | 1 hari | NOT_STARTED |
| Dashboard | 1 hari | NOT_STARTED |
| Testing | 2 hari | NOT_STARTED |
| Dokumentasi | 1 hari | NOT_STARTED |

**Total Estimasi: 12-14 hari kerja**

---

*Dokumen ini dibuat: 2026-10-15*
*Terakhir diperbarui: 2026-10-15*
