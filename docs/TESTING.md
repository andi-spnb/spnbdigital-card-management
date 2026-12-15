# TESTING.md — Rencana & Hasil Pengujian
# SPNBDigital Google Review Card Management System

---

## 1. STRATEGI PENGUJIAN

### 1.1 Jenis Pengujian

| Jenis | Deskripsi | Tools |
|-------|-----------|-------|
| **Visual Testing** | Membandingkan tampilan dengan showcase | Manual, screenshot |
| **Functional Testing** | Menguji fungsi dan interaksi | Manual |
| **Responsive Testing** | Menguji di berbagai ukuran layar | Browser DevTools |
| **Cross-browser Testing** | Menguji di berbagai browser | Chrome, Firefox, Edge |
| **Accessibility Testing** | Menguji aksesibilitas dasar | Manual, Lighthouse |

### 1.2 Environment Pengujian

| Environment | Spesifikasi |
|-------------|-------------|
| **OS** | Windows |
| **Browser Utama** | Chrome (latest) |
| **Browser Sekunder** | Firefox, Edge |
| **Viewport Mobile** | 375px (iPhone SE) |
| **Viewport Tablet** | 768px (iPad) |
| **Viewport Desktop** | 1280px+ |

---

## 2. TEST CASES

### 2.1 Halaman Login (TC-LOGIN)

| ID | Test Case | Expected Result | Status | Hasil |
|----|-----------|-----------------|--------|-------|
| TC-LOGIN-01 | Tampilan sesuai showcase | Layout, warna, font sesuai | NOT_TESTED | - |
| TC-LOGIN-02 | Form validation - kosong | Muncul pesan error | NOT_TESTED | - |
| TC-LOGIN-03 | Form validation - salah | Muncul pesan "Username atau password salah" | NOT_TESTED | - |
| TC-LOGIN-04 | Login sukses | Redirect ke dashboard | NOT_TESTED | - |
| TC-LOGIN-05 | Remember me checked | Session tersimpan | NOT_TESTED | - |
| TC-LOGIN-06 | Toggle password visibility | Password visible/hidden | NOT_TESTED | - |
| TC-LOGIN-07 | Responsive mobile | Layout menyesuaikan | NOT_TESTED | - |

### 2.2 Dashboard (TC-DASH)

| ID | Test Case | Expected Result | Status | Hasil |
|----|-----------|-----------------|--------|-------|
| TC-DASH-01 | Tampilan sesuai showcase | Layout, warna, font sesuai | NOT_TESTED | - |
| TC-DASH-02 | Stat cards menampilkan data | Angka sesuai data di localStorage | NOT_TESTED | - |
| TC-DASH-03 | Donut chart akurat | Persentase sesuai data | NOT_TESTED | - |
| TC-DASH-04 | Tabel aktivitas terbaru | 5 aktivitas terbaru ditampilkan | NOT_TESTED | - |
| TC-DASH-05 | Sidebar navigation | Semua link berfungsi | NOT_TESTED | - |
| TC-DASH-06 | Active state sidebar | Menu aktif ter-highlight | NOT_TESTED | - |
| TC-DASH-07 | Logout | Redirect ke login, session dihapus | NOT_TESTED | - |
| TC-DASH-08 | Responsive mobile | Sidebar collapse/hidden | NOT_TESTED | - |

### 2.3 Manajemen Kartu (TC-CARD)

| ID | Test Case | Expected Result | Status | Hasil |
|----|-----------|-----------------|--------|-------|
| TC-CARD-01 | Tampilan sesuai showcase | Layout tabel sesuai | NOT_TESTED | - |
| TC-CARD-02 | Daftar kartu ditampilkan | Semua kartu dari localStorage | NOT_TESTED | - |
| TC-CARD-03 | Pagination berfungsi | Navigasi halaman | NOT_TESTED | - |
| TC-CARD-04 | Search by ID | Filter hasil | NOT_TESTED | - |
| TC-CARD-05 | Search by toko | Filter hasil | NOT_TESTED | - |
| TC-CARD-06 | Filter by status | Filter hasil | NOT_TESTED | - |
| TC-CARD-07 | View detail kartu | Modal/popup muncul | NOT_TESTED | - |
| TC-CARD-08 | Edit kartu | Data terupdate | NOT_TESTED | - |
| TC-CARD-09 | Nonaktifkan kartu | Status berubah, riwayat tercatat | NOT_TESTED | - |

### 2.4 Aktivasi Kartu (TC-ACT)

| ID | Test Case | Expected Result | Status | Hasil |
|----|-----------|-----------------|--------|-------|
| TC-ACT-01 | Tampilan sesuai showcase | Layout form sesuai | NOT_TESTED | - |
| TC-ACT-02 | Cari kartu by ID | Kartu ditemukan | NOT_TESTED | - |
| TC-ACT-03 | Kartu tidak ditemukan | Pesan error | NOT_TESTED | - |
| TC-ACT-04 | Kartu sudah aktif | Pesan "Kartu sudah aktif" | NOT_TESTED | - |
| TC-ACT-05 | Dropdown toko | Daftar toko muncul | NOT_TESTED | - |
| TC-ACT-06 | Input URL valid | Validasi lolos | NOT_TESTED | - |
| TC-ACT-07 | Input URL invalid | Pesan error | NOT_TESTED | - |
| TC-ACT-08 | Preview kartu | Mockup ditampilkan | NOT_TESTED | - |
| TC-ACT-09 | Submit aktivasi | Kartu aktif, riwayat tercatat | NOT_TESTED | - |

