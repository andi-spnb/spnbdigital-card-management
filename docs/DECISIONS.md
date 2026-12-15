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
| DEC-P01 | Library untuk generate QR Code | PENDING - Perlu riset |
| DEC-P02 | Library untuk download ZIP | PENDING - Perlu riset |
| DEC-P03 | Hosting/deployment | PENDING - Belum dibahas |

---

*Dokumen ini dibuat: 2026-10-14*
*Terakhir diperbarui: 2026-10-14*
