# DEPLOYMENT.md — Deploy SPNBDigital ke VPS dengan Dokploy

Panduan operasional untuk menjalankan aplikasi ini di VPS 2 vCPU / 8 GB RAM / 100 GB dengan Dokploy, sekaligus sebagai induk beberapa website lain di server yang sama.

**Versi**: 1.0
**Tanggal**: 2026-12-16
**Target domain**: `card.spnbdigital.id`

---

## 0. Prasyarat

| Item | Nilai |
|---|---|
| VPS | Ubuntu 22.04/24.04 LTS, 2 vCPU, 8 GB RAM, 100 GB SSD |
| Dokploy | Terpasang via `curl -sSL https://dokploy.com/install.sh \| sh` |
| Domain | DNS dikelola aktif (Cloudflare/Namecheap/dll) |
| Repo | `https://github.com/andi-spnb/spnbdigital-card-management` |

Port yang dipakai Dokploy: `80` + `443` (Traefik), `3000` (panel). Aplikasi ini **tidak** memakai port host apa pun.

---

## 1. Hardening VPS (sekali saja)

### 1.1 Swap 4 GB

Build Docker di mesin 2 vCPU sering melonjak memori. Tanpa swap, build bisa membunuh proses lain.

```bash
sudo fallocate -l 4G /swapfile
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
free -h
```

### 1.2 Firewall

```bash
sudo apt update && sudo apt install -y ufw fail2ban

sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow 22/tcp
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw --force enable
sudo ufw status verbose
```

Port `3000` (panel Dokploy) **jangan** dibuka ke publik. Akses lewat SSH tunnel:

```bash
ssh -L 3000:localhost:3000 user@IP_VPS
# lalu buka http://localhost:3000 di browser
```

### 1.3 UFW + Docker

UFW tidak otomatis mengatur port yang dipublish Docker. Pasang `ufw-docker` agar keduanya konsisten.

```bash
sudo wget -O /usr/local/bin/ufw-docker https://github.com/chaifeng/ufw-docker/raw/master/ufw-docker
sudo chmod +x /usr/local/bin/ufw-docker
sudo ufw-docker install
sudo systemctl restart ufw
```

### 1.4 Batasi pertumbuhan log Docker

```bash
sudo tee /etc/docker/daemon.json >/dev/null <<'EOF'
{
  "live-restore": true,
  "log-driver": "json-file",
  "log-opts": { "max-size": "10m", "max-file": "3" }
}
EOF
sudo systemctl restart docker
```

Tanpa ini, satu container yang error berulang bisa menghabiskan 100 GB.

---

## 2. DNS

Pola wildcard supaya tidak perlu menambah record tiap kali membuat situs baru.

| Type | Name | Value | Proxy (Cloudflare) |
|---|---|---|---|
| A | `@` | `IP_VPS` | DNS only (grey cloud) |
| A | `*` | `IP_VPS` | DNS only (grey cloud) |
| A | `card` | `IP_VPS` | DNS only saat issue cert pertama |

Verifikasi propagasi:

```bash
nslookup card.spnbdigital.id
# harus mengembalikan IP VPS
```

Setelah sertifikat Let's Encrypt terbit dan HTTPS berjalan, Cloudflare boleh diaktifkan (orange cloud). Bila diaktifkan, **wajib** menambahkan middleware real-IP di Traefik, karena tanpa itu aplikasi melihat IP Cloudflare untuk semua request dan rate limit menjadi tidak akurat.

---

## 3. Struktur Organisasi di Dokploy

```
Dokploy
└── Project: spnb-digital
    ├── Application: card-management   (repo ini, Node/Express)
    ├── Application: website-utama     (statis)
    └── Compose: wa-bot                (bot + Redis)
```

Aturan praktis:

- 1 website = 1 service.
- Project dikelompokkan per brand/klien, bukan per teknologi.
- Jangan naikkan **replicas** untuk aplikasi yang memakai SQLite atau menyimpan file di disk lokal. Traefik akan membagi request ke beberapa container dengan data berbeda dan menimbulkan bug acak.

