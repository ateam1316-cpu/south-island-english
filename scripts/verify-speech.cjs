// Browser interaction tests with a controlled speech engine. Does not generate audio.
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
  const mime = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8' };
  const headerFile = await fs.readFile(path.join(site, '_headers'), 'utf8');
  const headers = Object.fromEntries(headerFile.split('\n').filter(line => /^  \S/.test(line)).map(line => { const at = line.indexOf(':'); return [line.slice(0, at).trim(), line.slice(at + 1).trim()]; }));
  const server = http.createServer(async (req, res) => {
    try {
      const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
      const file = path.resolve(site, `.${pathname === '/' ? '/index.html' : pathname}`);
      if (!file.startsWith(`${site}${path.sep}`)) { res.writeHead(403); res.end(); return; }
      res.writeHead(200, { ...headers, 'Content-Type': mime[path.extname(file)] || 'text/plain' }); res.end(await fs.readFile(file));
    } catch { res.end(); }
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  let browser;
  try {
    browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
    const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
    await context.addInitScript(() => {
      const engine = new EventTarget();
      const mock = { voices: [], calls: [], utterances: [], cancels: 0, throwLookup: false };
      engine.getVoices = () => { if (mock.throwLookup) throw new Error('Lookup unavailable'); return mock.voices; };
      engine.speak = utterance => { mock.utterances.push(utterance); mock.calls.push({ text: utterance.text, rate: utterance.rate, voice: utterance.voice }); utterance.onstart?.(); };
      engine.cancel = () => { mock.cancels++; mock.utterances.at(-1)?.onerror?.({ error: 'interrupted' }); };
      mock.setVoices = (voices, emit = true) => { mock.voices = voices; if (emit) engine.dispatchEvent(new Event('voiceschanged')); };
      mock.end = index => mock.utterances[index]?.onend?.();
      mock.fail = error => mock.utterances.at(-1)?.onerror?.({ error });
      Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: engine });
      Object.defineProperty(window, 'SpeechSynthesisUtterance', { configurable: true, value: class { constructor(text) { this.text = text; } } });
      window.speechMock = mock;
    });
    const page = await context.newPage();
    const requests = [];
    const errors = [];
    page.on('request', req => requests.push(req.url()));
    page.on('pageerror', error => errors.push(error.message));
    const voices = [
      { voiceURI: 'remote-nz', name: 'Cloud NZ', lang: 'en-NZ', localService: false },
      { voiceURI: 'unknown', name: 'Unknown English', lang: 'en-GB' },
      { voiceURI: 'local-zh', name: 'Local Chinese', lang: 'zh-TW', localService: true },
      { voiceURI: 'local-us', name: 'Local US', lang: 'en-US', localService: true },
      { voiceURI: 'local-nz', name: 'Local NZ', lang: 'en-NZ', localService: true }
    ];
    const supplyVoices = () => page.evaluate(v => speechMock.setVoices(v), voices);
    const calls = () => page.evaluate(() => speechMock.calls);
    const wordButton = () => page.locator('.vocab').first().getByRole('button', { name: '朗讀單字：declare', exact: true });
    const exampleButton = () => page.getByRole('button', { name: '朗讀例句：I need to declare some food.', exact: true });
    const repeatButton = () => page.locator('.vocab').first().getByRole('button', { name: '重播：declare', exact: true });

    await page.goto(`${base}/#words`);
    assert(await wordButton().isDisabled());
    assert.equal((await calls()).length, 0);
    await supplyVoices();
    assert(await wordButton().isEnabled());
    assert(await repeatButton().isDisabled());
    assert.deepEqual(await page.locator('[data-speech-voice] option').allTextContents(), ['Local NZ · en-NZ · 本機', 'Local US · en-US · 本機']);
    assert.equal((await calls()).length, 0, 'Voice discovery must not autoplay');
    await wordButton().click();
    assert.deepEqual((await calls()).at(-1), { text: 'declare', rate: 1, voice: voices[4] });
    assert(await repeatButton().isEnabled());
    assert(await page.locator('.vocab').filter({has:page.locator('[data-id="8:0"]')}).getByRole('button', { name: '重播：bond', exact: true }).isDisabled());
    await page.getByRole('button', { name: '慢速 0.75×' }).click();
    await repeatButton().click();
    assert.equal((await calls()).at(-1).rate, 0.75);
    await exampleButton().click();
    assert.equal((await calls()).at(-1).text, 'I need to declare some food.');
    await repeatButton().click();
    assert.equal((await calls()).at(-1).text, 'I need to declare some food.');
    await page.evaluate(() => speechMock.end(0)); // A cancelled older utterance must not finish a newer one.
    assert(await page.getByRole('button', { name: '停止朗讀' }).isEnabled());
    await page.getByRole('button', { name: '停止朗讀' }).click();
    assert(await page.getByRole('button', { name: '停止朗讀' }).isDisabled());
    await page.locator('[data-speech-voice]').selectOption({ label: 'Local US · en-US · 本機' });
    await wordButton().click();
    assert.equal((await calls()).at(-1).voice.voiceURI, 'local-us');
    await page.reload(); await supplyVoices();
    assert.equal(await page.locator('[data-speech-rate="0.75"]').getAttribute('aria-pressed'), 'true');
    assert.equal(await page.locator('[data-speech-voice] option:checked').textContent(), 'Local US · en-US · 本機');
    assert(await repeatButton().isDisabled());
    for (const rate of [1.1, 1.25]) {
      await page.getByRole('button', { name: `加速 ${rate}×`, exact: true }).click();
      await wordButton().click();
      assert.equal((await calls()).at(-1).rate, rate);
      await exampleButton().click();
      assert.equal((await calls()).at(-1).rate, rate);
      await repeatButton().click();
      assert.equal((await calls()).at(-1).rate, rate);
      assert.equal((await calls()).at(-1).text, 'I need to declare some food.');
    }
    await page.reload(); await supplyVoices();
    assert.equal(await page.locator('[data-speech-rate="1.25"]').getAttribute('aria-pressed'), 'true');
    await wordButton().click(); await page.evaluate(() => speechMock.fail('not-allowed'));
    assert.match(await page.locator('[data-speech-status]').textContent(), /尚未獲准/);
    assert(await page.getByRole('button', { name: '停止朗讀' }).isDisabled());

    // Revalidate voices at the instant of playback, even if voiceschanged was never fired.
    const countBeforeRemoval = (await calls()).length;
    await page.evaluate(v => speechMock.setVoices(v, false), [voices[0]]);
    await wordButton().click();
    assert.equal((await calls()).length, countBeforeRemoval);
    assert(await wordButton().isDisabled());
    await supplyVoices();
    await wordButton().click();
    await page.getByRole('link', { name: '旅途', exact: true }).click();
    await page.getByRole('heading', { name: '旅途中，快速找到一句話。', exact: true }).waitFor();
    assert(await page.getByRole('button', { name: '停止朗讀' }).isDisabled());
    assert.doesNotMatch(await page.locator('[data-speech-status]').textContent(), /正在朗讀/);
    await page.getByRole('button', { name: '朗讀例句：Has the departure gate changed?', exact: true }).click();
    assert.equal((await calls()).at(-1).text, 'Has the departure gate changed?');
    await page.evaluate(() => window.dispatchEvent(new Event('pagehide')));
    assert(await page.getByRole('button', { name: '停止朗讀' }).isDisabled());

    await page.goto(`${base}/#lesson-8`); await supplyVoices();
    await page.getByRole('button', { name: '朗讀例句：How much is the bond?', exact: true }).click();
    assert.equal((await calls()).at(-1).text, 'How much is the bond?');
    await page.getByRole('button', { name: /^朗讀短文：/ }).click();
    assert.match((await calls()).at(-1).text, /^This car uses unleaded petrol\./);
    const clip = page.locator('.listening').first();
    await clip.locator('summary').first().click();
    await clip.locator('[data-speech-action=play]').click();
    await clip.locator('[data-speech-action=repeat]').click();
    const audio = (await calls()).slice(-2);
    assert.match(audio[0].text, /^We’ve already noted/);
    assert.equal(audio[1].text, audio[0].text);
    assert.equal(await clip.locator('details').getAttribute('open'), null);
    await page.goto(`${base}/#roadmap`); await supplyVoices();
    await page.getByText('轉機・找航廈、確認行李、轉機時間與錯過航班', { exact: true }).click();
    await page.getByRole('button', { name: '朗讀單字：connecting flight', exact: true }).click();
    assert.equal((await calls()).at(-1).text, 'connecting flight');
    for (const width of [320, 390, 768, 1280]) {
      await page.setViewportSize({ width, height: 844 });
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `Expanded priority overflow at ${width}`);
    }
    await page.goto(`${base}/#words`); await supplyVoices();
    await page.setViewportSize({ width: 390, height: 844 });
    await page.locator('.speech-panel').screenshot({ path: path.join(artifacts, 'speech-settings-mobile.png') });
    await page.locator('.vocab').first().evaluate(el => el.scrollIntoView({ block: 'start' }));
    await page.locator('.vocab').first().screenshot({ path: path.join(artifacts, 'speech-card-mobile.png') });
    assert.equal(requests.filter(url => !url.startsWith(base)).length, 0, 'Speech controls must not send web requests');
    assert((await calls()).every(call => call.voice.localService === true));
    assert.deepEqual(errors, []);

    // Missing API, remote-only, and failing voice lookup are all safe unavailable states.
    await page.evaluate(v => speechMock.setVoices(v), [voices[0], voices[1], voices[2]]);
    assert(await wordButton().isDisabled());
    await page.evaluate(() => { speechMock.throwLookup = true; LocalSpeech.refresh(); });
    assert(await wordButton().isDisabled());
    const unsupported = await browser.newContext();
    await unsupported.addInitScript(() => Object.defineProperty(window, 'speechSynthesis', { value: undefined }));
    const unsupportedPage = await unsupported.newPage();
    await unsupportedPage.goto(`${base}/#words`);
    assert(await unsupportedPage.locator('.vocab').first().getByRole('button', { name: '朗讀單字：declare', exact: true }).isDisabled());
    assert.match(await unsupportedPage.locator('[data-speech-status]').textContent(), /請用 iPhone Safari/);
    await unsupported.close(); await context.close();
    const result = { status: 'PASS', engine: 'controlled browser mock; no real iPhone audio test', checks: ['word and example playback', '0.75x and 1x speed', 'per-card replay', 'stop and rapid-click race handling', 'local English voices only', 'remote and unknown voices rejected', 'voice and speed preference persistence', 'delayed voice discovery without autoplay', 'voice removal before playback', 'playback error handling', 'navigation and pagehide cancellation', 'lesson, trip and priority vocabulary integration', 'mobile layout', 'zero external requests', 'missing API and voice lookup failure'] };
    await fs.writeFile(path.join(artifacts, 'speech-verification.json'), JSON.stringify(result, null, 2));
    console.log(JSON.stringify(result, null, 2));
  } finally { if (browser) await browser.close(); await new Promise(resolve => server.close(resolve)); }
})().catch(error => { console.error(error); process.exitCode = 1; });
