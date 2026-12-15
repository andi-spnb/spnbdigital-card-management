# TASKS.md — Daftar Tugas Implementasi
# SPNBDigital Google Review Card Management System

**Versi**: 2.0  
**Tanggal**: 2026-10-15

---

## STATUS LEGEND

| Status | Emoji | Deskripsi |
|--------|-------|-----------|
| NOT_STARTED | ⬜ | Belum dimulai |
| IN_PROGRESS | 🔵 | Sedang dikerjakan |
| BLOCKED | 🔴 | Terhalang |
| REVIEW | 🟡 | Perlu review |
| DONE | ✅ | Selesai |

---

## TAHAP 1: SETUP FONDASI

| ID | Task | Status | Priority | Assignee |
|----|------|--------|----------|----------|
| T1.1 | Setup Node.js project (package.json) | ✅ | HIGH | Agent |
| T1.2 | Setup Express.js + middleware dasar | ✅ | HIGH | Agent |
| T1.3 | Setup Sequelize + koneksi SQLite | ✅ | HIGH | Agent |
| T1.4 | Buat semua model database | ✅ | HIGH | Agent |
| T1.5 | Setup environment variables (.env) | ✅ | HIGH | Agent |
| T1.6 | Buat struktur folder backend | ✅ | HIGH | Agent |
| T1.7 | Setup error handler global | ✅ | MEDIUM | Agent |
| T1.8 | Setup request logging (morgan) | ✅ | MEDIUM | Agent |

**Kriteria Selesai Tahap 1:**
- [x] Server berjalan di port 3000
- [x] Database SQLite terkoneksi
- [x] Semua model ter-sync
- [x] Basic health check endpoint berfungsi

---

## TAHAP 2: AUTENTIKASI ADMIN

| ID | Task | Status | Priority | Assignee |
|----|------|--------|----------|----------|
| T2.1 | Buat auth routes (login/logout) | ✅ | HIGH | Agent |
| T2.2 | Buat auth controller | ✅ | HIGH | Agent |
| T2.3 | Setup express-session | ✅ | HIGH | Agent |
| T2.4 | Buat auth middleware | ✅ | HIGH | Agent |
| T2.5 | Buat sistem kode otorisasi admin | ✅ | HIGH | Agent |
| T2.6 | Setup rate limiting untuk login | ✅ | HIGH | Agent |
| T2.7 | Buat seed data admin default | ✅ | MEDIUM | Agent |
| T2.8 | Update frontend login.html untuk API | ✅ | MEDIUM | Agent |

**Kriteria Selesai Tahap 2:**
- [x] Admin bisa login dengan username/password
- [x] Session tersimpan dengan aman
- [x] Rate limiting aktif (max 5 attempts/15 min)
- [x] Kode otorisasi terverifikasi di server

---

## TAHAP 3: PEMBUATAN KARTU MASSAL

| ID | Task | Status | Priority | Assignee |
|----|------|--------|----------|----------|
| T3.1 | Buat card service (generate logic) | ✅ | HIGH | Agent |
| T3.2 | Buat token generator utility | ✅ | HIGH | Agent |
| T3.3 | Buat batch controller | ✅ | HIGH | Agent |
| T3.4 | Buat card controller | ✅ | HIGH | Agent |
| T3.5 | API: POST /api/cards/generate | ✅ | HIGH | Agent |
| T3.6 | API: GET /api/cards (list + filter) | ✅ | HIGH | Agent |
| T3.7 | API: GET /api/batches | ✅ | HIGH | Agent |
| T3.8 | Implementasi database transaction | ✅ | HIGH | Agent |
| T3.9 | Buat halaman kartu-buat.html | ✅ | MEDIUM | Agent |
| T3.10 | Buat halaman batch.html | ✅ | MEDIUM | Agent |
| T3.11 | Update kartu.html untuk API baru | ✅ | MEDIUM | Agent |

**Kriteria Selesai Tahap 3:**
- [x] Generate 1 kartu berhasil dengan semua field
- [x] Generate 100 kartu dalam 1 batch berhasil
- [x] Semua card_id unik
- [x] Semua public_token unik
- [x] Semua claim_code unik
- [x] Batch number tergenerate dengan format benar

---

## TAHAP 4: GENERATOR QR CODE & NFC

