# UI_SPEC.md — Spesifikasi Desain UI
# SPNBDigital Google Review Card Management System

---

## 1. SUMBER REFERENSI

| File | Lokasi | Status |
|------|--------|--------|
| Showcase Google Stitch | `C:\spnb\Google Ratting\index.html` | **REFERENSI UTAMA - JANGAN UBAH** |

---

## 2. IDENTITAS VISUAL

### 2.1 Logo & Brand
- **Nama**: SPNBDigital
- **Tagline**: "Solusi Digital untuk Meningkatkan Kepercayaan Pelanggan"
- **Logo**: SVG icon berbentuk lingkaran dengan spiral (lihat showcase)
- **Footer**: "by spnbdigital.id"

### 2.2 Palet Warna

#### Warna Brand
| Nama | Hex | Penggunaan |
|------|-----|------------|
| Brand 50 | `#F0F7FF` | Background highlight ringan |
| Brand 100 | `#E0EFFF` | Background card highlight |
| Brand 200 | `#BAE0FF` | Border highlight |
| Brand 500 | `#0878F9` | Primary button, link |
| Brand 600 | `#0062D6` | Primary button hover |
| Brand 700 | `#004FB8` | Primary dark |
| Brand 800 | `#0B2038` | Navy sidebar |
| Brand 900 | `#082A52` | Footer background |
| Brand 950 | `#051830` | Darkest navy |

#### Warna Surface
| Nama | Hex | Penggunaan |
|------|-----|------------|
| Canvas | `#EBF1F9`, `#EDF3FB` | Background halaman |
| Card | `#FFFFFF` | Background kartu |
| Border | `#DBE7F4` | Border default |
| Muted | `#627D98` | Teks sekunder |
| Navy Sidebar | `#0B2038` | Sidebar navigation |

#### Warna Status
| Status | Background | Text | Border |
|--------|------------|------|--------|
| Aktif | `bg-emerald-50` | `text-emerald-600` | `border-emerald-200` |
| Belum Aktif | `bg-amber-50` | `text-amber-600` | `border-amber-200` |
| Dinonaktifkan | `bg-red-50` | `text-red-600` | `border-red-200` |

#### Warna Google (untuk kartu fisik)
| Warna | Hex |
|-------|-----|
| Google Blue | `#4285F4` |
| Google Red | `#EA4335` |
| Google Yellow | `#FBBC05` |
| Google Green | `#34A853` |

### 2.3 Tipografi

#### Font Family
```css
font-family: 'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
```

#### Google Fonts Import
```css
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&display=swap');
```

#### Ukuran Font (dari showcase)
| Elemen | Size | Weight | Class Tailwind |
|--------|------|--------|----------------|
| Heading 1 | 3xl-4xl | 800 (extrabold) | `text-3xl md:text-4xl font-extrabold` |
| Heading 2 | lg | 800 | `text-lg font-extrabold` |
| Heading 3 | xs | 700 (bold) | `text-xs font-bold` |
| Body | sm | 400 | `text-sm font-normal` |
| Small | xs | 500 | `text-xs font-medium` |
| Tiny | [10px] | 500 | `text-[10px] font-medium` |
| Micro | [9px], [8px], [7px] | varies | `text-[9px]`, `text-[8px]`, `text-[7px]` |

---

## 3. KOMPONEN UI

### 3.1 Layout Utama (Admin)

