# AGENTS.md — Aturan Kerja Agent untuk SPNBDigital.id

## IDENTITAS PROYEK

- **Nama**: SPNBDigital Google Review Card Management System
- **Domain**: spnbdigital.id
- **Direktori**: `C:\spnb\Google Ratting`
- **Bahasa**: Indonesia (UI), English (kode)

---

## ATURAN UMUM

### 1. File yang Dilindungi

| File | Status | Keterangan |
|------|--------|------------|
| `index.html` | **JANGAN DIUBAH** | Showcase asli dari Google Stitch. Gunakan sebagai referensi desain saja. |

### 2. Standar Kode

#### HTML
- Gunakan HTML5 semantic (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`)
- Atribut `lang="id"` pada `<html>`
- Meta viewport untuk responsivitas
- Atribut `alt` pada semua gambar
- Atribut `aria-label` untuk aksesibilitas

#### CSS
- Gunakan Tailwind CSS v3 via CDN (konsisten dengan showcase)
- Custom CSS hanya jika Tailwind tidak mencukupi
- Ikuti palet warna dari showcase:
  - Brand Blue: `#0878F9`, `#0062D6`, `#004FB8`
  - Navy Sidebar: `#0B2038`
  - Background Canvas: `#EBF1F9`, `#EDF3FB`
  - Text Primary: `#102D55`
- Font: Plus Jakarta Sans, Inter

#### JavaScript
- Vanilla JavaScript (tanpa framework)
- ES6+ syntax
- Komentar dalam Bahasa Indonesia untuk logika bisnis
- Gunakan `const` dan `let`, hindari `var`
- Event listener dengan `addEventListener`

### 3. Struktur File

```
C:\spnb\Google Ratting\
├── index.html              # SHOWCASE ASLI - JANGAN UBAH
├── AGENTS.md               # Aturan agent
├── docs/                   # Dokumentasi
│   ├── PRD.md
│   ├── UI_SPEC.md
│   ├── TASKS.md
│   ├── PROGRESS.md
│   ├── DECISIONS.md
│   ├── TESTING.md
│   └── ARCHITECTURE.md
├── app/                    # Implementasi aplikasi
│   ├── login.html
│   ├── dashboard.html
│   ├── kartu.html
│   ├── aktivasi.html
│   ├── toko.html
│   ├── riwayat.html
│   ├── generator-qr.html
│   ├── pengaturan.html
│   └── redirect.html       # Halaman publik
├── assets/
│   ├── css/
│   │   └── styles.css      # Custom styles
│   ├── js/
│   │   ├── app.js          # Main application logic
│   │   ├── auth.js         # Authentication (localStorage)
│   │   ├── data.js         # Data management
│   │   └── components.js   # Reusable components
│   └── images/
└── data/
    └── sample-data.json    # Data contoh untuk demo
```

### 4. Batasan Perubahan

- **DILARANG**: Mengubah, menghapus, atau menimpa `index.html`
- **DILARANG**: Mengarang backend, database, atau API yang tidak ada
- **DILARANG**: Menambah dependency/library tanpa kebutuhan jelas
- **DIIZINKAN**: Membuat file baru di folder `app/`, `assets/`, `docs/`
- **DIIZINKAN**: Menggunakan localStorage untuk simulasi data

### 5. Proses Pengujian

1. **Visual Testing**: Bandingkan hasil dengan showcase `index.html`
2. **Functional Testing**: Uji setiap interaksi (klik, form, navigasi)
3. **Responsive Testing**: Uji di viewport mobile, tablet, desktop
4. **Browser Testing**: Chrome, Firefox, Edge (minimal)

### 6. Keamanan

- Tidak menyimpan password asli (hanya simulasi)
- Validasi input di sisi client
- Sanitasi data sebelum ditampilkan
- Gunakan HTTPS untuk production

### 7. Dokumentasi

- Update `docs/PROGRESS.md` setelah setiap unit kerja
- Update `docs/TASKS.md` saat status task berubah
- Catat keputusan di `docs/DECISIONS.md`
- Catat hasil pengujian di `docs/TESTING.md`

---

## STATUS TASK

| Status | Arti |
|--------|------|
| `NOT_STARTED` | Belum dimulai |
| `IN_PROGRESS` | Sedang dikerjakan |
| `BLOCKED` | Terhalang, perlu konfirmasi |
| `REVIEW` | Selesai, perlu review |
| `DONE` | Selesai dan terverifikasi |

---

## KONTAK & ESKALASI

Jika ada kebutuhan yang tidak jelas, catat sebagai **PERLU DIKONFIRMASI** di `docs/PROGRESS.md` dan jangan mengarang jawabannya.

---

*Dokumen ini dibuat: 2026-10-14*
*Terakhir diperbarui: 2026-10-14*
