# SPNBDigital Card Management System

Sistem manajemen kartu Google Review fisik (NFC + QR) untuk UMKM Indonesia.

Admin membuat batch kartu, pelanggan mengaktifkan via kode klaim, lalu setiap scan QR/NFC mengarah ke halaman review Google milik toko.

## Stack

| Layer | Teknologi |
|---|---|
| Backend | Node.js 22, Express 4, Sequelize 6 |
| Database | SQLite (default) atau MySQL 8 |
| Frontend | HTML5, Tailwind CSS (CDN), Vanilla JS |
| Auth | express-session + bcryptjs |
| Security | helmet, express-rate-limit, express-validator |

## Struktur

```
├── index.html              Showcase desain (referensi, tidak dipakai runtime)
├── server/                 Express + Sequelize
│   ├── app.js              Middleware & routing
│   ├── server.js           Entry point
│   ├── config/             Konfigurasi app & database
│   ├── models/             8 model (User, Card, Batch, Store, dst)
│   ├── controllers/        Request handlers
│   ├── routes/             API routes
│   ├── middleware/         Auth, validation, rate limit, error handler
│   ├── services/           Business logic (card, activation, QR, audit)
│   └── scripts/            sync, migrate, seed, reset, setup-admin
├── app/                    Halaman frontend
├── assets/                 CSS, JS, images
├── public/                 QR codes & exports
├── database/               SQLite file
└── docs/                   PRD, arsitektur, tasks, testing
```

## Menjalankan Lokal

```bash
npm install
copy .env.example .env      # lalu isi SESSION_SECRET
npm run db:seed             # buat admin/admin123 + data contoh
npm start                   # http://localhost:3000
```

Kredensial default hasil seed: `admin` / `admin123` / `SPNB2026` (auth code). **Hanya untuk development.**

## Menjalankan dengan Docker

```bash
docker build -t spnbdigital-card .
docker run -d --name spnbdigital \
  -p 3000:3000 \
  -v spnb_db:/app/database \
  -v spnb_qr:/app/public/qrcodes \
  -e NODE_ENV=production \
  -e SESSION_SECRET=$(openssl rand -hex 32) \
  -e ADMIN_AUTH_CODE=kode-anda \
  spnbdigital-card
```

Perhatian: modul native `sqlite3` membutuhkan image Debian (`node:22-bookworm-slim`). Image ini sudah dikonfigurasi begitu di `Dockerfile`.

## Deploy ke Dokploy

Panduan lengkap: [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

Ringkasan:

1. Push repo ini ke GitHub.
2. Di Dokploy: **Project → Application → Git Provider** → pilih repo + branch.
3. Build type: `Dockerfile` (default).
4. Tab **Environment**: isi variabel dari [docs/DEPLOYMENT.md §5](docs/DEPLOYMENT.md#5-variabel-environment).
5. Tab **Advanced → Volumes**: mount `/app/database` dan `/app/public/qrcodes`.
6. Tab **Domains**: tambah domain + HTTPS Let's Encrypt, container port `3000`.
7. Set environment `RUN_DB_MIGRATE=true` dan `RUN_DB_ADMIN=true` untuk deployment pertama, lalu nonaktifkan kembali setelah admin dibuat.

## Scripts

| Perintah | Fungsi |
|---|---|
| `npm start` | Jalankan server (default port 3000) |
| `npm run dev` | Jalankan dengan nodemon |
| `npm test` | Smoke test (tidak menulis database) |
| `npm run diagnose` | Diagnostic deployment (cek DB, config, HTTP) |
| `npm run db:sync` | Sinkronisasi model (development, alter table) |
| `npm run db:migrate` | Buat tabel yang belum ada (production safe) |
| `npm run db:seed` | Isi data contoh + admin default (development) |
| `npm run db:admin` | Buat/reset admin dari environment variable |
| `npm run db:reset` | Hapus semua tabel (destructive) |

## Keamanan

- Password di-hash dengan bcrypt (10 rounds).
- Session cookie `HttpOnly` + `Secure` di production + `SameSite=Lax`.
- `app.set('trust proxy', 1)` agar IP dan HTTPS asli dikenali di belakang Traefik.
- Rate limit pada login, aktivasi, dan QR generation.
- Helmet untuk security headers.
- Validasi URL Google Review (hanya domain Google yang diizinkan).
- Management token owner portal disimpan sebagai SHA-256 hash.
- Semua aksi sensitif tercatat di `audit_logs`.
- Production menolak start bila `SESSION_SECRET` masih default.

## Dokumentasi

- [docs/PRD.md](docs/PRD.md) - Kebutuhan produk
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) - Arsitektur sistem
- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) - Deploy ke VPS/Dokploy
- [docs/TASKS.md](docs/TASKS.md) - Status implementasi
- [docs/TESTING.md](docs/TESTING.md) - Rencana pengujian
- [docs/DECISIONS.md](docs/DECISIONS.md) - Catatan keputusan teknis

## Deploy Ulang

Dokploy terhubung ke repo ini melalui Auto Deploy. Setiap push ke `master` otomatis memicu build.

Detail variabel environment, volume, domain, dan troubleshooting ada di [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Lisensi

ISC