```
┌─────────────────────────────────────────────────────────┐
│ [Sidebar]  │  [Main Content Area]                       │
│            │                                            │
│ Logo       │  ┌──────────────────────────────────────┐  │
│ ─────────  │  │ Header: Title + User Badge           │  │
│ Dashboard  │  ├──────────────────────────────────────┤  │
│ Kartu      │  │                                      │  │
│ Toko       │  │ Content                              │  │
│ Aktivasi   │  │                                      │  │
│ Riwayat    │  │                                      │  │
│ QR Gen     │  │                                      │  │
│ Pengaturan │  │                                      │  │
│ ─────────  │  │                                      │  │
│ Logout     │  └──────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

#### Sidebar Specifications
- Lebar: `w-24` (96px) untuk mini, `w-64` (256px) untuk full
- Background: `bg-[#0B2038]`
- Text: `text-white`, `text-slate-400` untuk inactive
- Active item: `bg-blue-600 text-white font-bold`
- Hover: `hover:text-white`

### 3.2 Komponen Card

#### Card Default
```html
<div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
  <!-- content -->
</div>
```

#### Card dengan Header
```html
<div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
  <div class="px-5 py-4 border-b border-slate-100">
    <h3 class="text-sm font-bold text-slate-900">Title</h3>
  </div>
  <div class="p-5">
    <!-- content -->
  </div>
</div>
```

#### Stat Card
```html
<div class="bg-white p-4 rounded-lg border border-slate-200">
  <div class="text-xs text-slate-500 font-medium">Label</div>
  <div class="text-2xl font-extrabold text-slate-900">250</div>
  <div class="text-[10px] text-emerald-600 font-bold">+12% dari bulan lalu</div>
</div>
```

### 3.3 Komponen Button

#### Primary Button
```html
<button class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-bold shadow-sm transition">
  Label
</button>
```

#### Secondary Button
```html
<button class="px-4 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-lg text-sm font-bold transition">
  Label
</button>
```

#### Icon Button
```html
<button class="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition">
  <svg class="w-5 h-5">...</svg>
</button>
```

### 3.4 Komponen Form

#### Input Text
```html
<div>
  <label class="block text-xs font-bold text-slate-700 mb-1">Label</label>
  <input type="text" 
         class="w-full px-3 py-2 text-sm rounded-lg border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 placeholder-slate-300"
         placeholder="Placeholder text">
</div>
```

#### Input dengan Icon
```html
<div class="relative">
  <svg class="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2">...</svg>
  <input type="text" class="w-full pl-10 pr-3 py-2 text-sm rounded-lg border-slate-200 ...">
</div>
```

#### Checkbox
```html
<label class="flex items-center space-x-2 text-sm text-slate-600">
  <input type="checkbox" class="w-4 h-4 text-blue-600 rounded border-slate-300">
  <span>Label</span>
</label>
```

### 3.5 Komponen Table

```html
<div class="bg-white rounded-lg border border-slate-200 overflow-hidden">
  <table class="w-full text-left text-sm">
    <thead class="bg-slate-50 text-slate-500 border-b border-slate-200">
      <tr>
        <th class="py-3 px-4 font-semibold">Column</th>
      </tr>
    </thead>
    <tbody class="divide-y divide-slate-100 text-slate-700">
      <tr class="hover:bg-slate-50">
        <td class="py-3 px-4">Data</td>
      </tr>
    </tbody>
  </table>
</div>
```

### 3.6 Komponen Badge/Status

```html
<!-- Aktif -->
<span class="px-2 py-1 rounded-full bg-emerald-50 text-emerald-600 font-bold text-xs border border-emerald-200">
  Aktif
</span>

<!-- Belum Aktif -->
<span class="px-2 py-1 rounded-full bg-amber-50 text-amber-600 font-bold text-xs border border-amber-200">
  Belum Aktif
</span>

<!-- Dinonaktifkan -->
<span class="px-2 py-1 rounded-full bg-red-50 text-red-600 font-bold text-xs border border-red-200">
  Dinonaktifkan
</span>
```

### 3.7 Komponen Pagination

```html
<div class="flex items-center justify-between text-sm text-slate-500 pt-4 border-t border-slate-200">
  <span>Menampilkan 1-10 dari 250 data</span>
  <div class="flex items-center space-x-1">
    <button class="w-8 h-8 rounded border border-slate-200 flex items-center justify-center text-slate-400">‹</button>
    <button class="w-8 h-8 rounded bg-blue-600 text-white font-bold flex items-center justify-center">1</button>
    <button class="w-8 h-8 rounded border border-slate-200 flex items-center justify-center">2</button>
    <button class="w-8 h-8 rounded border border-slate-200 flex items-center justify-center">›</button>
  </div>
</div>
```

---

## 4. HALAMAN YANG TERIDENTIFIKASI

### 4.1 Dari Showcase index.html

| No | Halaman | Section di Showcase | Status Preview |
|----|---------|---------------------|----------------|
| 1 | Hero Banner & Fitur | TopRow | ✅ Lengkap |
| 2 | Login | SecondRow - Screen 1 | ✅ Lengkap |
| 3 | Dashboard | SecondRow - Screen 2 | ✅ Lengkap |
| 4 | Daftar Kartu | SecondRow - Screen 3 | ⚠️ Placeholder saja |
| 5 | Aktivasi Kartu | ThirdRow - Screen 4 | ❌ Tidak ada di file saat ini |
| 6 | Manajemen Toko | ThirdRow - Screen 5 | ❌ Tidak ada di file saat ini |
| 7 | Riwayat Aktivitas | ThirdRow - Screen 6 | ❌ Tidak ada di file saat ini |
| 8 | Generator QR | FourthRow - Screen 7 | ❌ Tidak ada di file saat ini |
| 9 | Redirect Publik | FourthRow - Screen 8 | ❌ Tidak ada di file saat ini |
| 10 | Mobile View | FourthRow - Screen 9 | ❌ Tidak ada di file saat ini |
| 11 | Status Kartu (Nonaktif) | FourthRow - Screen 10 | ❌ Tidak ada di file saat ini |

**Catatan**: File `index.html` yang tersimpan adalah versi yang dipotong. Beberapa section (ThirdRow, FourthRow) tidak ada di file saat ini, tapi ada di desain asli Google Stitch.

### 4.2 Halaman untuk Implementasi

| File | Deskripsi | Referensi Showcase |
|------|-----------|-------------------|
| `app/login.html` | Halaman login | SecondRow - Screen 1 |
| `app/dashboard.html` | Dashboard utama | SecondRow - Screen 2 |
| `app/kartu.html` | Daftar & manajemen kartu | SecondRow - Screen 3 |
| `app/aktivasi.html` | Form aktivasi kartu | ThirdRow - Screen 4 |
| `app/toko.html` | Manajemen toko | ThirdRow - Screen 5 |
| `app/riwayat.html` | Riwayat aktivitas | ThirdRow - Screen 6 |
| `app/generator-qr.html` | Generator QR batch | FourthRow - Screen 7 |
| `app/pengaturan.html` | Pengaturan sistem | Tidak ada preview |
| `app/redirect.html` | Halaman redirect publik | FourthRow - Screen 8 |
| `app/status-kartu.html` | Status kartu (nonaktif/error) | FourthRow - Screen 10 |

---

## 5. RESPONSIVITAS

### 5.1 Breakpoints (Tailwind Default)
| Breakpoint | Min Width | Penggunaan |
|------------|-----------|------------|
| `sm` | 640px | Mobile landscape |
| `md` | 768px | Tablet |
| `lg` | 1024px | Desktop |
| `xl` | 1280px | Large desktop |

### 5.2 Strategi Responsif

#### Sidebar
- **Desktop (lg+)**: Sidebar full width `w-64`
- **Tablet (md)**: Sidebar mini `w-24` dengan icon saja
- **Mobile (<md)**: Sidebar tersembunyi, gunakan hamburger menu

#### Grid Layout
- **Desktop**: `grid-cols-4` untuk stat cards
- **Tablet**: `grid-cols-2`
- **Mobile**: `grid-cols-1`

#### Table
- **Desktop**: Tampilkan semua kolom
- **Mobile**: Horizontal scroll atau card view

---

## 6. IKON

### 6.1 Sumber Ikon
Semua ikon menggunakan SVG inline dari showcase (berbasis Feather Icons / Lucide style).

### 6.2 Ikon yang Digunakan

| Fungsi | Ikon |
|--------|------|
| Dashboard | Grid 2x2 |
| Kartu | Credit Card |
| Toko | Home |
| Aktivasi | Link |
| Riwayat | Clock |
| QR Generator | QR Code Grid |
| Pengaturan | Settings Gear |
| Logout | Log Out Arrow |
| Notifikasi | Bell |
| User | User Circle |
| Search | Magnifying Glass |
| Filter | Funnel |
| Add | Plus |
| Edit | Pencil |
| Delete | Trash |
| View | Eye |
| Lock | Lock/Padlock |
| Shield | Security Shield |
| NFC | Wifi/Signal Waves |

---

## 7. ANIMASI & TRANSISI

### 7.1 Transisi Default
```css
transition: all 150ms ease-in-out;
/* Tailwind: transition */
```

### 7.2 Hover Effects
- Button: `hover:bg-*-700` (darken)
- Card: `hover:border-blue-400`
- Link: `hover:text-blue-600`
- Table row: `hover:bg-slate-50`

### 7.3 Loading State
- Redirect page: Progress bar dengan `animate-pulse`
- Button loading: Spinner atau text "Loading..."

---

## 8. CUSTOM CSS CLASSES

Dari showcase, beberapa custom class yang perlu direplikasi:

```css
/* Hero gradient background */
.card-gradient-hero {
  background: linear-gradient(135deg, #092c55 0%, #061e3b 100%);
}

/* Google colors border untuk kartu fisik */
.google-badge-border {
  background: conic-gradient(from 180deg at 50% 50%, #4285F4 0deg, #EA4335 110deg, #FBBC05 210deg, #34A853 300deg, #4285F4 360deg);
}

/* NFC wave effect */
.nfc-waves {
  background: radial-gradient(circle, rgba(8,120,249,0.15) 0%, rgba(255,255,255,0) 70%);
}
```

---

## 9. CATATAN IMPLEMENTASI

1. **Prioritaskan kemiripan visual** dengan showcase
2. **Jangan menambah animasi berlebihan** yang tidak ada di showcase
3. **Gunakan ukuran font yang sama** (termasuk yang kecil seperti `text-[9px]`)
4. **Pertahankan spacing dan padding** sesuai showcase
5. **Shadow dan border radius** harus konsisten

---

*Dokumen ini dibuat: 2026-10-14*
*Terakhir diperbarui: 2026-10-14*
