# DECISIONS.md — Catatan Keputusan
# SPNBDigital Google Review Card Management System

---

## FORMAT KEPUTUSAN

Setiap keputusan dicatat dengan format:
- **ID**: Nomor unik keputusan
- **Tanggal**: Kapan keputusan dibuat
- **Konteks**: Latar belakang masalah
- **Keputusan**: Apa yang diputuskan
- **Alasan**: Mengapa keputusan ini diambil
- **Konsekuensi**: Dampak dari keputusan
- **Status**: ACTIVE, SUPERSEDED, DEPRECATED

---

## DAFTAR KEPUTUSAN

### DEC-001: Menggunakan Tailwind CSS via CDN

| Aspek | Detail |
|-------|--------|
| **ID** | DEC-001 |
| **Tanggal** | 2026-10-14 |
| **Konteks** | Perlu memilih pendekatan styling untuk implementasi aplikasi |
| **Keputusan** | Menggunakan Tailwind CSS v3 via CDN, sama seperti showcase |
| **Alasan** | 1. Konsistensi dengan showcase asli. 2. Tidak perlu build tools. 3. Cepat untuk prototyping. 4. Class utility sudah familiar dari showcase |
| **Konsekuensi** | (+) Cepat setup. (+) Konsisten dengan referensi. (-) File size lebih besar dari build custom. (-) Butuh internet untuk load CDN |
| **Status** | ACTIVE |

---

### DEC-002: Menggunakan localStorage untuk Data

| Aspek | Detail |
|-------|--------|
| **ID** | DEC-002 |
| **Tanggal** | 2026-10-14 |
| **Konteks** | Aplikasi MVP tidak memiliki backend/database |
| **Keputusan** | Menggunakan localStorage browser untuk menyimpan semua data (kartu, toko, aktivitas, auth) |
| **Alasan** | 1. Tidak perlu backend. 2. Data persisten di browser. 3. Cukup untuk demo/MVP. 4. Mudah diimplementasi |
| **Konsekuensi** | (+) Simple & cepat. (+) Tidak perlu server. (-) Data hilang jika clear browser. (-) Tidak bisa multi-device. (-) Limit ~5MB |
| **Status** | ACTIVE |

---

### DEC-003: Vanilla JavaScript Tanpa Framework

| Aspek | Detail |
|-------|--------|
| **ID** | DEC-003 |
| **Tanggal** | 2026-10-14 |
| **Konteks** | Perlu memilih teknologi JavaScript |
| **Keputusan** | Menggunakan vanilla JavaScript ES6+ tanpa framework (React, Vue, dll) |
| **Alasan** | 1. Sesuai instruksi (HTML/CSS/JS vanilla). 2. Tidak perlu build tools. 3. Lebih mudah dipahami. 4. Cukup untuk scope aplikasi ini |
| **Konsekuensi** | (+) Simple setup. (+) Tidak ada dependency. (+) Load cepat. (-) Lebih banyak boilerplate. (-) Tidak ada state management bawaan |
| **Status** | ACTIVE |

---

### DEC-004: File Showcase Tidak Boleh Diubah

| Aspek | Detail |
|-------|--------|
| **ID** | DEC-004 |
| **Tanggal** | 2026-10-14 |
| **Konteks** | index.html adalah file showcase asli dari Google Stitch |
| **Keputusan** | File index.html TIDAK BOLEH diubah, dihapus, atau ditimpa. Digunakan sebagai referensi desain saja |
| **Alasan** | 1. Preservasi desain asli. 2. Referensi visual yang akurat. 3. Dapat dibandingkan dengan implementasi |
| **Konsekuensi** | (+) Desain asli terjaga. (+) Ada referensi. (-) Perlu file terpisah untuk aplikasi |
| **Status** | ACTIVE |

---

### DEC-005: Struktur Folder Terpisah untuk Aplikasi

| Aspek | Detail |
|-------|--------|
| **ID** | DEC-005 |
| **Tanggal** | 2026-10-14 |
| **Konteks** | Perlu memisahkan showcase dan implementasi aplikasi |
| **Keputusan** | Implementasi aplikasi ditempatkan di folder `app/`, aset di `assets/`, dokumentasi di `docs/` |
| **Alasan** | 1. Pemisahan yang jelas. 2. Mudah di-maintain. 3. Tidak mencampur dengan showcase |
| **Konsekuensi** | (+) Terorganisir. (+) Jelas mana referensi vs implementasi. (-) Path relatif lebih panjang |
| **Status** | ACTIVE |

---

### DEC-006: Simulasi Autentikasi dengan localStorage

