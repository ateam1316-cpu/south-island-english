// Device speech only. No audio API, network request, remote voice or default-voice fallback.
(() => {
  'use strict';
  const KEY = 'south-island-local-speech-v1';
  const RATES = [0.75, 1, 1.1, 1.25];
  const rateLabel = rate => `${rate === 1 ? '一般' : rate < 1 ? '慢速' : '加速'} ${rate}×`;
  const synth = window.speechSynthesis;
  const supported = !!(synth && typeof synth.getVoices === 'function' && typeof synth.speak === 'function' && typeof synth.cancel === 'function' && typeof window.SpeechSynthesisUtterance === 'function');
  let preferences = { voiceKey: '', rate: 1 };
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (saved && typeof saved.voiceKey === 'string') preferences.voiceKey = saved.voiceKey;
    if (RATES.includes(saved?.rate)) preferences.rate = saved.rate;
  } catch { /* Speech still works when browser storage is unavailable. */ }
  let voices = [];
  let selected = null;
  let current = null; // Retain the utterance while iOS is speaking.
  let generation = 0;
  let startTimer;
  let message = '';
  const history = new Map();
  const voiceKey = v => JSON.stringify([v.voiceURI || '', v.lang, v.name]);
  const notify = () => window.dispatchEvent(new Event('local-speech-change'));
  const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(preferences)); } catch { /* Optional preference only. */ } };
  const rank = v => { const lang = v.lang.replace('_', '-').toLowerCase(); return ['en-nz', 'en-au', 'en-gb', 'en-us'].indexOf(lang) < 0 ? 4 : ['en-nz', 'en-au', 'en-gb', 'en-us'].indexOf(lang); };

  function stop(quiet = false) {
    const wasActive = !!current;
    generation++;
    clearTimeout(startTimer);
    current = null;
    if (supported && wasActive) { try { synth.cancel(); } catch { /* Keep controls usable. */ } }
    if (wasActive) message = quiet ? '' : '已停止朗讀。';
    if (wasActive) notify();
  }
  function refresh() {
    let listed = [];
    if (supported) { try { listed = Array.from(synth.getVoices() || []); } catch { /* No implicit voice. */ } }
    const seen = new Set();
    voices = listed.filter(v => {
      // Unknown or remote locality is rejected, including remote en-NZ voices.
      if (!v || v.localService !== true || typeof v.lang !== 'string' || !/^en(?:[-_]|$)/i.test(v.lang)) return false;
      const key = voiceKey(v);
      if (seen.has(key)) return false;
      seen.add(key); return true;
    }).sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name));
    const previous = selected && voiceKey(selected);
    selected = voices.find(v => voiceKey(v) === preferences.voiceKey) || voices[0] || null;
    if (current && (previous !== (selected && voiceKey(selected)) || !selected)) stop(true);
    notify();
  }
  function snapshot() {
    return {
      supported, available: !!selected, active: !!current, rate: preferences.rate,
      rates: RATES.map(value => ({ value, label: rateLabel(value) })),
      selected: selected ? voiceKey(selected) : '',
      voices: voices.map(v => ({ key: voiceKey(v), name: v.name, lang: v.lang })),
      message: !supported ? '此瀏覽器無法使用內建朗讀，請用 iPhone Safari 開啟。' : !selected ? '尚未偵測到本機英語音色。請查看下方設定說明，再點「重新偵測音色」。' : message || '已就緒，點單字或例句開始朗讀。'
    };
  }
  function play(key, text, label) {
    if (typeof text !== 'string' || !text.trim() || typeof key !== 'string') return false;
    // Recheck immediately before every utterance. Never allow the engine to pick its default voice.
    refresh();
    if (!supported || !selected || selected.localService !== true) return false;
    stop(true);
    const token = ++generation;
    const utterance = new window.SpeechSynthesisUtterance(text.trim());
    utterance.voice = selected;
    utterance.lang = selected.lang;
    utterance.rate = preferences.rate;
    current = utterance;
    const finish = status => {
      if (token !== generation) return;
      clearTimeout(startTimer); current = null; message = status; notify();
    };
    utterance.onstart = () => { if (token === generation) { clearTimeout(startTimer); message = `正在朗讀：${label}`; notify(); } };
    utterance.onend = () => finish(`已朗讀：${label}`);
    utterance.onerror = event => {
      const messages = {
        'not-allowed': '朗讀尚未獲准，請回到 Safari，再點一次朗讀按鈕。',
        'voice-unavailable': '此音色暫時無法使用，請重新偵測或選擇另一個本機英語音色。',
        'audio-busy': '手機音訊正被其他功能使用，請稍後再點朗讀。',
        'synthesis-unavailable': '手機朗讀暫時無法使用，請確認英語音色已下載。'
      };
      finish(messages[event.error] || '朗讀中斷，請確認音量與本機英語音色後，再點朗讀。');
    };
    message = `準備朗讀：${label}`;
    startTimer = setTimeout(() => {
      if (token !== generation) return;
      stop(true); message = '尚未開始播放。請確認手機媒體音量與英語音色，再點一次朗讀。'; notify();
    }, 6000);
    try {
      synth.speak(utterance); // Synchronous with the user's click, as required by iPhone Safari.
      history.set(key, { text: text.trim(), label });
      notify(); return true;
    } catch {
      stop(true); message = '無法開始朗讀，請使用 Safari 並確認本機英語音色。'; notify(); return false;
    }
  }
  function repeat(key) { const last = history.get(key); return last ? play(key, last.text, last.label) : false; }
  function setRate(rate) {
    if (!RATES.includes(rate)) return;
    stop(true); preferences.rate = rate; persist();
    message = `已切換${rateLabel(rate)}，下次朗讀或重播時套用。`; notify();
  }
  function setVoice(key) {
    refresh(); const voice = voices.find(v => voiceKey(v) === key);
    if (!voice) return;
    stop(true); selected = voice; preferences.voiceKey = key; persist();
    message = `已選擇 ${voice.name}（${voice.lang}）本機音色。`; notify();
  }
  window.LocalSpeech = Object.freeze({ snapshot, refresh, play, repeat, stop, setRate, setVoice, hasHistory: key => history.has(key) });
  if (supported && typeof synth.addEventListener === 'function') synth.addEventListener('voiceschanged', refresh);
  else if (supported) synth.onvoiceschanged = refresh;
  window.addEventListener('pagehide', () => stop());
  window.addEventListener('pageshow', refresh);
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else refresh(); });
  refresh();
  // Some iOS versions populate voices after the initial document load. These only discover voices; they never speak.
  if (supported) for (const delay of [250, 1000, 2500]) setTimeout(refresh, delay);
})();
