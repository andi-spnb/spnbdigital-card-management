/**
 * SPNBDigital - Migrate Script (production safe)
 * Hanya membuat tabel yang belum ada. Tidak mengubah/menghapus data.
 * Berbeda dari `db:sync` yang memakai alter:true (bisa rebuild tabel SQLite).
 */

const { testConnection, syncDatabase } = require('../models');

async function main() {
  console.log('🔄 SPNBDigital - Database Migrate (create-if-not-exists)');
  console.log('='.repeat(50));

  try {
    await testConnection();

    // alter: false → hanya CREATE TABLE IF NOT EXISTS
    await syncDatabase({ alter: false, force: false });

    console.log('\n✅ Migrasi selesai. Data lama tidak diubah.');
    process.exit(0);
  } catch (error) {
    console.error('❌ Migrasi gagal:', error.message);
    process.exit(1);
  }
}

main();