| ID | Task | Status | Priority | Assignee |
|----|------|--------|----------|----------|
| T4.1 | Setup qrcode library | ✅ | HIGH | Agent |
| T4.2 | Buat QR service | ✅ | HIGH | Agent |
| T4.3 | API: GET /api/qr/:cardId | ✅ | HIGH | Agent |
| T4.4 | API: GET /api/qr/:cardId/download | ✅ | HIGH | Agent |
| T4.5 | API: GET /api/batches/:id/qr/download | ✅ | MEDIUM | Agent |
| T4.6 | Buat ZIP archive untuk batch download | ✅ | MEDIUM | Agent |
| T4.7 | API: GET /api/batches/:id/nfc/export | ✅ | MEDIUM | Agent |
| T4.8 | Export NFC URLs ke CSV | ✅ | MEDIUM | Agent |
| T4.9 | Update generator-qr.html | ✅ | MEDIUM | Agent |

**Kriteria Selesai Tahap 4:**
- [x] QR Code berisi URL yang benar
- [x] QR Code dapat di-download PNG
- [x] Batch QR dapat di-download sebagai ZIP
- [x] NFC URL sama dengan QR URL
- [x] Export CSV berfungsi

---

## TAHAP 5: HALAMAN PUBLIK & REDIRECT

| ID | Task | Status | Priority | Assignee |
|----|------|--------|----------|----------|
| T5.1 | Buat public controller | ✅ | HIGH | Agent |
| T5.2 | API: GET /c/:token (redirect handler) | ✅ | HIGH | Agent |
| T5.3 | API: GET /api/public/card/:token | ✅ | HIGH | Agent |
| T5.4 | Logic redirect berdasarkan status | ✅ | HIGH | Agent |
| T5.5 | Update redirect.html | ✅ | MEDIUM | Agent |
| T5.6 | Buat halaman kartu-disabled.html | ✅ | MEDIUM | Agent |
| T5.7 | Buat halaman kartu-notfound.html | ✅ | MEDIUM | Agent |

**Kriteria Selesai Tahap 5:**
- [x] Token ACTIVE → Redirect ke Google Review
- [x] Token UNACTIVATED → Tampilkan form aktivasi
- [x] Token DISABLED → Tampilkan halaman nonaktif
- [x] Token invalid → Tampilkan halaman not found

---

## TAHAP 6: AKTIVASI KARTU OLEH PELANGGAN

| ID | Task | Status | Priority | Assignee |
|----|------|--------|----------|----------|
| T6.1 | Buat activation service | ✅ | HIGH | Agent |
| T6.2 | API: POST /api/public/activate | ✅ | HIGH | Agent |
| T6.3 | Validasi claim code | ✅ | HIGH | Agent |
| T6.4 | Validasi Google Review URL | ✅ | HIGH | Agent |
| T6.5 | Buat URL validator utility | ✅ | HIGH | Agent |
| T6.6 | Implementasi atomic transaction | ✅ | HIGH | Agent |
| T6.7 | Generate management token | ✅ | HIGH | Agent |
| T6.8 | Buat aktivasi-publik.html | ✅ | MEDIUM | Agent |
| T6.9 | Buat aktivasi-sukses.html | ✅ | MEDIUM | Agent |
| T6.10 | Rate limiting untuk aktivasi | ✅ | MEDIUM | Agent |

**Kriteria Selesai Tahap 6:**
- [x] Aktivasi dengan kode valid berhasil
- [x] Aktivasi dengan kode salah ditolak
- [x] Aktivasi dengan kode sudah dipakai ditolak
- [x] URL Google Review tidak valid ditolak
- [x] Data toko tersimpan
- [x] Management token tergenerate
- [x] Concurrent activation tidak duplicate

---

## TAHAP 7: PORTAL PEMILIK TOKO

| ID | Task | Status | Priority | Assignee |
|----|------|--------|----------|----------|
| T7.1 | Buat owner controller | ✅ | HIGH | Agent |
| T7.2 | API: GET /api/owner/verify/:token | ✅ | HIGH | Agent |
| T7.3 | API: GET /api/owner/:token/store | ✅ | HIGH | Agent |
| T7.4 | API: PUT /api/owner/:token/store | ✅ | HIGH | Agent |
| T7.5 | Validasi management token | ✅ | HIGH | Agent |
| T7.6 | Buat owner-portal.html | ✅ | MEDIUM | Agent |
| T7.7 | Update URL langsung efektif | ✅ | MEDIUM | Agent |

