/**
 * SPNBDigital - Deployment Diagnostic Script
 * Menjalankan serangkaian pengecekan untuk mendiagnosis kenapa login gagal.
 *
 * Pemakaian:
 *   DIAGNOSTIC_URL=https://card.spnbdigital.id npm run diagnose
 *   atau:
 *   DIAGNOSTIC_URL=http://localhost:3000 DIAGNOSTIC_USER=admin \
 *   DIAGNOSTIC_PASS=admin123 DIAGNOSTIC_CODE=SPNB2026 npm run diagnose
 *
 * Script ini TIDAK mengubah database. Hanya membaca & melakukan request HTTP.
 */

const { testConnection, User, Card, Batch, sequelize } = require('../models');
const config = require('../config/app.config');

const targetUrl = process.env.DIAGNOSTIC_URL || `http://localhost:${config.app.port}`;
const testUser = process.env.DIAGNOSTIC_USER || 'admin';
const testPass = process.env.DIAGNOSTIC_PASS || '';
const testCode = process.env.DIAGNOSTIC_CODE || '';

let failures = 0;
let warnings = 0;

function pass(label, detail = '') {
  console.log(`✅ ${label}${detail ? ` — ${detail}` : ''}`);
}

function warn(label, detail = '') {
  warnings += 1;
  console.log(`⚠️  ${label}${detail ? ` — ${detail}` : ''}`);
}

function fail(label, detail = '') {
  failures += 1;
  console.log(`❌ ${label}${detail ? ` — ${detail}` : ''}`);
}

async function checkDb() {
  console.log('\n📦 DATABASE');
  try {
    await testConnection();
    pass('Koneksi database berhasil');
  } catch (err) {
    fail('Koneksi database', err.message);
    return;
  }

  try {
    const [rows] = await sequelize.query('SELECT COUNT(*) as c FROM users');
    const userCount = rows?.[0]?.c ?? 0;
    if (parseInt(userCount, 10) === 0) {
      fail('Tabel users kosong', 'Belum ada admin. Jalankan RUN_DB_ADMIN=true atau npm run db:admin');
    } else {
      pass(`Tabel users berisi ${userCount} user`);
    }
  } catch (err) {
    fail('Query tabel users', err.message);
  }

  try {
    const user = await User.findByUsername(testUser);
    if (!user) {
      fail(`User "${testUser}" tidak ditemukan`);
    } else if (!user.is_active) {
      fail(`User "${testUser}" tidak aktif (is_active=false)`);
    } else {
      pass(`User "${testUser}" ditemukan, aktif, role=${user.role}`);
    }
  } catch (err) {
    fail('Query user', err.message);
  }

  try {
    const cardCount = await Card.count();
    const batchCount = await Batch.count();
    pass(`Data: ${cardCount} kartu, ${batchCount} batch`);
  } catch (err) {
    warn('Query kartu/batch', err.message);
  }
}

async function checkHttp() {
  console.log('\n🌐 HTTP ENDPOINTS');
  const base = targetUrl.replace(/\/$/, '');

  const paths = [
    { path: '/api/health', method: 'GET', label: 'GET /api/health' },
    { path: '/login', method: 'GET', label: 'GET /login (halaman)' },
    { path: '/api/auth/me', method: 'GET', label: 'GET /api/auth/me' }
  ];

  for (const p of paths) {
    try {
      const resp = await fetch(`${base}${p.path}`, { method: p.method, signal: AbortSignal.timeout(10000) });
      if (resp.ok) {
        pass(p.label);
      } else {
        warn(p.label, `status ${resp.status}`);
      }
    } catch (err) {
      fail(p.label, err.message);
    }
  }

  // Test login (endpoint yang bermasalah)
  if (!testPass) {
    warn('Test login dilewati', 'Set DIAGNOSTIC_PASS untuk menguji POST /api/auth/login');
    return;
  }

  const body = JSON.stringify({
    username: testUser,
    password: testPass,
    authCode: testCode || undefined
  });

  try {
    const resp = await fetch(`${base}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Forwarded-Proto': 'https' },
      body,
      signal: AbortSignal.timeout(15000)
    });

    const text = await resp.text();
    if (resp.ok) {
      const cookie = resp.headers.get('set-cookie');
      if (cookie && /httponly/i.test(cookie) && /secure/i.test(cookie)) {
        pass('POST /api/auth/login', '200, cookie HttpOnly + Secure diterima');
      } else if (cookie) {
        warn('POST /api/auth/login', `cookie diterima tapi atributnya: ${cookie.slice(0, 120)}`);
      } else {
        warn('POST /api/auth/login', '200 tapi tidak ada Set-Cookie (sesi tidak dibuat)');
      }
    } else if (resp.status === 401) {
      let parsed;
      try { parsed = JSON.parse(text); } catch { parsed = null; }
      fail('POST /api/auth/login', `401 — ${parsed?.message || text.slice(0, 200)}`);
    } else {
      fail('POST /api/auth/login', `${resp.status} — ${text.slice(0, 200)}`);
    }
  } catch (err) {
    fail('POST /api/auth/login', err.message);
  }
}

async function checkConfig() {
  console.log('\n⚙️  KONFIGURASI');
  const checks = [
    ['NODE_ENV', config.app.env, ['production']],
    ['APP_URL', config.app.url, null],
    ['PUBLIC_URL', config.app.publicUrl, null],
    ['PORT', String(config.app.port), null]
  ];

  for (const [name, value, expect] of checks) {
    if (expect && !expect.includes(value)) {
      warn(name, `nilai="${value}", diharapkan: ${expect.join('/')}`);
    } else {
      pass(name, `= ${value}`);
    }
  }

  if (config.session.secret === 'default-secret-change-me') {
    fail('SESSION_SECRET', 'masih default — di production app seharusnya menolak start');
  } else {
    pass('SESSION_SECRET', 'sudah diubah dari default');
  }

  if (config.security.adminAuthCode === 'CHANGE-ME' || config.security.adminAuthCode === 'SPNB2026') {
    warn('ADMIN_AUTH_CODE', 'masih nilai development, seharusnya diganti di production');
  } else {
    pass('ADMIN_AUTH_CODE', 'sudah bukan nilai default');
  }

  // Trust proxy hanya bisa dicek dari luar; di sini catat env-nya saja
  console.log(`ℹ️  trust proxy harus diset di server.js (app.set('trust proxy', 1))`);
}

async function main() {
  console.log('🔍 SPNBDigital - Deployment Diagnostic');
  console.log(`   Target: ${targetUrl}`);
  console.log('='.repeat(60));

  await checkConfig();
  await checkDb();
  await checkHttp();

  console.log('\n' + '='.repeat(60));
  if (failures === 0 && warnings === 0) {
    console.log('✅ Semua pengecekan lulus. Tidak ditemukan masalah.');
  } else {
    console.log(`⛔ ${failures} gagal, ${warnings} peringatan.`);
    console.log('   Perbaiki item ❌ terlebih dahulu, lalu jalankan ulang.');
  }

  process.exit(failures === 0 ? 0 : 1);
}

main().catch(err => {
  console.error('❌ Diagnostic error:', err.message);
  process.exit(1);
});
