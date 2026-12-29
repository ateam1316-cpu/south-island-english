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
const titles = [...course.weeks.flatMap(w => w.days), ...course.finalDays];
const terms = new Set();
const passages = new Set();
check(course.lessons.length === 90, 'Missing days');
for (const lesson of course.lessons) {
  const day = lesson.day;
  check(course.lessons[day - 1] === lesson && titles[day - 1] === lesson.title, 'Wrong day ' + day);
  check(lesson.words.length === 8 && new Set(lesson.words.map(w => w.term)).size === 8, 'Word count ' + day);
  for (const w of lesson.words) {
    check(w.term && w.meaning && w.example.toLowerCase().includes(w.term.toLowerCase()) && w.translation, 'Missing example ' + day + ' ' + w.term);
    terms.add(w.term);
  }
  check(lesson.listening.length === 3 && lesson.phrase && lesson.phraseZh, 'Missing material ' + day);
  for (const item of [lesson, ...lesson.listening]) {
    check(item.passage && item.translation && item.questions.length === 2, 'Missing passage ' + day);
    if (item !== lesson) passages.add(item.passage);
    for (const q of item.questions) {
      check(q.prompt && q.explanation && q.evidence && item.passage.includes(q.evidence) &&
        Number.isInteger(q.answer) && q.options[q.answer] && new Set(q.options).size === 3, 'Invalid quiz ' + day);
    }
  }
}
check(terms.size === 559 && passages.size === 270, 'Unexpected course totals');
console.log('PASS: static assets, 90 lessons, 720 cards (559 distinct terms), 270 listening passages and 720 questions.');
