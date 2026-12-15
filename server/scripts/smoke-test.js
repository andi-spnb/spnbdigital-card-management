/**
 * SPNBDigital - Smoke Test (local, no database writes)
 * Verifies: require chain, config, dockerignore completeness, script wiring.
 */

const fs = require('fs');
const path = require('path');

// Smoke test diletakkan di server/scripts; ROOT = 2 level ke atas.
const ROOT = path.resolve(__dirname, '..', '..');
let failures = 0;

function check(label, fn) {
  try {
    fn();
    console.log(`✅ ${label}`);
  } catch (err) {
    failures += 1;
    console.log(`❌ ${label}: ${err.message}`);
  }
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

// 1. Config + modules load cleanly
check('config/app.config.js loads', () => {
  const config = require(path.join(ROOT, 'server/config/app.config.js'));
  assert(config.app && config.app.port, 'app config missing');
});

check('config/database.js loads', () => {
  const db = require(path.join(ROOT, 'server/config/database.js'));
  assert(db.dialect, 'db config missing');
});

check('server/app.js builds Express app', () => {
  const app = require(path.join(ROOT, 'server/app.js'));
  assert(typeof app === 'function', 'app is not an Express instance');
});

check('rateLimiter loads', () => {
  const limiter = require(path.join(ROOT, 'server/middleware/rateLimiter.js'));
  assert(typeof limiter.apiLimiter === 'function', 'apiLimiter missing');
});

check('tokenGenerator produces tokens', () => {
  const tg = require(path.join(ROOT, 'server/utils/tokenGenerator.js'));
  const token = tg.generatePublicToken();
  assert(typeof token === 'string' && token.length > 0, 'token empty');
});

check('urlValidator accepts g.page URL', () => {
  const uv = require(path.join(ROOT, 'server/utils/urlValidator.js'));
  const result = uv.validate('https://g.page/r/CZxxxxxxxxxx/review');
  assert(result.valid === true, JSON.stringify(result));
});

check('urlValidator rejects non-Google URL', () => {
  const uv = require(path.join(ROOT, 'server/utils/urlValidator.js'));
  const result = uv.validate('https://contoh.com/review');
  assert(result.valid === false, 'should reject non-Google');
});

// 2. Dockerfile essentials
check('Dockerfile exists and pins node:22-bookworm-slim', () => {
  const dockerfile = fs.readFileSync(path.join(ROOT, 'Dockerfile'), 'utf8');
  assert(dockerfile.includes('node:22-bookworm-slim'), 'wrong base image');
  assert(dockerfile.includes('USER node'), 'missing USER node');
  assert(dockerfile.includes('/api/health'), 'missing HEALTHCHECK');
});

check('entrypoint exists and is listed in Dockerfile', () => {
  const entry = path.join(ROOT, 'docker/entrypoint.sh');
  assert(fs.existsSync(entry), 'entrypoint file missing');
  const dockerfile = fs.readFileSync(path.join(ROOT, 'Dockerfile'), 'utf8');
  assert(dockerfile.includes('docker/entrypoint.sh'), 'entrypoint not copied in Dockerfile');
});

check('.dockerignore excludes .env and sqlite', () => {
  const di = fs.readFileSync(path.join(ROOT, '.dockerignore'), 'utf8');
  assert(/^\.env$/m.test(di), '.env not ignored');
  assert(di.includes('database/*.sqlite'), 'sqlite not ignored');
  assert(di.includes('node_modules'), 'node_modules not ignored');
});

check('.gitignore excludes .env and sqlite', () => {
  const gi = fs.readFileSync(path.join(ROOT, '.gitignore'), 'utf8');
  assert(/^\.env$/m.test(gi), '.env not ignored');
  assert(gi.includes('database/*.sqlite'), 'sqlite not ignored');
});

// 3. package.json scripts
check('package.json has db:migrate + db:admin scripts', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  assert(pkg.scripts['db:migrate'], 'db:migrate missing');
  assert(pkg.scripts['db:admin'], 'db:admin missing');
  assert(pkg.scripts.start === 'node server/server.js', 'start script changed');
});

// 4. Migration scripts reference correct model exports
check('migrate-db uses syncDatabase', () => {
  const src = fs.readFileSync(path.join(ROOT, 'server/scripts/migrate-db.js'), 'utf8');
  assert(src.includes('syncDatabase({ alter: false, force: false })'), 'unsafe sync');
});

check('setup-admin validates password length', () => {
  const src = fs.readFileSync(path.join(ROOT, 'server/scripts/setup-admin.js'), 'utf8');
  assert(src.includes('MIN_PASSWORD_LENGTH'), 'missing password length check');
});

// 5. server.js sets trust proxy before routes
check('server.js sets trust proxy', () => {
  const src = fs.readFileSync(path.join(ROOT, 'server/server.js'), 'utf8');
  assert(/app\.set\('trust proxy', 1\)/.test(src), 'trust proxy missing');
});

// 6. app.js guards production session secret
check('app.js rejects default SESSION_SECRET in production', () => {
  const src = fs.readFileSync(path.join(ROOT, 'server/app.js'), 'utf8');
  assert(src.includes('SESSION_SECRET'), 'secret guard missing');
  assert(src.includes('process.exit(1)'), 'process.exit missing');
});

// 7. Archiver is a declared dependency (used lazily by qrService)
check('archiver listed in dependencies', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  assert(pkg.dependencies.archiver, 'archiver missing from dependencies');
});

// 8. SQLite dialect default works without MySQL env
check('database default dialect = sqlite', () => {
  const db = require(path.join(ROOT, 'server/config/database.js'));
  assert(db.dialect === 'sqlite', 'default dialect is not sqlite');
});

console.log(`\n${failures === 0 ? '✅ ALL CHECKS PASSED' : `⛔ ${failures} check(s) failed`}`);
process.exit(failures === 0 ? 0 : 1);
