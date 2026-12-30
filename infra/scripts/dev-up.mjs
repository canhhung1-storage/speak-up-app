import { spawn, spawnSync } from 'node:child_process';
import { copyFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const rootDir = process.cwd();
const envPath = resolve(rootDir, '.env');
const envExamplePath = resolve(rootDir, '.env.example');
const isWin = process.platform === 'win32';

function runSync(command, args, label) {
  console.log(`\n==> ${label}...`);
  const result = spawnSync(command, args, {
    cwd: rootDir,
    stdio: 'inherit',
    shell: isWin,
  });
  if (result.status !== 0) {
    console.error(`\n[ERROR] Thất bại ở bước: ${label}`);
    process.exit(result.status ?? 1);
  }
}

// 1. Tự tạo .env từ .env.example nếu chưa có
if (!existsSync(envPath)) {
  copyFileSync(envExamplePath, envPath);
  console.log('==> Đã tự động tạo file .env từ .env.example (Port Kiểu A).');
}

// 2. Bật toàn bộ mạng Docker speakup-net (Postgres, Redis, RabbitMQ, Nginx)
runSync(
  'docker',
  ['compose', '--env-file', '.env', '-f', 'infra/docker-compose.yml', 'up', '-d'],
  'Khởi động Docker stack (speakup-net)',
);

// 3. Build gói dùng chung @speak-up/shared
if (existsSync(resolve(rootDir, 'packages/shared/package.json'))) {
  runSync('pnpm', ['--filter', '@speak-up/shared', 'build'], 'Build gói @speak-up/shared');
}

console.log('\n==============================================================');
console.log('  SPEAK UP APP — MÔI TRƯỜNG DEV ĐÃ SẴN SÀNG (PORT KIỂU A)');
console.log('==============================================================');
console.log('  Nginx Gateway : http://localhost:8080/healthz');
console.log('  PostgreSQL    : localhost:15432  (db: speakup)');
console.log('  Redis         : localhost:16379');
console.log('  RabbitMQ AMQP : localhost:15672');
console.log('  RabbitMQ UI   : http://localhost:25672  (speakup / speakup_dev_pass)');
console.log('==============================================================');

// 4. Tự động chạy song song apps/api và apps/web nếu đã được khởi tạo (Day 02 & Day 07)
const processes = [];
const hasApi = existsSync(resolve(rootDir, 'apps/api/package.json'));
const hasWeb = existsSync(resolve(rootDir, 'apps/web/package.json'));

if (!hasApi && !hasWeb) {
  console.log(
    '\n[Info] Chưa có apps/api hoặc apps/web (sẽ mở ở Day 02 & Day 07). Hạ tầng Docker đã sẵn sàng!',
  );
  console.log('       Dùng `pnpm dev:down` để tắt toàn bộ container khi xong buổi.\n');
  process.exit(0);
}

function startApp(filterName, scriptName, tag) {
  console.log(`==> Khởi động ${tag}...`);
  const child = spawn('pnpm', ['--filter', filterName, scriptName], {
    cwd: rootDir,
    stdio: 'inherit',
    shell: isWin,
  });
  processes.push(child);
}

if (hasApi) startApp('@speak-up/api', 'start:dev', 'NestJS API (:3000)');
if (hasWeb) startApp('@speak-up/web', 'start', 'Angular Web (:4200)');

process.on('SIGINT', () => {
  console.log('\n==> Đang dừng các tiến trình dev...');
  for (const child of processes) {
    child.kill('SIGINT');
  }
  process.exit(0);
});