| Aspek | Detail |
|-------|--------|
| **ID** | DEC-006 |
| **Tanggal** | 2026-10-14 |
| **Konteks** | Perlu sistem login tanpa backend |
| **Keputusan** | Autentikasi disimulasikan dengan localStorage. Kredensial hardcoded untuk demo: username `admin`, password `admin123` |
| **Alasan** | 1. Tidak ada backend. 2. Cukup untuk demo flow login. 3. Mudah diubah nanti |
| **Konsekuensi** | (+) Simple. (+) Flow login bisa diuji. (-) Tidak aman untuk production. (-) Kredensial hardcoded |
| **Status** | ACTIVE |

---

### DEC-007: Asumsi Countdown Redirect 5 Detik

| Aspek | Detail |
|-------|--------|
| **ID** | DEC-007 |
| **Tanggal** | 2026-10-14 |
| **Konteks** | Halaman redirect publik perlu countdown sebelum redirect ke Google Review |
| **Keputusan** | Countdown selama 5 detik sebelum auto-redirect |
| **Alasan** | 1. Memberikan waktu user melihat info. 2. Tidak terlalu lama. 3. Standar industri |
| **Konsekuensi** | (+) User bisa baca info toko. (+) Smooth transition. (-) Sedikit delay |
| **Status** | ACTIVE (PERLU DIKONFIRMASI) |

---

### DEC-008: Format ID Kartu "JC-XXXXXX"

| Aspek | Detail |
|-------|--------|
| **ID** | DEC-008 |
| **Tanggal** | 2026-10-14 |
| **Konteks** | Perlu format ID kartu yang konsisten |
| **Keputusan** | Menggunakan format "JC-" diikuti 6 digit angka (contoh: JC-000123) berdasarkan showcase |
| **Alasan** | 1. Konsisten dengan contoh di showcase. 2. Mudah dibaca. 3. Cukup untuk 1 juta kartu |
| **Konsekuensi** | (+) Konsisten. (+) Mudah generate. (-) Mungkin perlu format lain di production |
| **Status** | ACTIVE (PERLU DIKONFIRMASI) |

---

### DEC-009: SVG Inline untuk Ikon

| Aspek | Detail |
|-------|--------|
| **ID** | DEC-009 |
| **Tanggal** | 2026-10-14 |
| **Konteks** | Perlu ikon untuk UI |
| **Keputusan** | Menggunakan SVG inline seperti di showcase, tidak menggunakan icon library eksternal |
| **Alasan** | 1. Konsisten dengan showcase. 2. Tidak perlu dependency tambahan. 3. Mudah customize warna |
| **Konsekuensi** | (+) Konsisten. (+) Tidak ada external request. (-) HTML lebih panjang. (-) Perlu copy-paste SVG |
| **Status** | ACTIVE |

---

### DEC-010: Bahasa Indonesia untuk UI

| Aspek | Detail |
|-------|--------|
| **ID** | DEC-010 |
| **Tanggal** | 2026-10-14 |
| **Konteks** | Perlu memilih bahasa untuk UI |
| **Keputusan** | UI menggunakan Bahasa Indonesia, sesuai dengan showcase dan target pengguna |
| **Alasan** | 1. Target pengguna Indonesia. 2. Konsisten dengan showcase. 3. Domain spnbdigital.id |
| **Konsekuensi** | (+) Familiar untuk user Indonesia. (-) Tidak multi-bahasa |
| **Status** | ACTIVE |

---

## KEPUTUSAN PENDING

| ID | Topik | Status |
|----|-------|--------|
| DEC-P01 | Library untuk generate QR Code | RESOLVED - `qrcode` (sudah diimplementasi) |
| DEC-P02 | Library untuk download ZIP | RESOLVED - `archiver` (sudah diimplementasi) |
| DEC-P03 | Hosting/deployment | RESOLVED - VPS + Dokploy (lihat docs/DEPLOYMENT.md) |

---

## KEPUTUSAN DEPLOYMENT (2026-12-16)

### DEC-011: Deploy via Docker dengan base image Debian

| Aspek | Detail |
|-------|--------|
| **ID** | DEC-011 |
| **Tanggal** | 2026-12-16 |
| **Konteks** | Deploy ke VPS 2/8 dengan Dokploy. Modul `sqlite3` adalah native module yang membutuhkan toolchain kompilasi bila prebuild tidak tersedia. |
| **Keputusan** | Menggunakan `node:22-bookworm-slim` (Debian) sebagai base image, bukan Alpine. |
| **Alasan** | Prebuild `sqlite3` tersedia untuk glibc Debian. Alpine (musl) memaksa kompilasi native dan sering gagal. |
| **Konsekuensi** | (+) Build lebih andal. (+) Tidak butuh toolchain di runtime. (-) Image lebih besar dari Alpine. |
| **Status** | ACTIVE |

