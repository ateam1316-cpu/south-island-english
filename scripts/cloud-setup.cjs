// Portable cloud readiness checks. No installation, service signup or secret is needed.
const { execFileSync } = require('node:child_process');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
if (Number(process.versions.node.split('.')[0]) < 20) {
  console.error('Use Node.js 24 LTS (or Node.js 20+) for this project.');
  process.exit(1);
}
try {
  execFileSync(process.execPath, ['scripts/check-site.cjs'], { cwd: root, stdio: 'inherit' });
  execFileSync(process.execPath, ['--test', 'scripts/cloudflare-preflight.test.cjs'], { cwd: root, stdio: 'inherit' });
  console.log('Cloud file/runtime checks passed. No dependencies installed and no paid services enabled.');
  console.log('Repository push access and publication of the saved cloud environment still need separate confirmation.');
} catch { process.exitCode = 1; }