**Kriteria Selesai Tahap 7:**
- [x] Pemilik bisa akses portal dengan token
- [x] Pemilik bisa lihat info toko
- [x] Pemilik bisa update nama toko
- [x] Pemilik bisa update URL Google Review
- [x] Perubahan URL langsung berlaku

---

## TAHAP 8: DASHBOARD & MANAJEMEN ADMIN

| ID | Task | Status | Priority | Assignee |
|----|------|--------|----------|----------|
| T8.1 | Buat dashboard controller | ✅ | HIGH | Agent |
| T8.2 | API: GET /api/dashboard/stats | ✅ | HIGH | Agent |
| T8.3 | API: GET /api/stores | ✅ | MEDIUM | Agent |
| T8.4 | API: PUT /api/cards/:id/disable | ✅ | MEDIUM | Agent |
| T8.5 | API: PUT /api/cards/:id/enable | ✅ | MEDIUM | Agent |
| T8.6 | Update dashboard.html untuk API | ✅ | MEDIUM | Agent |
| T8.7 | Update toko.html untuk API | ✅ | MEDIUM | Agent |

**Kriteria Selesai Tahap 8:**
- [x] Dashboard menampilkan statistik real
- [x] List toko dari database
- [x] Admin bisa disable kartu
- [x] Admin bisa enable kembali kartu

---

## TAHAP 9: PENJUALAN & PESANAN

| ID | Task | Status | Priority | Assignee |
|----|------|--------|----------|----------|
| T9.1 | Buat order controller | ✅ | MEDIUM | Agent |
| T9.2 | API: POST /api/orders | ✅ | MEDIUM | Agent |
| T9.3 | API: GET /api/orders | ✅ | MEDIUM | Agent |
| T9.4 | API: PUT /api/cards/:id/sell | ✅ | MEDIUM | Agent |
| T9.5 | Hubungkan kartu dengan pesanan | ✅ | MEDIUM | Agent |
| T9.6 | Buat halaman pesanan.html | ✅ | LOW | Agent |

**Kriteria Selesai Tahap 9:**
- [x] Kartu bisa ditandai SOLD
- [x] Pesanan bisa dibuat
- [x] Kartu bisa dihubungkan dengan pesanan

---

## TAHAP 10: AUDIT LOG & SECURITY

| ID | Task | Status | Priority | Assignee |
|----|------|--------|----------|----------|
| T10.1 | Buat audit service | ✅ | HIGH | Agent |
| T10.2 | Log semua aksi sensitif | ✅ | HIGH | Agent |
| T10.3 | API: GET /api/audit-logs | ✅ | MEDIUM | Agent |
| T10.4 | Update riwayat.html untuk audit | ✅ | MEDIUM | Agent |
| T10.5 | Security review & hardening | ✅ | HIGH | Agent |
| T10.6 | CSRF protection | ⬜ | MEDIUM | Agent |

**Kriteria Selesai Tahap 10:**
- [x] Semua aksi penting ter-log
- [x] Admin bisa lihat audit logs
- [ ] CSRF protection aktif
- [x] No sensitive data in logs

---

## TAHAP 11: TESTING

| ID | Task | Status | Priority | Assignee |
|----|------|--------|----------|----------|
| T11.1 | Test generate 1 kartu | ⬜ | HIGH | Agent |
| T11.2 | Test generate batch 100 kartu | ⬜ | HIGH | Agent |
| T11.3 | Test uniqueness semua token | ⬜ | HIGH | Agent |
| T11.4 | Test aktivasi valid | ⬜ | HIGH | Agent |
| T11.5 | Test aktivasi invalid code | ⬜ | HIGH | Agent |
| T11.6 | Test aktivasi used code | ⬜ | HIGH | Agent |
| T11.7 | Test concurrent activation | ⬜ | HIGH | Agent |
| T11.8 | Test redirect active card | ⬜ | HIGH | Agent |
| T11.9 | Test redirect inactive card | ⬜ | HIGH | Agent |
| T11.10 | Test owner portal update | ⬜ | MEDIUM | Agent |
| T11.11 | Test URL change effective | ⬜ | MEDIUM | Agent |
| T11.12 | Test rate limiting | ⬜ | MEDIUM | Agent |
| T11.13 | Test QR scan (manual) | ⬜ | LOW | Manual |
| T11.14 | Test NFC tap (manual) | ⬜ | LOW | Manual |