---

### DEC-012: Trust proxy dan session cookie Secure

| Aspek | Detail |
|-------|--------|
| **ID** | DEC-012 |
| **Tanggal** | 2026-12-16 |
| **Konteks** | Di production, session cookie memakai `secure: true`. Express di belakang Traefik tidak tahu request asli berasal dari HTTPS kecuali `trust proxy` diset. |
| **Keputusan** | Set `app.set('trust proxy', 1)` di `server/server.js` sebelum middleware lain. |
| **Alasan** | Tanpa ini, cookie `Secure` tidak dikirim ke browser karena Express menganggap request datang via HTTP. Gejalanya login sukses tapi tidak tersimpan. `express-rate-limit` juga melihat IP internal Traefik, bukan IP asli user. |
| **Konsekuensi** | (+) Cookie Secure berfungsi. (+) `req.ip` akurat. (-) Wajib memastikan aplikasi tidak diekspos langsung ke publik tanpa proxy. |
| **Status** | ACTIVE |

---

### DEC-013: Production menolak SESSION_SECRET default

| Aspek | Detail |
|-------|--------|
| **ID** | DEC-013 |
| **Tanggal** | 2026-12-16 |
| **Konteks** | Sekarang `SESSION_SECRET` punya fallback string yang mudah ditebak. Di production, ini memungkinkan pemalsuan session. |
| **Keputusan** | Di `NODE_ENV=production`, app melakukan `process.exit(1)` bila `SESSION_SECRET` kosong atau masih default. |
| **Alasan** | Fail-fast lebih aman daripada menjalankan situs publik dengan secret yang diketahui. Lebih baik down saat deploy daripada bocor. |
| **Konsekuensi** | (+) Tidak mungkin lupa mengganti secret. (-) Deploy gagal bila env belum diisi (diinginkan). |
| **Status** | ACTIVE |

---

### DEC-014: Bootstrap admin via env, bukan seed default

| Aspek | Detail |
|-------|--------|
| **ID** | DEC-014 |
| **Tanggal** | 2026-12-16 |
| **Konteks** | Seed development membuat `admin/admin123`. Situs publik dengan kredensial ini bisa diambil alih siapa pun dalam hitungan menit. |
| **Keputusan** | Menambah `db:admin` yang membaca `ADMIN_USERNAME` + `ADMIN_PASSWORD` dari environment variable. Entrypoint container menjalankan ini hanya bila `RUN_DB_ADMIN=true`. Password minimal 10 karakter. |
| **Alasan** | Tidak ada kredensial default di production. Admin pertama dibuat dari nilai yang hanya diketahui operator. |
| **Konsekuensi** | (+) Tidak ada backdoor. (+) Bisa reset password dengan set `ADMIN_FORCE_PASSWORD=true`. (-) Operator harus mengisi env saat deployment pertama. |
| **Status** | ACTIVE |

---

### DEC-015: Migrasi production terpisah dari sync development

| Aspek | Detail |
|-------|--------|
| **ID** | DEC-015 |
| **Tanggal** | 2026-12-16 |
| **Konteks** | `db:sync` memakai `alter: true` yang pada SQLite dapat rebuild tabel dan berisiko mengubah data. Aman untuk development, berbahaya di production. |
| **Keputusan** | Menambah `db:migrate` yang hanya menjalankan `syncDatabase({ alter: false, force: false })` (create-if-not-exists). Entrypoint container memanggil ini hanya bila `RUN_DB_MIGRATE=true`. |
| **Alasan** | Schema change yang aman untuk production tidak boleh mengubah kolom yang sudah ada. Untuk rename/drop, harus pakai migrasi SQL eksplisit. |
| **Konsekuensi** | (+) Data aman saat deploy. (-) Perubahan skema bersifat destruktif tetap butuh migrasi manual. |
| **Status** | ACTIVE |

---

### DEC-016: SQLite file di dalam volume

| Aspek | Detail |
|-------|--------|
| **ID** | DEC-016 |
| **Tanggal** | 2026-12-16 |
| **Konteks** | Container bersifat ephemeral. Tanpa volume, setiap deploy menghapus database dan QR code. |
| **Keputusan** | Mount `/app/database` dan `/app/public/qrcodes` sebagai named volume di Dokploy. |
| **Alasan** | Named volume bertahan lintas container dan deployment. |
| **Konsekuensi** | (+) Data aman. (-) Wajib backup volume secara berkala ke luar VPS. |
| **Status** | ACTIVE |

---

*Dokumen ini dibuat: 2026-10-14*
*Terakhir diperbarui: 2026-12-16*
