/**
 * SPNBDigital - Admin Setup Script
 * Membuat atau memperbarui akun superadmin dari environment variable.
 *
 * Pemakaian:
 *   ADMIN_USERNAME=admin ADMIN_PASSWORD=rahasia npm run db:admin
 *
 * Aman dijalankan berulang:
 *   - Bila user belum ada  -> dibuat.
 *   - Bila user sudah ada  -> password di-reset sesuai env (bila ADMIN_FORCE_PASSWORD=true).
 *
 * Sengaja TIDAK memakai seed default (admin/admin123) karena itu hanya untuk
 * development lokal dan tidak boleh hidup di server publik.
 */

const { User, testConnection, syncDatabase } = require('../models');

const DEFAULT_USERNAME = 'admin';
const MIN_PASSWORD_LENGTH = 10;

async function main() {
  console.log('🔐 SPNBDigital - Admin Setup');
  console.log('='.repeat(50));

  const username = (process.env.ADMIN_USERNAME || DEFAULT_USERNAME).trim();
  const password = process.env.ADMIN_PASSWORD;
  const name = (process.env.ADMIN_NAME || 'Administrator').trim();
  const role = process.env.ADMIN_ROLE === 'admin' ? 'admin' : 'superadmin';
  const forcePassword = process.env.ADMIN_FORCE_PASSWORD === 'true';

  if (!password) {
    console.error('❌ ADMIN_PASSWORD wajib diisi melalui environment variable.');
    process.exit(1);
  }

  if (password.length < MIN_PASSWORD_LENGTH) {
    console.error(`❌ ADMIN_PASSWORD minimal ${MIN_PASSWORD_LENGTH} karakter.`);
    process.exit(1);
  }

  if (!/^[A-Za-z0-9_\-.]{3,50}$/.test(username)) {
    console.error('❌ ADMIN_USERNAME hanya boleh 3-50 karakter alfanumerik, titik, underscore, atau dash.');
    process.exit(1);
  }

  try {
    await testConnection();

    // Pastikan tabel ada sebelum query
    await syncDatabase({ alter: false, force: false });

    const existing = await User.findByUsername(username);

    if (existing) {
      console.log(`ℹ️  User "${username}" sudah ada.`);

      if (!forcePassword) {
        console.log('   Password tidak diubah. Set ADMIN_FORCE_PASSWORD=true untuk reset.');
      } else {
        existing.password_hash = password;
        existing.is_active = true;
        existing.role = role;
        existing.name = name;
        await existing.save();
        console.log(`✅ Password user "${username}" berhasil di-reset.`);
      }
    } else {
      const user = await User.create({
        username,
        password_hash: password,
        name,
        role,
        is_active: true
      });

      console.log(`✅ Admin dibuat: ${user.username} (role: ${user.role})`);
    }

    console.log('\n🔑 Kode otorisasi admin (ADMIN_AUTH_CODE) tetap dibaca dari env.');
    console.log('   Pastikan nilainya bukan "CHANGE-ME".');
    console.log('✅ Selesai.');
    process.exit(0);
  } catch (error) {
    console.error('❌ Gagal menyiapkan admin:', error.message);
    process.exit(1);
  }
}

main();