---

## 4. Membuat Application di Dokploy

1. Buka panel, klik **Create Project** → nama `spnb-digital`.
2. Di dalam project, **Create Service → Application** → nama `card-management`.
3. Tab **General**:
   - **Provider**: `GitHub`
   - **Repository**: `andi-spnb/spnbdigital-card-management`
   - **Branch**: `master`
   - **Build Path**: `/` (root)
   - **Build Type**: `Dockerfile`
   - **Dockerfile Path**: `Dockerfile`
   - **Docker Context Path**: `.`
4. Klik **Deploy**.

Build pertama memakan waktu 3–6 menit (install dependency + kompilasi `sqlite3` bila prebuild tidak tersedia).

### 4.1 Volume (WAJIB)

Tanpa volume, database dan QR code hilang setiap deploy.

Tab **Advanced → Volumes** → tambahkan dua mount:

| Name | Mount Path | Type |
|---|---|---|
| `spnb-database` | `/app/database` | Volume |
| `spnb-qrcodes` | `/app/public/qrcodes` | Volume |

Setelah menambah volume, **deploy ulang** agar mount aktif.

### 4.2 Resource limit

Tab **Advanced → Resources**:

| Field | Nilai |
|---|---|
| CPU Limit | `1.0` |
| CPU Reservation | `0.25` |
| Memory Limit | `512` MB |
| Memory Reservation | `192` MB |

Ini mencegah satu aplikasi menghabiskan memori seluruh server.

### 4.3 Concurrency build

**Settings → Deployments → Dokploy Server → Concurrency = 1**

Build paralel di 2 vCPU menyebabkan OOM dan membuat situs yang sudah live ikut mati.

---

## 5. Variabel Environment

Tab **Environment**. Isi nilai berikut (jangan copy `.env.example` apa adanya).

### 5.1 Wajib

```env
NODE_ENV=production
PORT=3000

APP_URL=https://card.spnbdigital.id
PUBLIC_URL=https://card.spnbdigital.id

DB_DIALECT=sqlite
DB_STORAGE=./database/spnb.sqlite

SESSION_SECRET=<openssl rand -hex 32>
ADMIN_AUTH_CODE=<kode acak baru>
JWT_SECRET=<openssl rand -hex 32>
```

`PUBLIC_URL` menentukan isi QR code. QR yang sudah dicetak **tidak bisa diubah**, jadi tentukan domain final sebelum generate batch massal.

Generate secret di VPS:

```bash
openssl rand -hex 32
```

### 5.2 Bootstrap database

Isi saat deployment pertama saja:

```env
RUN_DB_MIGRATE=true
RUN_DB_ADMIN=true
ADMIN_USERNAME=admin
ADMIN_PASSWORD=<password kuat minimal 10 karakter>
ADMIN_NAME=Administrator
ADMIN_ROLE=superadmin
ADMIN_FORCE_PASSWORD=false
```

Setelah deploy sukses dan admin bisa login, ubah kembali menjadi:

```env
RUN_DB_MIGRATE=false
RUN_DB_ADMIN=false
ADMIN_PASSWORD=
```

Alasannya: entrypoint container membaca flag ini setiap restart. Bila `RUN_DB_ADMIN=true` dibiarkan, password admin akan ikut tersimpan di konfigurasi panel dan tetap ada di riwayat deployment.

### 5.3 Opsional (tuning)

```env
LOG_FORMAT=combined
LOG_LEVEL=info
RATE_LIMIT_WINDOW_MINUTES=15
RATE_LIMIT_MAX_REQUESTS=100
RATE_LIMIT_LOGIN_MAX=5
RATE_LIMIT_ACTIVATION_MAX=10
```

---

## 6. Domain dan HTTPS

Tab **Domains → Add Domain**:

