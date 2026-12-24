// Dependency-free checks used before uploading the existing static files.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const site = path.join(root, 'site');
function check(condition, message) { if (!condition) throw new Error(message); }
check(!fs.existsSync(path.join(root, 'functions')), 'Pages Functions are not part of this free static-only deployment.');
const files = [];
function visit(folder) {
  for (const entry of fs.readdirSync(folder, { withFileTypes: true })) {
    const file = path.join(folder, entry.name);
    check(!entry.isSymbolicLink(), 'Do not deploy symbolic links.');
    check(!/^\.env|^\.dev\.vars|^_worker\.js$|^functions$|\.(?:pem|key|pfx|p12)$/i.test(entry.name), 'Server code or credential files were found in site/.');
    if (entry.isDirectory()) visit(file);
    else {
      check(fs.statSync(file).size <= 25 * 1024 * 1024, 'A static asset exceeds the Pages 25 MiB limit.');
      files.push(file);
      if (file.endsWith('.js')) new vm.Script(fs.readFileSync(file, 'utf8'), { filename: path.relative(root, file) });
    }
  }
}
visit(site);
check(files.length > 0 && files.length <= 1000, 'Keep this small static site within 1,000 files.');
const html = fs.readFileSync(path.join(site, 'index.html'), 'utf8');
for (const match of html.matchAll(/(?:src|href)="([^"#]+)"/g)) {
  const url = match[1];
  if (/^[a-z][a-z0-9+.-]*:/i.test(url)) continue;
  const file = path.resolve(site, url.split(/[?#]/)[0]);
  check(file.startsWith(site + path.sep) && fs.existsSync(file), `Missing local asset: ${url}`);
}
check(html.includes('speech.js') && html.includes('speech.css'), 'The phone speech controls must be included.');
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(site, 'course-data.js'), 'utf8'), sandbox);
const course = sandbox.window.SOUTH_ISLAND_COURSE;
check(course.weeks.length === 12 && course.weeks.every(w => w.days.length === 7) && course.finalDays.length === 6, 'The roadmap must contain 90 planned days.');
check(new Set(course.lessons.map(l => l.day)).size === course.lessons.length, 'Sample lesson days must be unique.');
for (const lesson of course.lessons) {
  check(course.weeks[Math.floor((lesson.day - 1) / 7)].days[(lesson.day - 1) % 7] === lesson.title, 'Sample lesson title does not match the roadmap.');
  for (const question of lesson.questions) check(Number.isInteger(question.answer) && question.options[question.answer], 'A quiz answer is missing.');
}
console.log(`PASS: ${files.length} existing static files, JavaScript syntax, local assets, 90-day roadmap and sample answers. No build was run.`);
