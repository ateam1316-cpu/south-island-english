(() => {
  'use strict';
  const course = window.SOUTH_ISLAND_COURSE;
  const speech = window.LocalSpeech;
  const main = document.querySelector('#main');
  const STORAGE_KEY = 'south-island-english-prototype-v1';
  const INTERVALS = [1, 3, 7, 14, 30];
  const words = course.lessons.flatMap(l => l.words.map((w, i) => ({ ...w, id: `${l.day}:${i}`, day: l.day })));
  const pageSize = 64;
  let visibleWords = pageSize;
  const isReview = day => day > 84 || day % 7 === 0;
  const nextLesson = () => course.lessons.find(l => !state.completed.includes(l.day));
  const wordIds = new Set(words.map(w => w.id));
  const lessonDays = new Set(course.lessons.map(l => l.day));
  const fresh = () => ({ version: 1, completed: [], starred: [], reviews: {} });
  let storageAvailable = true;
  let state = fresh();
  let reviewQueue = [];
  let reviewCount = 0;
  let reviewTotal = 0;
  let wordQuery = '';
  let onlyStarred = false;
  let toastTimer;

  const esc = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const dateKey = date => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  const todayKey = () => dateKey(new Date());
  function futureDate(days) { const d = new Date(); d.setDate(d.getDate() + days); return dateKey(d); }
  function normalize(input) {
    if (!input || input.version !== 1 || !Array.isArray(input.completed) || !Array.isArray(input.starred) || !input.reviews || typeof input.reviews !== 'object' || Array.isArray(input.reviews)) throw new Error('不是本課程的有效備份檔。');
    const clean = fresh();
    clean.completed = [...new Set(input.completed.filter(d => lessonDays.has(d)))];
    clean.starred = [...new Set(input.starred.filter(id => wordIds.has(id)))];
    for (const id of wordIds) {
      const entry = input.reviews[id];
      if (entry && Number.isInteger(entry.level) && entry.level >= 0 && entry.level <= 5 && /^\d{4}-\d{2}-\d{2}$/.test(entry.due) && Number.isFinite(entry.updated)) {
        const parts = entry.due.split('-').map(Number);
        const parsed = new Date(parts[0], parts[1] - 1, parts[2]);
        if (dateKey(parsed) === entry.due) clean.reviews[id] = { level: entry.level, due: entry.due, updated: entry.updated };
      }
    }
    return clean;
  }
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) state = normalize(JSON.parse(saved));
  } catch { storageAvailable = false; }
  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); storageAvailable = true; }
    catch { storageAvailable = false; toast('瀏覽器無法儲存進度，請使用「匯出備份」。'); }
  }
  function toast(message) {
    const el = document.querySelector('#toast');
    el.textContent = message; el.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(() => { el.hidden = true; }, 4200);
  }
  const dueWords = () => words.filter(w => state.reviews[w.id] && state.reviews[w.id].due <= todayKey());
  const mount = html => { speech.stop(true); main.innerHTML = html; syncSpeechUi(); };
  const lessonLink = l => `<a class="text-btn" href="#lesson-${l.day}">練習這一課 ↗</a>`;
  const sourceLink = (url, title) => `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(title)} ↗</a>`;
  const heading = (en, title, desc) => `<div class="page-heading"><div class="eyebrow">${en}</div><h1>${title}</h1><p>${desc}</p></div>`;

  function speechPanel() {
    return `<section class="speech-panel" aria-label="手機本機朗讀設定"><div class="speech-panel-title"><h2>手機本機朗讀</h2><span class="pill">免語音 API 費</span></div><label class="speech-voice-label" for="speech-voice">英語音色<select id="speech-voice" data-speech-voice></select></label><div class="speech-settings" role="group" aria-label="朗讀速度">${speech.snapshot().rates.map(r => `<button type="button" data-speech-rate="${r.value}" aria-pressed="${r.value === speech.snapshot().rate}">${esc(r.label)}</button>`).join('')}<button type="button" data-speech-stop disabled>停止朗讀</button></div><p class="speech-status" data-speech-status role="status" aria-live="polite"></p><details class="speech-help"><summary>iPhone 沒有聲音？查看設定方式</summary><p>請用 Safari 開啟，確認手機媒體音量，再到「設定 → 輔助使用 → 閱讀與朗讀（或語音內容）→ 聲音」選取並下載英語音色。回來後點「重新偵測音色」。Safari 實際可用音色以此處清單為準。</p><p>沒有可用的本機英語音色時，請先完成設定；網站不會改用雲端語音。切換頁面或離開網站時會停止朗讀。離線與紐西蘭口音需在手機上確認。</p><button type="button" class="text-btn" data-speech-refresh>重新偵測音色</button></details></section>`;
  }
  function speechButtons(key, text, example = '', textLabel = '單字', title = text) {
    const label = `${title.length > 70 ? `${title.slice(0, 67)}…` : title}・${textLabel}`;
    const actionLabel = textLabel.startsWith('朗讀') ? textLabel : `朗讀${textLabel}`;
    return `<div class="speech-buttons" role="group" aria-label="${esc(title)} 的朗讀"><button type="button" data-speech-action="play" data-speech-key="${esc(key)}" data-speech-text="${esc(text)}" data-speech-label="${esc(label)}" aria-label="${esc(actionLabel)}：${esc(title)}" disabled><span aria-hidden="true">▷</span> ${textLabel}</button>${example ? `<button type="button" data-speech-action="play" data-speech-key="${esc(key)}" data-speech-text="${esc(example)}" data-speech-label="${esc(title)}・例句" aria-label="朗讀例句：${esc(example)}" disabled><span aria-hidden="true">▷</span> 例句</button>` : ''}<button type="button" data-speech-action="repeat" data-speech-key="${esc(key)}" aria-label="重播：${esc(title)}" disabled>↻ 重播</button></div>`;
  }
  function syncSpeechUi() {
    const info = speech.snapshot();
    for (const select of main.querySelectorAll('[data-speech-voice]')) {
      const signature = JSON.stringify(info.voices);
      if (select.dataset.voices !== signature) {
        select.innerHTML = info.voices.length ? info.voices.map(v => `<option value="${esc(v.key)}">${esc(v.name)} · ${esc(v.lang)} · 本機</option>`).join('') : '<option value="">尚無本機英語音色</option>';
        select.dataset.voices = signature;
      }
      select.disabled = !info.available; select.value = info.selected;
    }
    for (const el of main.querySelectorAll('[data-speech-status]')) el.textContent = info.message;
    for (const button of main.querySelectorAll('[data-speech-rate]')) button.setAttribute('aria-pressed', String(Number(button.dataset.speechRate) === info.rate));
    for (const button of main.querySelectorAll('[data-speech-stop]')) button.disabled = !info.active;
    for (const button of main.querySelectorAll('[data-speech-action]')) button.disabled = !info.available || (button.dataset.speechAction === 'repeat' && !speech.hasHistory(button.dataset.speechKey));
  }
  window.addEventListener('local-speech-change', syncSpeechUi);
  main.addEventListener('click', event => {
    const button = event.target.closest('button'); if (!button) return;
    if (button.hasAttribute('data-speech-rate')) speech.setRate(Number(button.dataset.speechRate));
    else if (button.hasAttribute('data-speech-stop')) speech.stop();
    else if (button.hasAttribute('data-speech-refresh')) speech.refresh();
    else if (button.dataset.speechAction === 'play') speech.play(button.dataset.speechKey, button.dataset.speechText, button.dataset.speechLabel);
    else if (button.dataset.speechAction === 'repeat') speech.repeat(button.dataset.speechKey);
  });
  main.addEventListener('change', event => { if (event.target.matches('[data-speech-voice]')) speech.setVoice(event.target.value); });

  function renderToday() {
    const due = dueWords().length;
    const current = nextLesson() || course.lessons[0];
    const day = current.day;
    mount(`
      <section class="hero" aria-labelledby="hero-title">
        <div class="hero-copy"><span class="pill warm"><span class="tiny-dot"></span>APRIL · SOUTH ISLAND</span><h1 id="hero-title">把十分鐘，<br>留給四月的南島。</h1><p>從租車櫃檯到湖邊步道，<br>每天練一點，讓旅途多一點自在。</p><a class="primary hero-start" href="#lesson-${day}">${nextLesson() ? `開始第 ${day} 天` : '全課讀完・從頭複習'} →</a></div>
        <div class="hero-art" aria-hidden="true"><svg viewBox="0 0 500 300" preserveAspectRatio="xMidYMax slice"><circle cx="362" cy="75" r="27" fill="#d9ad69"/><path d="m-30 240 115-128 80 84 89-143 127 154 72-66 82 101Z" fill="#a5b4a2"/><path d="m125 231 129-178 127 154-77-55-31 18-25-37-41 45Z" fill="#dce1d2"/><path d="m173 176 81-123 61 74-36-10-26 28-24-9Z" fill="#f5f4e9"/><path d="m-30 249 99-88 108 79 105-48 90 43 85-64 78 91Z" fill="#5e8171"/><path d="M0 258q100-36 233-9t267-3v54H0Z" fill="#8db4a8"/><path d="M0 281q126-26 249-3t251-9" fill="none" stroke="#d1ded1" stroke-width="2"/><path d="M0 253q68-38 134-24t101 71H0Z" fill="#365e4b"/><path d="M36 240q6-39 13-54 2 31-1 54m20-4q5-32 18-42-3 23-5 40" stroke="#b58c51" fill="none" stroke-width="5"/><path d="M432 280v-58m-14 10 14-32 16 32Zm-7 17 21-37 23 37Z" fill="#315849" stroke="#315849" stroke-width="3"/></svg><span class="art-label">A LITTLE PRACTICE. A LITTLE MORE FREEDOM.</span></div>
      </section>
      <div class="section-top"><div><h2>今天，先練一個情境</h2><p>手機打開就開始，中文輔助隨時展開。</p></div><span class="small muted">每日規劃 10 分鐘</span></div>
      <div class="layout">
        <section class="card today-card" aria-labelledby="today-title"><div class="card-top"><span class="eyebrow">DAY ${String(day).padStart(2, '0')} / 90</span><span class="pill">${isReview(day) ? '情境複習' : '聽讀練習'}</span></div><h2 class="lesson-title" id="today-title">${esc(current.title)}</h2><p class="english-subtitle" lang="en">${esc(current.subtitle)}</p><p class="lesson-desc">${esc(current.goal)}</p><div class="word-chips">${current.words.map(w => `<span lang="en">${esc(w.term)}</span>`).join('')}</div><a class="primary wide" href="#lesson-${day}">進入第 ${day} 天 <span aria-hidden="true">→</span></a><p class="sample-note">每課 8 個詞、3 篇聽力測驗，支援本機慢速朗讀與重播。</p><div class="stats"><div class="stat"><strong>90</strong><span>天課程</span></div><div class="stat"><strong>720</strong><span>張情境詞卡</span></div><div class="stat"><strong>270</strong><span>篇聽力練習</span></div></div><p class="stats-note">已完成 ${state.completed.length} / 90 天閱讀・<a href="#roadmap">查看全部課程</a></p></section>
        <aside class="side-stack"><section class="card"><span class="eyebrow">YOUR DAILY ROUTINE</span><h3>十分鐘，先練一篇</h3><ol class="daily-steps"><li><span class="step-number">1</span>回想舊單字<time>2 分鐘</time></li><li><span class="step-number">2</span>8 個情境詞<time>2 分鐘</time></li><li><span class="step-number">3</span>選一篇聽力作答<time>3 分鐘</time></li><li><span class="step-number">4</span>短文找關鍵資訊<time>2 分鐘</time></li><li><span class="step-number">5</span>一句話說出需求<time>1 分鐘</time></li></ol></section><section class="card accent-card"><span class="eyebrow">A SMALL STEP</span><h3>${due ? `今天有 ${due} 個詞可以複習` : '先開始，比一次學很多更重要'}</h3><p>${due ? '每輪最多 8 個詞，先照顧容易忘記的部分。' : '每週 6 天新情境、1 天複習。漏學時先接續，不必加倍補課。'}</p>${due ? '<button class="text-btn" data-action="review-due">開始複習 →</button>' : '<a class="text-btn" href="#roadmap">看看 90 天安排 →</a>'}</section></aside>
      </div>
      <div class="section-top"><div><h2>三個旅途情境，隨時練</h2><p>每課 3 篇聽力短文、6 題。每次選一篇，還有時間再加練。</p></div></div>
      <div class="sample-grid">${course.lessons.filter(l => [1, 8, 43].includes(l.day)).map(l => `<article class="card sample-card"><span class="eyebrow">DAY ${String(l.day).padStart(2, '0')}</span><h3>${esc(l.title)}</h3><p>${esc(l.goal)}</p>${lessonLink(l)}</article>`).join('')}</div>
    `);
    if (!storageAvailable) main.insertAdjacentHTML('afterbegin', '<p class="notice">此瀏覽器目前無法讀取進度。你仍可試用，並使用單字頁的匯出備份功能。</p>');
  }

  function renderRoadmap() {
    mount(`${heading('90 DAYS, ONE JOURNEY', '三個月，一段一段準備好。', '12 週 × 每週 6 堂新課與 1 堂複習，再加 6 天總演練。共 72 堂新課、18 天複習與演練。')}
      ${speechPanel()}
      <section class="card communication-priorities"><h2>單字優先用在需要開口的時候</h2><p class="lesson-desc">登機、轉機、住宿、租車與購物是加強重點。每課練「聽懂對方 → 回答 → 主動追問」；以下為編課重點與原創對話示例，可在這裡加練。</p>${course.communicationPriorities.map((p, pi) => `<details class="translation-detail"><summary>${esc(p.title)}・${esc(p.focus)}</summary><div class="priority-vocabulary">${p.terms.map((t, ti) => `<div class="priority-term"><strong lang="en">${esc(t[0])}</strong><p>${esc(t[1])}</p>${speechButtons(`priority-${pi}-${ti}`, t[0])}</div>`).join('')}</div><div class="phrase"><small>對方可能會說</small><strong lang="en">${esc(p.staffLine)}</strong><p>${esc(p.staffZh)}</p>${speechButtons(`staff-${pi}`, p.staffLine, '', '例句')}<small>你可以接著問</small><strong lang="en">${esc(p.reply)}</strong><p>${esc(p.replyZh)}</p>${speechButtons(`reply-${pi}`, p.reply, '', '例句')}</div></details>`).join('')}<p class="sample-note">約 80% 的新情境以人際溝通為主。航空、租車與退換貨對話均為語言練習，實際規定依業者確認。</p></section>
      <div class="progress-summary"><strong>${state.completed.length} / 90</strong><p>閱讀完成天數<br><span class="muted">閱讀兩題全對會記錄進度。聽力可自由重練。</span></p></div>
      <div class="week-list">${course.weeks.map((week, wi) => `<details class="week" ${wi === Math.floor(((nextLesson()?.day || 1) - 1) / 7) ? 'open' : ''}><summary><span class="week-num">W${String(wi + 1).padStart(2, '0')}</span><div><h3>${esc(week.title)}</h3><p>${esc(week.focus)}</p></div></summary><ol>${week.days.map((title, di) => { const day = wi * 7 + di + 1; return `<li><span class="day-num">D${String(day).padStart(2, '0')}</span><span>${esc(title)}</span>${lessonDays.has(day) ? `<a class="text-btn day-tag" href="#lesson-${day}">${state.completed.includes(day) ? '已讀・再練' : '練習 ↗'}</a>` : `<span class="day-tag">${di === 6 ? '複習規劃' : '課程規劃'}</span>`}</li>`; }).join('')}</ol></details>`).join('')}
      <details class="week final" ${nextLesson()?.day >= 85 ? 'open' : ''}><summary><span class="week-num">D85–90</span><div><h3>出發前總演練</h3><p>把舊單字帶進新情境，回到自己的弱點。</p></div></summary><ol>${course.finalDays.map((title, i) => `<li><span class="day-num">D${85 + i}</span><span>${esc(title)}</span><a class="text-btn day-tag" href="#lesson-${85 + i}">${state.completed.includes(85 + i) ? '已讀・再練' : '練習 ↗'}</a></li>`).join('')}</ol></details></div>
      <p class="notice">首頁接續第一堂尚未完成的閱讀。每週複習與最後六天總演練使用舊詞，搭配新的例句與聽力。</p>`);
  }

  function renderWords() {
    mount(`${heading('WORDS FOR THE WAY', '把用得上的英文留下來。', `目前收錄 ${course.lessons.length} 天課程的 ${words.length} 個詞。單字與例句可分別朗讀；重播會播放這張卡片上次選的內容，套用目前速度。`)}
      ${speechPanel()}
      <div class="word-toolbar"><label class="search-input" for="word-search" hidden>搜尋單字或中文</label><input class="search-input" id="word-search" type="search" placeholder="搜尋單字或中文意思…" value="${esc(wordQuery)}" aria-label="搜尋單字或中文意思"><button class="secondary" data-action="filter-stars" aria-pressed="${onlyStarred}">${onlyStarred ? '★ 只看收藏' : '☆ 全部單字'}</button><button class="secondary" data-action="review-all">抽認卡練習 →</button></div><div class="word-grid" id="word-grid"></div><button class="secondary wide" id="more-words" data-action="more-words">顯示更多單字</button>
      <div class="backup"><button class="text-btn" data-action="export">匯出學習備份</button><button class="text-btn" data-action="import">匯入並合併備份</button><input type="file" id="backup-file" accept=".json,application/json" hidden><small>清除網站資料、使用無痕模式或更換瀏覽器，可能無法保留進度。手機與電腦以備份檔手動合併。</small></div>`);
    renderWordGrid();
  }
  function renderWordGrid() {
    const query = wordQuery.trim().toLowerCase();
    const found = words.filter(w => (!onlyStarred || state.starred.includes(w.id)) && (!query || `${w.term} ${w.meaning}`.toLowerCase().includes(query)));
    document.querySelector('#more-words').hidden = found.length <= visibleWords;
    document.querySelector('#word-grid').innerHTML = found.length ? found.slice(0, visibleWords).map(w => `<article class="card vocab"><div class="vocab-header"><div><span class="eyebrow">DAY ${String(w.day).padStart(2, '0')}</span><h3 lang="en">${esc(w.term)}</h3></div><button class="bookmark" aria-pressed="${state.starred.includes(w.id)}" aria-label="${state.starred.includes(w.id) ? '取消收藏' : '收藏'} ${esc(w.term)}" data-action="star" data-id="${w.id}">${state.starred.includes(w.id) ? '★' : '☆'}</button></div><p>${esc(w.meaning)}</p><p class="example" lang="en">${esc(w.example)}</p><p class="translation">${esc(w.translation)}</p>${speechButtons(w.id, w.term, w.example)}${state.reviews[w.id] ? `<p class="small">下次複習：${state.reviews[w.id].due}</p>` : ''}</article>`).join('') : '<p class="empty">目前沒有符合的單字。</p>';
    syncSpeechUi();
  }

  function renderLesson(day) {
    const l = course.lessons.find(item => item.day === day);
    if (!l) { location.hash = '#roadmap'; return; }
    mount(`<article class="lesson-container"><div class="lesson-head"><a class="text-btn back" href="#today">← 回到今天</a><div class="eyebrow">DAY ${String(day).padStart(2, '0')} · ${esc(l.setting)}</div><h1>${esc(l.title)}</h1><p lang="en">${esc(l.subtitle)}</p><p>${esc(l.goal)}</p><button class="text-btn" data-action="jump-listening">直接練聽力 ↓</button></div>
      ${speechPanel()}
      <section class="card lesson-section"><h2>01 ${isReview(day) ? '複習詞卡' : '情境新詞'} <span>${l.words.length} 個詞・點卡片看中文</span></h2><div class="lesson-vocab">${l.words.map((w, i) => `<div class="lesson-word"><button class="flashcard" data-action="flip" aria-expanded="false" aria-controls="meaning-${i}"><strong lang="en">${esc(w.term)}</strong><span class="reveal">點一下，確認意思</span><span class="meaning" id="meaning-${i}" hidden>${esc(w.meaning)}</span></button><p class="lesson-example" lang="en">${esc(w.example)}</p>${speechButtons(`${day}:${i}`, w.term, w.example)}</div>`).join('')}</div></section>
      <section id="listening" tabindex="-1" class="card lesson-section"><h2>02 短文聽力測驗 <span>${l.listening.length} 篇・每篇 2 題</span></h2>
        <p class="small muted">選一篇，先看問題再播放。沒有本機音色時可展開原文練閱讀。以下均為模擬情境，分數只保留到離開本課為止。</p>
        <div class="speech-settings" role="group" aria-label="聽力播放控制">
          <button type="button" data-speech-rate="0.75">慢聽</button>
          <button type="button" data-speech-rate="1">原速</button>
          <button type="button" data-speech-stop disabled>停止播放</button>
        </div>
        ${l.listening.map((clip, index) => `<details class="translation-detail listening">
          <summary>${index + 1} · ${esc(clip.title)} <span class="pill">未作答</span></summary>
          ${speechButtons(`listen-${day}-${index}`, clip.passage, '', '播放短文', clip.title)}
          <details class="translation-detail"><summary>查看英文原文與中文對照</summary><p class="passage" lang="en">${esc(clip.passage)}</p><p>${esc(clip.translation)}</p></details>
          <form data-day="${day}" data-clip="${index}">${quizFields(clip.questions, 'listen' + index)}</form>
        </details>`).join('')}
      </section>
      <section class="card lesson-section"><h2>03 讀懂旅途資訊 <span>原創練習短文</span></h2>${speechButtons(`passage-${day}`, l.passage, '', '朗讀短文')}<p class="passage" lang="en">${esc(l.passage)}</p><details class="translation-detail"><summary>需要提示？展開中文對照</summary><p>${esc(l.translation)}</p></details><div class="phrase"><strong lang="en">${esc(l.phrase)}</strong><p>${esc(l.phraseZh)}</p>${speechButtons(`phrase-${day}`, l.phrase, '', '例句')}</div></section>
      <section class="card lesson-section" id="quiz-section"><h2>04 找出關鍵資訊 <span>2 題閱讀理解</span></h2><form id="lesson-quiz" data-day="${day}">${quizFields(l.questions)}</form></section>
      <a class="text-btn" href="#roadmap">查看 90 天課表 →</a>${day === 90 ? `<section class="card lesson-section"><h2>05 我的出發前複習</h2><p>挑三個容易忘的詞，各說一句旅途中用得到的英文。</p><button class="secondary" data-action="review-stars">練習收藏的詞卡</button></section>` : ''}<div class="lesson-source">${esc(l.note)}<br>${l.source ? sourceLink(l.source.url, l.source.title) : ''}</div></article>`);
  }

  function quizFields(questions, prefix = '') {
    return `${questions.map((q, qi) => `<fieldset class="quiz-item"><legend>${qi + 1}. ${esc(q.prompt)}</legend>${q.options.map((opt, oi) => `<label class="quiz-option"><input type="radio" name="${prefix}q${qi}" value="${oi}" required><span>${esc(opt)}</span></label>`).join('')}<div data-feedback="${qi}" hidden></div></fieldset>`).join('')}<button class="primary wide" type="submit">核對答案 →</button><div class="quiz-result" aria-live="polite"></div>`;
  }

  function gradeQuiz(form) {
    const l = course.lessons.find(item => item.day === Number(form.dataset.day));
    if (!l || form.dataset.graded) return;
    const clip = l.listening[form.dataset.clip];
    const questions = (clip || l).questions;
    const selected = Array.from(form.querySelectorAll('fieldset'), field => field.querySelector('input:checked'));
    if (selected.some(item => !item)) { toast('請先回答兩題，再核對答案。'); return; }
    form.dataset.graded = 'yes';
    let correct = 0;
    questions.forEach((q, i) => {
      const ok = Number(selected[i].value) === q.answer;
      if (ok) correct++;
      const feedback = form.querySelector(`[data-feedback="${i}"]`);
      feedback.hidden = false;
      feedback.className = `feedback ${ok ? '' : 'incorrect'}`;
      feedback.innerHTML = `<strong>${ok ? '答對了' : `再看一下，答案是「${esc(q.options[q.answer])}」`}</strong><blockquote lang="en">${esc(q.evidence)}</blockquote><p>${esc(q.explanation)}</p>`;
    });
    for (const input of form.querySelectorAll('input')) input.disabled = true;
    form.querySelector('[type=submit]').hidden = true;
    const score = `${correct} / ${questions.length}`;
    const passed = correct === questions.length;
    const result = form.querySelector('.quiz-result');
    if (clip) {
      form.closest('.listening').querySelector('.pill').textContent = score;
      result.innerHTML = `<div class="completion"><h3>${score} 題答對</h3><p>${passed ? '再聽一次，試著跟讀關鍵句。' : '對照上方的關鍵句，再聽一次。'}</p></div><button type="button" class="secondary wide" data-action="retry">重練這篇</button>`;
      return;
    }
    if (passed) {
      if (!state.completed.includes(l.day)) state.completed.push(l.day);
      l.words.forEach((w, i) => { const id = `${l.day}:${i}`; if (!state.reviews[id]) state.reviews[id] = { level: 0, due: futureDate(1), updated: Date.now() }; });
      save();
    }
    result.innerHTML = `<div class="completion"><h3>${score} 題答對${passed ? '・閱讀完成' : ''}</h3><p>${passed ? '把本課句型說一次，再回想意思。本課 8 個詞已加入複習；這個紀錄僅代表閱讀完成。' : '先從上面的原文線索找答案，再試一次。'}</p>${passed ? `<a class="text-btn" href="${l.day < 90 ? `#lesson-${l.day + 1}` : '#roadmap'}">${l.day < 90 ? '前往下一課' : '查看學習進度'} →</a>` : ''}</div><button type="button" class="secondary wide" data-action="retry" data-day="${l.day}">再練一次</button>`;
  }

  function startReview(dueOnly, pool = words) {
    const source = dueOnly ? dueWords() : pool;
    reviewQueue = [...source].sort((a, b) => (state.reviews[a.id]?.due || '0000').localeCompare(state.reviews[b.id]?.due || '0000')).slice(0, 8);
    reviewTotal = reviewQueue.length; reviewCount = 0;
    if (location.hash === '#review') renderReview(); else location.hash = '#review';
  }
  function renderReview() {
    const w = reviewQueue[0];
    if (!w) {
      mount(`${heading('A LITTLE REPETITION', reviewCount ? '這一輪複習好了。' : '目前沒有待複習的詞。', reviewCount ? `練習了 ${reviewCount} 個詞，日期已儲存。「記得」與「需再練」是自我評估，不代表已熟練。` : '可以回到單字頁，主動練一輪抽認卡。')}<a class="primary" href="#words">回到單字 →</a>`);
      return;
    }
    mount(`${heading('A LITTLE REPETITION', '先回想，再翻卡。', '每輪最多 8 個詞；依自評安排 1、3、7、14、30 天後複習。第一次按「記得」安排在 1 天後。')}${speechPanel()}<div class="card review-card"><span class="eyebrow">${reviewCount + 1} / ${reviewTotal} · DAY ${String(w.day).padStart(2, '0')}</span><h2 lang="en">${esc(w.term)}</h2>${speechButtons(w.id, w.term)}<button class="primary wide" data-action="review-reveal">顯示意思</button><div class="review-answer" hidden><h3>${esc(w.meaning)}</h3><p lang="en">${esc(w.example)}</p><p>${esc(w.translation)}</p>${speechButtons(`review-example-${w.id}`, w.example, '', '例句')}<div class="review-controls"><button class="secondary" data-action="review-rate" data-rating="again">需再練</button><button class="primary" data-action="review-rate" data-rating="known">記得</button></div></div></div>`);
  }

  function renderTrip() {
    mount(`${heading('TAKE IT WITH YOU', '旅途中，快速找到一句話。', '先準備常用的確認句與求助句。天氣、道路與步道資訊，出發當天再到官方網站查詢。')}
      ${speechPanel()}
      <div class="trip-grid"><section class="card"><h2>${course.tripPhrases.length} 句先放口袋</h2><div class="phrase-list">${course.tripPhrases.map((p, i) => `<div class="phrase-entry"><small>${esc(p[0])}</small><strong lang="en">${esc(p[1])}</strong><p>${esc(p[2])}</p>${speechButtons(`trip-${i}`, p[1], '', '例句')}</div>`).join('')}</div></section>
      <aside class="side-stack"><section class="card accent-card"><span class="eyebrow">APRIL REMINDER</span><h3>四月南島，練習保暖與改變計畫</h3><p>把 layers、waterproof、forecast、postpone 放進課程。山區條件會變動，看到的是「練習通知」時，別當成當天預報。</p><a class="text-btn" href="#lesson-43">練習天候這一課 →</a></section><section class="card"><h3>出發前，查最新資訊</h3><a class="resource" href="https://www.journeys.nzta.govt.nz/" target="_blank" rel="noopener noreferrer">NZTA Journey Planner ↗<small>道路封閉、施工與旅途資訊</small></a><a class="resource" href="https://www.doc.govt.nz/parks-and-recreation/know-before-you-go/alerts/" target="_blank" rel="noopener noreferrer">DOC Alerts ↗<small>步道與保育區公告</small></a><a class="resource" href="https://www.metservice.com/" target="_blank" rel="noopener noreferrer">MetService ↗<small>天氣預報與警報</small></a><a class="resource" href="https://www.mpi.govt.nz/bring-send-to-nz/bringing-and-posting-items-to-nz/how-to-declare-items-when-arriving-in-nz" target="_blank" rel="noopener noreferrer">MPI ↗<small>入境物品申報規定</small></a></section><a class="text-btn" href="#plan">網站功能與零費用規劃 →</a></aside></div>`);
  }
  function renderPlan() {
    mount(`${heading('BUILT TO STAY SIMPLE', '每天學習，不增加服務帳單。', '已採用 iPhone 手機本機朗讀。網站只使用本機英語音色，不呼叫付費語音 API；原有網路費不包含在網站服務費中。')}
      <div class="trip-grid"><section class="card"><h2>費用設計</h2><table class="plan-table"><thead><tr><th>項目</th><th>選用方式</th></tr></thead><tbody><tr><td>網站託管</td><td>Cloudflare Pages Free</td></tr><tr><td>網址</td><td>免費 pages.dev 子網域</td></tr><tr><td>單字與題庫</td><td>隨網站存放的靜態檔案</td></tr><tr><td>進度紀錄</td><td>瀏覽器儲存＋JSON 備份</td></tr><tr><td>朗讀方式</td><td>手機本機英語音色</td></tr><tr><td>付費語音 API 呼叫</td><td>0 次</td></tr></tbody></table><p class="sample-note">不需語音訂閱或 API 金鑰。沒有可用的本機英語音色時會提示設定方式，並停止朗讀，不切換至雲端語音。</p></section>
      <section class="card"><h2>原型與正式版</h2><table class="plan-table"><thead><tr><th>功能</th><th>目前狀態</th></tr></thead><tbody><tr><td>手機版畫面與四個入口</td><td>可試用</td></tr><tr><td>90 課閱讀、270 篇聽力與中英對照</td><td>可試用</td></tr><tr><td>單字、例句與課文本機朗讀</td><td>已加入；需 iPhone 實測音色</td></tr><tr><td>慢速、重播與停止</td><td>已加入</td></tr><tr><td>收藏、複習與備份</td><td>可試用</td></tr><tr><td>90 天逐日主題</td><td>可練習</td></tr><tr><td>離線快取與安裝至主畫面</td><td>正式版規劃</td></tr><tr><td>你的 Cloudflare 站台</td><td>已上線・GitHub 自動部署</td></tr></tbody></table><p class="sample-note">朗讀音色依手機可用選項，離線與紐西蘭口音需實測。正式版離線網頁功能仍待完成。</p></section></div>
      <p class="notice">依查核時 Cloudflare 官方政策，這個架構能維持網站服務費 NT$0。正式部署前仍需確認帳號方案，並在平台政策改變時重新檢查。公開網站只放課程，不放護照、訂單或 API 金鑰。</p>
      <p class="small">${sourceLink('https://www.cloudflare.com/products/pages/', 'Cloudflare Pages 免費託管說明')} · ${sourceLink('https://developers.cloudflare.com/pages/platform/limits/', 'Pages 免費方案限制')} · ${sourceLink('https://developers.cloudflare.com/pages/get-started/direct-upload/', 'Direct Upload 部署說明')}</p>`);
  }

  function route() {
    const hash = location.hash.slice(1) || 'today';
    const selected = ['today', 'words', 'roadmap', 'trip'].includes(hash) ? hash : hash === 'plan' ? 'trip' : hash === 'review' ? 'words' : 'today';
    for (const nav of document.querySelectorAll('[data-nav]')) {
      if (nav.dataset.nav === selected) nav.setAttribute('aria-current', 'page'); else nav.removeAttribute('aria-current');
    }
    if (hash === 'words') renderWords();
    else if (hash === 'roadmap') renderRoadmap();
    else if (hash === 'trip') renderTrip();
    else if (hash === 'plan') renderPlan();
    else if (hash === 'review') renderReview();
    else if (/^lesson-\d+$/.test(hash)) renderLesson(Number(hash.split('-')[1]));
    else renderToday();
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', () => { route(); main.focus({ preventScroll: true }); });
  main.addEventListener('submit', event => { if (event.target.matches('form[data-day]')) { event.preventDefault(); gradeQuiz(event.target); } });
  main.addEventListener('input', event => { if (event.target.id === 'word-search') { visibleWords = pageSize; wordQuery = event.target.value; renderWordGrid(); } });
  main.addEventListener('click', event => {
    const button = event.target.closest('[data-action]');
    if (!button) return;
    const action = button.dataset.action;
    if (action === 'more-words') {
      visibleWords += pageSize; renderWordGrid();
    } else if (action === 'jump-listening') {
      const target = document.querySelector('#listening');
      target.focus(); target.scrollIntoView();
    } else if (action === 'flip') {
      const open = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!open)); button.querySelector('.meaning').hidden = open; button.querySelector('.reveal').hidden = !open;
    } else if (action === 'star') {
      const id = button.dataset.id;
      if (!wordIds.has(id)) return;
      if (state.starred.includes(id)) state.starred = state.starred.filter(item => item !== id); else state.starred.push(id);
      save(); renderWordGrid();
    } else if (action === 'filter-stars') {
      onlyStarred = !onlyStarred; button.setAttribute('aria-pressed', String(onlyStarred)); button.textContent = onlyStarred ? '★ 只看收藏' : '☆ 全部單字'; renderWordGrid();
    } else if (action === 'retry') {
      speech.stop(true);
      const form = button.form;
      const lesson = course.lessons.find(l => l.day === Number(form.dataset.day));
      const clip = lesson.listening[form.dataset.clip];
      const section = form.parentElement;
      if (clip) {
        section.querySelector('details').open = false;
        section.querySelector('.pill').textContent = '未作答';
      }
      delete form.dataset.graded;
      form.innerHTML = quizFields((clip || lesson).questions, clip ? 'listen' + form.dataset.clip : '');
      section.scrollIntoView({ block: 'start' });
    } else if (action === 'review-due') startReview(true);
    else if (action === 'review-stars') {
      if (state.starred.length) startReview(false, words.filter(w => state.starred.includes(w.id)));
      else { onlyStarred = false; wordQuery = ''; location.hash = '#words'; }
    } else if (action === 'review-all') {
      const query = wordQuery.trim().toLowerCase();
      const pool = words.filter(w => (!onlyStarred || state.starred.includes(w.id)) && `${w.term} ${w.meaning}`.toLowerCase().includes(query));
      if (pool.length) startReview(false, pool);
      else toast('請先調整搜尋條件或收藏詞卡。');
    }
    else if (action === 'review-reveal') { button.hidden = true; document.querySelector('.review-answer').hidden = false; }
    else if (action === 'review-rate') {
      const w = reviewQueue.shift(); if (!w) return;
      const old = state.reviews[w.id] || { level: 0 };
      const known = button.dataset.rating === 'known';
      const days = known ? INTERVALS[Math.min(old.level, INTERVALS.length - 1)] : 1;
      state.reviews[w.id] = { level: known ? Math.min(old.level + 1, 5) : 0, due: futureDate(days), updated: Date.now() };
      reviewCount++; save(); renderReview();
    } else if (action === 'export') {
      const blob = new Blob([JSON.stringify({ ...state, exportedAt: new Date().toISOString() }, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = `south-island-backup-${todayKey()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(url), 5000); toast('已產生備份檔；請保存下載的 JSON。');
    } else if (action === 'import') document.querySelector('#backup-file').click();
  });
  main.addEventListener('change', async event => {
    if (event.target.id !== 'backup-file') return;
    const file = event.target.files[0]; if (!file) return;
    try {
      if (file.size > 1024 * 1024) throw new Error('檔案太大，請選擇本網站匯出的備份檔。');
      const incoming = normalize(JSON.parse(await file.text()));
      state.completed = [...new Set([...state.completed, ...incoming.completed])];
      state.starred = [...new Set([...state.starred, ...incoming.starred])];
      for (const id of Object.keys(incoming.reviews)) if (!state.reviews[id] || incoming.reviews[id].updated > state.reviews[id].updated) state.reviews[id] = incoming.reviews[id];
      save(); renderWords(); toast('備份已合併，原有的完成紀錄與收藏會保留。');
    } catch (error) { toast(error instanceof SyntaxError ? '無法讀取 JSON，請使用本網站匯出的備份檔。' : error.message); }
  });
  route();
})();