| Field | Nilai |
|---|---|
| Host | `card.spnbdigital.id` |
| Path | `/` |
| Container Port | `3000` |
| HTTPS | ON |
| Certificate Provider | `Let's Encrypt` |

Catatan: perubahan domain pada Application berlaku **tanpa redeploy** (Traefik hot reload). Sertifikat biasanya terbit dalam 10–30 detik.

Bila sertifikat gagal:

```bash
# cek apakah port 80 bisa diakses dari luar
curl -I http://card.spnbdigital.id

# lihat log Traefik
docker service logs dokploy-traefik --tail 100
```

Penyebab paling umum: record A belum mengarah ke VPS, atau Cloudflare proxy (orange cloud) aktif saat challenge HTTP-01 berjalan.

### 6.1 Matikan akses panel via IP:port

Setelah domain panel Dokploy sendiri ber-HTTPS, buka **Web Server → Server → Disable Port 3000**.

Jangan lakukan ini sebelum domain panel benar-benar berfungsi, karena Anda akan kehilangan akses.

---

## 7. Auto Deploy

**Application → General → Auto Deploy**.

Opsi paling mulus: hubungkan **GitHub App**. Setelah terhubung, setiap `git push` ke `master` otomatis memicu build dan deploy.

Alternatif: webhook + secret. Tambahkan URL webhook Dokploy sebagai GitHub webhook pada repo, isi content type `application/json`, dan simpan secret yang sama di kedua sisi.

Bila nanti repo ini dipakai untuk beberapa service, gunakan **Watch Paths** agar push ke folder tertentu tidak me-rebuild service yang tidak terkait.

---

## 8. Verifikasi Setelah Deploy

Lakukan berurutan. Jangan lanjut bila salah satu gagal.

### 8.1 Health check

```bash
curl -s https://card.spnbdigital.id/api/health
```

Harus mengembalikan:

```json
{"status":"ok","env":"production","uptime":...}
```

### 8.2 Login dan sesi

1. Buka `https://card.spnbdigital.id/login`.
2. Login dengan `ADMIN_USERNAME` + `ADMIN_PASSWORD` + `ADMIN_AUTH_CODE`.
3. Refresh halaman.

Bila login berhasil tetapi langsung kembali ke halaman login setelah refresh, cookie `Secure` tidak tersimpan. Itu berarti `X-Forwarded-Proto` tidak sampai ke Express. Server sudah menyetel `app.set('trust proxy', 1)`; pastikan request memang melewati Traefik (bukan akses langsung ke port container).

### 8.3 QR code

1. Buat 1 batch kecil (5 kartu) lewat **Generator QR**.
2. Unduh QR, scan dengan ponsel.
3. URL yang muncul harus `https://card.spnbdigital.id/c/XXXXXXXX`, bukan `http://localhost:3000/...`.

Bila salah, `PUBLIC_URL` belum diisi dengan benar.

### 8.4 Data persistensi

```bash
# restart service dari panel, lalu cek data masih ada
docker service ls | grep card
```

Setelah restart, batch dan kartu harus tetap ada. Bila hilang, volume `/app/database` belum ter-mount.

### 8.5 Reboot penuh

```bash
sudo reboot
```

Setelah server naik, tunggu 2 menit, ulangi `curl /api/health`. Semua service harus hidup otomatis.

---

## 9. Backup

### 9.1 Database SQLite

Cara paling aman: salin file saat container berhenti atau gunakan `.backup` dari SQLite.

```bash
# dari host, dengan container masih berjalan
docker exec <container_id> node -e "process.exit(0)"   # uji akses

# salinan konsisten tanpa mematikan app
docker exec <container_id> sh -c "command -v sqlite3 >/dev/null && sqlite3 /app/database/spnb.sqlite '.backup /app/database/backup.sqlite' || cp /app/database/spnb.sqlite /app/database/backup.sqlite"
docker cp <container_id>:/app/database/backup.sqlite ./spnb-backup-$(date +%F).sqlite
```

