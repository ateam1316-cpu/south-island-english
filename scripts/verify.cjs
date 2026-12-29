// Local browser smoke checks. Uses the workspace's bundled Playwright and installed Chrome.
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const http = require('node:http');
const { chromium } = require(path.resolve(path.dirname(process.execPath), '../node_modules/playwright'));

(async () => {
  const root = path.resolve(__dirname, '..');
  const site = path.join(root, 'site');
  const artifacts = path.join(root, 'artifacts');
  await fs.mkdir(artifacts, { recursive: true });
  const mime = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8' };
  const headerFile = await fs.readFile(path.join(site, '_headers'), 'utf8');
  const headers = Object.fromEntries(headerFile.split('\n').filter(line => /^  \S/.test(line)).map(line => { const at = line.indexOf(':'); return [line.slice(0, at).trim(), line.slice(at + 1).trim()]; }));
  const server = http.createServer(async (req, res) => {
    try {
      const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
      const file = path.resolve(site, `.${pathname === '/' ? '/index.html' : pathname}`);
      if (!file.startsWith(`${site}${path.sep}`)) { res.writeHead(403); res.end(); return; }
      const content = await fs.readFile(file);
      res.writeHead(200, { ...headers, 'Content-Type': mime[path.extname(file)] || 'text/plain' }); res.end(content);
    } catch { res.writeHead(404); res.end(); }
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  let browser;
  try {
    browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, acceptDownloads: true });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(base);
    await page.getByRole('link', { name: '進入第 1 天' }).click();
    await page.getByRole('button', { name: 'declare 點一下，確認意思' }).click();
    await page.getByText('申報', { exact: true }).waitFor({ state: 'visible' });
    await page.locator('input[name="q0"][value="1"]').check();
    await page.locator('input[name="q1"][value="2"]').check();
    await page.getByRole('button', { name: '核對答案' }).click();
    await page.getByRole('heading', { name: '2 / 2 題答對・閱讀完成' }).waitFor();
    assert.equal(await page.locator('input:disabled').count(), 6);
    const key = 'south-island-english-prototype-v1';
    const completed = await page.evaluate(k => JSON.parse(localStorage.getItem(k)), key);
    assert.deepEqual(completed.completed, [1]);
    assert.equal(Object.keys(completed.reviews).length, 8);
    assert(await page.getByRole('region', { name: '手機本機朗讀設定' }).isVisible());

    await page.goto(`${base}/#today`);
    await page.locator('.hero-start[href="#lesson-2"]').waitFor();
    await page.goto(`${base}/#words`);
    await page.locator('#more-words').click();
    assert.equal(await page.locator('.vocab').count(), 128);
    await page.locator('[data-action=star][data-id="1:0"]').click();
    await page.reload();
    await page.getByRole('button', { name: '取消收藏 declare', exact: true }).waitFor();
    await page.getByRole('searchbox').fill('無鉛汽油');
    assert((await page.locator('.vocab').count()) >= 1);
    await page.getByRole('searchbox').fill('');
    const downloadEvent = page.waitForEvent('download');
    await page.getByRole('button', { name: '匯出學習備份' }).click();
    const download = await downloadEvent;
    const backupPath = path.join(artifacts, 'test-backup.json');
    await download.saveAs(backupPath);
    const backup = JSON.parse(await fs.readFile(backupPath, 'utf8'));
    assert.deepEqual(backup.starred, ['1:0']);
    await page.locator('#backup-file').setInputFiles({ name: 'merge.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify({ version: 1, completed: [8], starred: ['8:0'], reviews: {} })) });
    await page.getByRole('status').getByText('備份已合併，原有的完成紀錄與收藏會保留。').waitFor();
    const merged = await page.evaluate(k => JSON.parse(localStorage.getItem(k)), key);
    assert.deepEqual(merged.completed, [1, 8]);
    assert.deepEqual(merged.starred, ['1:0', '8:0']);
    await page.locator('#backup-file').setInputFiles({ name: 'bad.json', mimeType: 'application/json', buffer: Buffer.from('{broken') });
    await page.getByRole('status').getByText('無法讀取 JSON，請使用本網站匯出的備份檔。').waitFor();
    assert.deepEqual(await page.evaluate(k => JSON.parse(localStorage.getItem(k)), key), merged);

    await page.getByRole('button', { name: '抽認卡練習' }).click();
    await page.getByRole('button', { name: '顯示意思' }).click();
    await page.getByRole('button', { name: '需再練', exact: true }).click();
    const reviewed = await page.evaluate(k => JSON.parse(localStorage.getItem(k)), key);
    assert(Object.keys(reviewed.reviews).length >= 5);
    for (const entry of Object.values(reviewed.reviews)) assert.match(entry.due, /^\d{4}-\d{2}-\d{2}$/);

    await page.goto(`${base}/#lesson-43`);
    await page.locator('input[name="q0"][value="0"]').check();
    await page.locator('input[name="q1"][value="1"]').check();
    await page.getByRole('button', { name: '核對答案' }).click();
    await page.getByRole('heading', { name: '0 / 2 題答對' }).waitFor();
    assert(!(await page.evaluate(k => JSON.parse(localStorage.getItem(k)).completed, key)).includes(43));

    const routes = ['today', 'words', 'roadmap', 'trip', 'plan', 'lesson-1', 'lesson-8', 'lesson-43'];
    for (const width of [320, 390, 768, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      for (const route of routes) {
        await page.goto(`${base}/#${route}`);
        await page.waitForFunction(() => document.querySelector('#main').children.length > 0);
        assert(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), `Horizontal overflow at ${width}: ${route}`);
      }
    }
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto(base + '/#roadmap');
    await page.locator('.week-list').waitFor();
    assert.equal(await page.locator('.week-list a').count(), 90);
    const totals = await page.evaluate(async key => {
      for (const lesson of SOUTH_ISLAND_COURSE.lessons) {
        const changed = new Promise(resolve => window.addEventListener('hashchange', resolve, { once: true }));
        location.hash = 'lesson-' + lesson.day;
        await changed;
        const clips = [...document.querySelectorAll('.listening')];
        if (clips.length !== 3 || document.querySelectorAll('.flashcard').length !== 8) throw Error('Missing materials');
        function submit(form, item) {
          item.questions.forEach((q, i) => { form.querySelectorAll('fieldset')[i].querySelectorAll('input')[q.answer].checked = true; });
          form.requestSubmit();
          if (!form.querySelector('.completion')?.textContent.includes('2 / 2')) throw Error('Grading day ' + lesson.day);
        }
        clips.forEach((clip, i) => {
          clip.open = true;
          if (clip.querySelector('details').open || clip.querySelector('[data-speech-text]').dataset.speechText !== lesson.listening[i].passage) throw Error('Audio mismatch');
          submit(clip.querySelector('form'), lesson.listening[i]);
        });
        submit(document.querySelector('#lesson-quiz'), lesson);
        if (document.documentElement.scrollWidth > innerWidth) throw Error('Overflow day ' + lesson.day);
        clips[0].querySelector('[data-action=retry]').click();
        if (clips[0].querySelector(':checked') || !clips[1].querySelector('.completion') || !document.querySelector('#lesson-quiz .completion')) throw Error('Retry affected another quiz');
      }
      const saved = JSON.parse(localStorage.getItem(key));
      return [saved.completed.length, Object.keys(saved.reviews).length];
    }, key);
    assert.deepEqual(totals, [90, 720]);
    await page.locator('#lesson-quiz a[href="#roadmap"]').click();
    await page.getByText('90 / 90', { exact: true }).waitFor();
    await page.evaluate(k => localStorage.removeItem(k), key);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(base); await page.reload();
    await page.screenshot({ path: path.join(artifacts, 'preview-mobile.png'), fullPage: true });
    const startButton = await page.getByRole('link', { name: '開始第 1 天' }).boundingBox();
    assert(startButton && startButton.y + startButton.height < 760, 'Primary action must be visible above the mobile navigation');
    await page.screenshot({ path: path.join(artifacts, 'preview-mobile-first-screen.png') });
    await page.setViewportSize({ width: 1366, height: 980 });
    await page.reload();
    await page.screenshot({ path: path.join(artifacts, 'preview-desktop.png'), fullPage: true });
    const counts = await page.evaluate(() => ({ days: SOUTH_ISLAND_COURSE.weeks.reduce((n, w) => n + w.days.length, 0) + SOUTH_ISLAND_COURSE.finalDays.length, samples: SOUTH_ISLAND_COURSE.lessons.length }));
    assert.deepEqual(counts, { days: 90, samples: 90 });
    assert.deepEqual(errors, []);
    console.log(JSON.stringify({ status: 'PASS', counts, responsiveChecks: routes.length * 4, checked: ['reading quiz', 'incorrect answer feedback', 'progress persistence', 'bookmarks', 'word search', 'backup export', 'backup merge', 'malformed backup protection', 'flashcard review', 'CSP', 'mobile and desktop layout'], screenshots: ['artifacts/preview-mobile.png', 'artifacts/preview-desktop.png'] }, null, 2));
    await context.close();
  } finally { if (browser) await browser.close(); await new Promise(resolve => server.close(resolve)); }
})().catch(error => { console.error(error); process.exitCode = 1; });
