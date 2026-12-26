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
const titles = course.weeks.flatMap(week => week.days).concat(course.finalDays);
check(course.lessons.length === 90, 'One lesson is required for each day.');
check(new Set(course.lessons.map(l => l.passage)).size === 90, 'Repeated lesson passage.');
for (const [i, lesson] of course.lessons.entries()) {
  const label = 'Day ' + (i + 1) + ': ';
  check(lesson.day === i + 1 && lesson.title === titles[i], label + 'Lesson order or title mismatch.');
  for (const field of ['subtitle', 'goal', 'setting', 'passage', 'translation', 'phrase', 'phraseZh', 'note']) {
    check(lesson[field]?.trim(), label + 'Missing ' + field);
  }
  check(lesson.words.length === 4 && new Set(lesson.words.map(w => w.term)).size === 4, label + 'Expected four terms.');
  for (const w of lesson.words) {
    check(w.term && w.meaning && w.example && w.translation, label + 'Incomplete vocabulary card.');
    check(w.example.toLowerCase().includes(w.term.toLowerCase()), label + 'Check example for ' + w.term);
  }
  check(lesson.questions.length === 2, label + 'Expected two questions.');
  for (const q of lesson.questions) {
    check(q.prompt && q.explanation && q.evidence && lesson.passage.includes(q.evidence), label + 'Missing quiz clue.');
    check(q.options.length === 3 && new Set(q.options).size === 3 && q.options.every(Boolean), label + 'Invalid choices.');
    check(Number.isInteger(q.answer) && q.options[q.answer], label + 'Invalid answer.');
  }
}
console.log('PASS: static site, 90 ordered lessons, 360 vocabulary cards and 180 quiz answers with evidence.');