Jadwalkan dengan cron di host:

```bash
sudo crontab -e
# setiap hari 03:00
0 3 * * * cd /root/backup && docker cp $(docker ps -qf "name=card-management") :/app/database/spnb.sqlite ./spnb-$(date +\%F).sqlite
```

Simpan salinan di luar VPS (S3, Google Drive, atau `rsync` ke mesin lain). Backup yang hanya ada di server yang sama bukan backup.

### 9.2 Volume QR codes

Gunakan fitur **Volume Backups** di Dokploy untuk volume `spnb-qrcodes`.

---

## 10. Update Aplikasi

```bash
# lokal
git add .
git commit -m "pesan perubahan"
git push origin master
```

Dengan Auto Deploy aktif, Dokploy otomatis build dan deploy. Bila tidak, klik **Deploy** manual di panel.

Karena `RUN_DB_MIGRATE=false`, perubahan skema **tidak** otomatis diterapkan. Saat ada perubahan model:

1. Set `RUN_DB_MIGRATE=true` sementara.
2. Deploy.
3. Kembalikan ke `false`.

Untuk perubahan yang bersifat destruktif (rename kolom, drop), jangan andalkan `syncDatabase`. Tulis migrasi SQL eksplisit dan jalankan manual.

---

## 11. Troubleshooting

**Langkah pertama selalu: jalankan diagnostic.**

```bash
# dari VPS
DIAGNOSTIC_URL=https://card.spnbdigital.id \
DIAGNOSTIC_USER=admin \
DIAGNOSTIC_PASS=<password> \
DIAGNOSTIC_CODE=<auth code> \
npm run diagnose
```

Script ini memeriksa koneksi DB, isi tabel `users`, konfigurasi, dan endpoint HTTP termasuk POST login. Outputnya langsung menunjukkan bagian mana yang gagal.

| Gejala | Penyebab | Perbaikan |
|---|---|---|
| Build gagal di `sqlite3` | Image Alpine | Pastikan build type `Dockerfile` (bukan Nixpacks Alpine) |
| Container restart loop | `SESSION_SECRET` default | Set nilai random; app sengaja `exit(1)` |
| 502 Bad Gateway | Container belum listen / port salah | Pastikan `PORT=3000` dan Container Port domain `3000` |
| Login 401 "Username atau password salah" | Kredensial salah, atau tabel `users` kosong | Jalankan `npm run diagnose` untuk melihat isi tabel |
| Login 403 "Akun dinonaktifkan" | `is_active=false` | Aktifkan via DB atau buat ulang admin |
| Login sukses tapi tidak tersimpan | Cookie `Secure` ditolak | Cek `trust proxy` dan akses via HTTPS |
| Login gagal + pesan "Terjadi kesalahan pada server" | Bug internal, bukan kredensial | Lihat `docker logs` untuk error asli |
| Data hilang tiap deploy | Volume belum ada | Mount `/app/database` |
| QR mengarah ke localhost | `PUBLIC_URL` salah | Set ke domain publik |
| Rate limit memblokir semua user | Semua request terlihat dari IP Traefik/Cloudflare | Cek `trust proxy`; bila pakai Cloudflare aktifkan real-IP |
| Sertifikat tidak terbit | DNS belum propagasi / orange cloud | Set grey cloud sementara, tunggu propagasi |
| RAM habis | Build paralel / tanpa memory limit | Concurrency = 1, set Memory Limit per app |

### 11.1 Login gagal 401: urutan diagnosis

Kasus paling umum. Kerjakan berurutan.

**Langkah 1: lihat log container.**

```bash
docker logs <container_id> --tail 50 | grep -i login
```

`LOGIN_FAILED — User tidak ditemukan` atau `Password salah` berarti kredensial tidak cocok. `SQLITE_ERROR: no such table` berarti migrasi belum jalan.