### 2.5 Manajemen Toko (TC-STORE)

| ID | Test Case | Expected Result | Status | Hasil |
|----|-----------|-----------------|--------|-------|
| TC-STORE-01 | Tampilan sesuai showcase | Layout tabel sesuai | NOT_TESTED | - |
| TC-STORE-02 | Daftar toko ditampilkan | Semua toko dari localStorage | NOT_TESTED | - |
| TC-STORE-03 | Tambah toko | Toko baru tersimpan | NOT_TESTED | - |
| TC-STORE-04 | Edit toko | Data terupdate | NOT_TESTED | - |
| TC-STORE-05 | Hapus toko | Toko terhapus | NOT_TESTED | - |
| TC-STORE-06 | Validasi URL | URL Google Review valid | NOT_TESTED | - |

### 2.6 Riwayat Aktivitas (TC-HIST)

| ID | Test Case | Expected Result | Status | Hasil |
|----|-----------|-----------------|--------|-------|
| TC-HIST-01 | Tampilan sesuai showcase | Layout tabel sesuai | NOT_TESTED | - |
| TC-HIST-02 | Daftar aktivitas | Semua aktivitas ditampilkan | NOT_TESTED | - |
| TC-HIST-03 | Filter tanggal | Hasil terfilter | NOT_TESTED | - |
| TC-HIST-04 | Pagination | Navigasi berfungsi | NOT_TESTED | - |

### 2.7 Generator QR (TC-QR)

| ID | Test Case | Expected Result | Status | Hasil |
|----|-----------|-----------------|--------|-------|
| TC-QR-01 | Tampilan sesuai showcase | Layout form sesuai | NOT_TESTED | - |
| TC-QR-02 | Input jumlah kartu | Validasi angka positif | NOT_TESTED | - |
| TC-QR-03 | Input prefiks | Validasi format | NOT_TESTED | - |
| TC-QR-04 | Generate QR | QR codes ter-generate | NOT_TESTED | - |
| TC-QR-05 | Preview QR | Preview ditampilkan | NOT_TESTED | - |
| TC-QR-06 | Download ZIP | File ZIP terdownload | NOT_TESTED | - |

### 2.8 Halaman Publik (TC-PUB)

| ID | Test Case | Expected Result | Status | Hasil |
|----|-----------|-----------------|--------|-------|
| TC-PUB-01 | Redirect page - kartu aktif | Countdown + redirect ke Google Review | NOT_TESTED | - |
| TC-PUB-02 | Redirect page - kartu nonaktif | Tampil halaman "Kartu Dinonaktifkan" | NOT_TESTED | - |
| TC-PUB-03 | Redirect page - kartu tidak ada | Tampil halaman error | NOT_TESTED | - |
| TC-PUB-04 | Countdown timer | Countdown 5 detik akurat | NOT_TESTED | - |
| TC-PUB-05 | Progress bar | Animasi progress bar | NOT_TESTED | - |

### 2.9 Responsive (TC-RESP)

| ID | Test Case | Expected Result | Status | Hasil |
|----|-----------|-----------------|--------|-------|
| TC-RESP-01 | Login - Mobile 375px | Layout responsive | NOT_TESTED | - |
| TC-RESP-02 | Dashboard - Mobile 375px | Sidebar hidden, layout stack | NOT_TESTED | - |
| TC-RESP-03 | Dashboard - Tablet 768px | Sidebar mini | NOT_TESTED | - |
| TC-RESP-04 | Tabel - Mobile | Horizontal scroll atau card view | NOT_TESTED | - |
| TC-RESP-05 | Form - Mobile | Full width inputs | NOT_TESTED | - |

### 2.10 Cross-browser (TC-BROWSER)

| ID | Test Case | Expected Result | Status | Hasil |
|----|-----------|-----------------|--------|-------|
| TC-BROWSER-01 | Chrome | Semua fitur berfungsi | NOT_TESTED | - |
| TC-BROWSER-02 | Firefox | Semua fitur berfungsi | NOT_TESTED | - |
| TC-BROWSER-03 | Edge | Semua fitur berfungsi | NOT_TESTED | - |

---

## 3. HASIL PENGUJIAN

### 3.1 Summary

| Metrik | Nilai |
|--------|-------|
| Total Test Cases | 58 |
| Passed | 0 |
| Failed | 0 |
| Not Tested | 58 |
| Pass Rate | 0% |

### 3.2 Log Pengujian

| Tanggal | Tester | Scope | Hasil | Catatan |
|---------|--------|-------|-------|---------|
| - | - | - | - | Belum ada pengujian |

---

## 4. DEFECTS/BUGS

| ID | Severity | Deskripsi | Halaman | Status | Fix Date |
|----|----------|-----------|---------|--------|----------|
| - | - | - | - | - | - |

**Severity Levels:**
- CRITICAL: Aplikasi tidak bisa digunakan
- HIGH: Fitur utama tidak berfungsi
- MEDIUM: Fitur sekunder tidak berfungsi
- LOW: Cosmetic/minor issues

---

## 5. CATATAN PENGUJIAN

1. Pengujian dilakukan setelah implementasi selesai
2. Setiap test case harus diuji minimal 1x
3. Bug yang ditemukan dicatat dengan detail
4. Screenshot disimpan untuk bug visual
5. Update dokumen ini setelah setiap sesi pengujian

---

*Dokumen ini dibuat: 2026-10-14*
*Terakhir diperbarui: 2026-10-14*