**Kriteria Selesai Tahap 11:**
- [ ] Semua test cases pass
- [ ] No critical bugs
- [ ] Manual QR test documented

---

## TAHAP 12: DOKUMENTASI & FINALISASI

| ID | Task | Status | Priority | Assignee |
|----|------|--------|----------|----------|
| T12.1 | Update PRD.md | ✅ | HIGH | Agent |
| T12.2 | Update ARCHITECTURE.md | ✅ | HIGH | Agent |
| T12.3 | Update TASKS.md | ✅ | HIGH | Agent |
| T12.4 | Update PROGRESS.md | ✅ | MEDIUM | Agent |
| T12.5 | Update TESTING.md | ⬜ | MEDIUM | Agent |
| T12.6 | Buat README.md untuk deployment | ✅ | MEDIUM | Agent |
| T12.7 | Dokumentasi API endpoints | ⬜ | MEDIUM | Agent |
| T12.8 | Migration guide SQLite → MySQL | ⬜ | LOW | Agent |

**Kriteria Selesai Tahap 12:**
- [x] README deployment lengkap
- [ ] API documentation lengkap

---

## TAHAP 13: DEPLOYMENT PRODUCTION

| ID | Task | Status | Priority | Assignee |
|----|------|--------|----------|----------|
| T13.1 | Buat Dockerfile multi-stage (Debian) | ✅ | HIGH | Agent |
| T13.2 | Buat .dockerignore | ✅ | HIGH | Agent |
| T13.3 | Buat entrypoint dengan flag opsional | ✅ | HIGH | Agent |
| T13.4 | Set trust proxy di server.js | ✅ | HIGH | Agent |
| T13.5 | Guard SESSION_SECRET di production | ✅ | HIGH | Agent |
| T13.6 | Script db:migrate (create-if-not-exists) | ✅ | HIGH | Agent |
| T13.7 | Script db:admin (bootstrap dari env) | ✅ | HIGH | Agent |
| T13.8 | Tambah RUN_DB_* env vars di .env.example | ✅ | MEDIUM | Agent |
| T13.9 | Smoke test otomatis | ✅ | HIGH | Agent |
| T13.10 | Uji cookie Secure via X-Forwarded-Proto | ✅ | HIGH | Agent |
| T13.11 | Uji db:admin create/reset/invalid password | ✅ | HIGH | Agent |
| T13.12 | Tulis docs/DEPLOYMENT.md | ✅ | HIGH | Agent |
| T13.13 | Update docs/DECISIONS.md (DEC-011 s/d DEC-016) | ✅ | MEDIUM | Agent |
| T13.14 | Push ke GitHub | ✅ | HIGH | Agent |
| T13.15 | Deploy ke Dokploy (menunggu VPS siap) | ⬜ | HIGH | User |

**Kriteria Selesai Tahap 13:**
- [x] Aplikasi bisa berjalan di container production
- [x] Trust proxy & session cookie bekerja di belakang reverse proxy
- [x] Secret default ditolak saat production
- [x] Migrasi database production-safe
- [x] Admin bootstrap tanpa kredensial default
- [ ] Live di domain publik

---

## RINGKASAN PROGRESS

| Tahap | Total Tasks | Done | Progress |
|-------|-------------|------|----------|
| 1. Setup Fondasi | 8 | 8 | 100% |
| 2. Auth Admin | 8 | 8 | 100% |
| 3. Kartu Massal | 11 | 11 | 100% |
| 4. QR & NFC | 9 | 9 | 100% |
| 5. Public Pages | 7 | 7 | 100% |
| 6. Aktivasi | 10 | 10 | 100% |
| 7. Owner Portal | 7 | 7 | 100% |
| 8. Dashboard | 7 | 7 | 100% |
| 9. Penjualan | 6 | 6 | 100% |
| 10. Audit & Security | 6 | 5 | 83% |
| 11. Testing | 14 | 0 | 0% |
| 12. Dokumentasi | 8 | 5 | 63% |
| 13. Deployment | 15 | 14 | 93% |
| **TOTAL** | **116** | **96** | **83%** |

---

*Dokumen ini dibuat: 2026-10-15*
*Terakhir diperbarui: 2026-12-16*