**Langkah 2: jalankan diagnostic.**

```bash
DIAGNOSTIC_URL=https://card.spnbdigital.id \
DIAGNOSTIC_USER=admin \
DIAGNOSTIC_PASS=<password-yang-dicoba> \
DIAGNOSTIC_CODE=<auth-code> \
npm run diagnose
```

Interpretasi hasil:

- `Tabel users kosong` → admin belum dibuat. Set `RUN_DB_ADMIN=true` + `ADMIN_PASSWORD=<kuat>` di environment, lalu Redeploy.
- `User "admin" tidak ditemukan` → username berbeda. Cek `ADMIN_USERNAME` di environment.
- `User "admin" ditemukan, aktif` tapi HTTP test gagal 401 → password atau auth code salah. Reset dengan `ADMIN_FORCE_PASSWORD=true` + `ADMIN_PASSWORD=<baru>`, Redeploy, lalu ganti password.
- `POST /api/auth/login — 200, cookie HttpOnly + Secure` → login sebenarnya berhasil; masalahnya di browser (cookie diblokir).

**Langkah 3: pastikan auth code sesuai.**

Form login meminta tiga field: username, password, dan auth code. Auth code berasal dari `ADMIN_AUTH_CODE` di environment, bukan dari seed. Nilai `SPNB2026` hanya berlaku untuk development.

**Langkah 4: tunggu rate limit reset.**

Login rate limit adalah 5 percobaan gagal per 15 menit per IP. Setelah melebihi, endpoint mengembalikan 429 dan Anda harus menunggu 15 menit. Restart container ikut mereset karena penyimpanan hitungan ada di memori proses.

Log:

```bash
# log container aplikasi
docker logs -f <container_id>

# log Traefik (routing/cert)
docker service logs -f dokploy-traefik

# resource realtime
docker stats
```

---

## 12. Checklist Go-Live

- [ ] Swap 4 GB aktif
- [ ] UFW hanya 22/80/443
- [ ] Port 3000 panel tidak publik
- [ ] `daemon.json` membatasi log
- [ ] DNS `card.spnbdigital.id` mengarah ke VPS
- [ ] Volume `/app/database` dan `/app/public/qrcodes` ter-mount
- [ ] `NODE_ENV=production`
- [ ] `SESSION_SECRET` random (bukan default)
- [ ] `ADMIN_AUTH_CODE` diubah dari nilai contoh
- [ ] `PUBLIC_URL` = domain final
- [ ] Login berhasil dan bertahan setelah refresh
- [ ] QR mengarah ke domain publik
- [ ] `RUN_DB_MIGRATE` dan `RUN_DB_ADMIN` kembali `false`
- [ ] Backup harian terjadwal dan diuji restore
- [ ] Reboot VPS diuji, semua service naik
- [ ] Memory Limit per aplikasi diset
- [ ] Concurrency build = 1

---

## 13. Menambah Website Lain di VPS yang Sama

Pola yang sama, tanpa konflik port:

| Jenis | Build Type | Container Port |
|---|---|---|
| HTML/CSS statis | `Static` | `80` |
| Node/Express | `Dockerfile` atau `Nixpacks` | sesuai `PORT` app |
| WordPress + MySQL | `Docker Compose` | `80` |
| Bot + Redis | `Docker Compose` | tidak perlu domain |

Setiap website mendapat subdomain sendiri (`situs.domain.id`) dan record DNS wildcard `*` sudah menangani penerjemahan nama. Traefik memilah berdasarkan header `Host`, sehingga tidak ada tambahan port publik.

Alokasi RAM yang realistis untuk 8 GB:

```
OS + Docker + Dokploy   ~700 MB
Traefik                 ~100 MB
Node app (masing-masing) ~150 MB
MySQL/MariaDB           ~500 MB
WordPress               ~300 MB
Sisa untuk cache/build  ~2 GB
```

---

*Dokumen ini dibuat: 2026-12-16*
