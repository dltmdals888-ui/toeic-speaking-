/* 말문 — 토익스피킹 연습 웹앱 v1
   - 문제: questions.js (새로 쓴 연습 문제)
   - 녹음: MediaRecorder → 16kHz WAV로 바꿔 채점에 보냄
   - 채점: 구글 Gemini API (키는 이 폰에만 저장, 서버 없음)
*/
'use strict';

const APP_NAME = '말문';
const VERSION = '2.2.0';
const $app = document.getElementById('app');
const FAST = /[?&]fast=1/.test(location.search) ? 0.08 : 1; // 점검용: 시간 줄이기

/* ---------- 저장 ---------- */
const store = {
  get(k, d) { try { const v = localStorage.getItem('mm_' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('mm_' + k, JSON.stringify(v)); return true; } catch (e) { toast('저장 공간이 부족해요'); return false; } },
  del(k) { try { localStorage.removeItem('mm_' + k); } catch (e) {} }
};
const DEFAULTS = { name: '', apiKey: '', model: 'auto', examDate: '', target: 'IH', ttsRate: 0.95, showInfoQ: false, keepMic: false, noise: false, onboarded: false };
let S = Object.assign({}, DEFAULTS, store.get('settings', {}));
function saveSettings() { store.set('settings', S); }

// 녹음은 IndexedDB (ArrayBuffer로 저장 — 사파리 호환)
const idb = (() => {
  let p;
  function open() {
    if (!p) p = new Promise((res, rej) => {
      const r = indexedDB.open('malmun', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('rec');
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
    return p;
  }
  async function tx(mode, fn) {
    const db = await open();
    return new Promise((res, rej) => {
      const t = db.transaction('rec', mode); const os = t.objectStore('rec');
      const out = fn(os);
      t.oncomplete = () => res(out && out.result !== undefined ? out.result : undefined);
      t.onerror = () => rej(t.error);
    });
  }
  return {
    put: (k, v) => tx('readwrite', os => os.put(v, k)),
    get: (k) => tx('readonly', os => os.get(k)),
    delPrefix: async (prefix) => {
      const db = await open();
      return new Promise((res) => {
        const t = db.transaction('rec', 'readwrite'); const os = t.objectStore('rec');
        const r = os.openCursor();
        r.onsuccess = () => { const c = r.result; if (c) { if (String(c.key).startsWith(prefix)) c.delete(); c.continue(); } };
        t.oncomplete = () => res(); t.onerror = () => res();
      });
    },
    clear: () => tx('readwrite', os => os.clear())
  };
})();

/* ---------- 작은 도구 ---------- */
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
function withTimeout(p, ms, msg) { return Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error(msg || 'TIMEOUT')), ms))]); }
function h(tag, attrs, ...kids) {
  const el = document.createElement(tag);
  if (attrs) for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'style') el.style.cssText = v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'html') el.innerHTML = v; // 고정 문구에만 씀
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const c of kids.flat()) { if (c == null || c === false) continue; el.appendChild(typeof c === 'string' || typeof c === 'number' ? document.createTextNode(String(c)) : c); }
  return el;
}
function mount(...nodes) { $app.innerHTML = ''; nodes.flat().forEach(n => n && $app.appendChild(n)); window.scrollTo(0, 0); }
function topbar(title, back) {
  return h('div', { class: 'top' },
    back !== false ? h('button', { class: 'back', 'aria-label': '뒤로', onclick: () => (typeof back === 'function' ? back() : go('#home')) }, '‹') : null,
    h('div', { class: 'title' }, title));
}
let toastT;
function toast(msg, ms = 2600) {
  document.querySelectorAll('.toast').forEach(t => t.remove());
  const t = h('div', { class: 'toast' }, msg); document.body.appendChild(t);
  clearTimeout(toastT); toastT = setTimeout(() => t.remove(), ms);
}
function fmtDate(ts) { const d = new Date(ts); return `${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; }
function dday() {
  if (!S.examDate) return null;
  const t = new Date(S.examDate + 'T00:00:00'); const n = new Date(); n.setHours(0, 0, 0, 0);
  return Math.round((t - n) / 864e5);
}
function go(hash) { if (location.hash === hash) route(); else location.hash = hash; }
function isIOS() { return /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1); }
function isStandalone() { return window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true; }

/* ---------- 등급 ---------- */
const LEVELS = [[200, 'AH'], [180, 'AM'], [160, 'AL'], [140, 'IH'], [130, 'IM3'], [120, 'IM2'], [110, 'IM1'], [90, 'IL'], [60, 'NH'], [30, 'NM'], [0, 'NL']];
const LEVEL_ORDER = LEVELS.map(l => l[1]).reverse();
function levelOf(score) { for (const [min, lv] of LEVELS) if (score >= min) return lv; return 'NL'; }
function maxOf(it) { return it.n === 11 ? 5 : 3; }
// AI 점수(문항별 0~3, 11번 0~5) → 200점 환산 (AI 추정치)
function scaledScore(results, items) {
  let raw = 0, max = 0;
  items.forEach(it => { const r = results[it.key]; max += maxOf(it); if (r && typeof r.score === 'number') raw += Math.max(0, Math.min(maxOf(it), r.score)); });
  if (!max) return 0;
  const s = 200 * Math.pow(raw / max, 1.2);
  return Math.max(0, Math.min(200, Math.round(s / 10) * 10));
}

/* ---------- 소리 ---------- */
function audioMode(kind) { // 'playback' | 'play-and-record'
  try { if (navigator.audioSession) navigator.audioSession.type = kind; } catch (e) {}
}
const snd = {
  ctx: null,
  unlock() {
    audioMode('playback');
    try {
      if (!this.ctx) { const C = window.AudioContext || window.webkitAudioContext; if (C) this.ctx = new C(); }
      if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
    } catch (e) {}
    try { if ('speechSynthesis' in window) { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); } } catch (e) {}
  },
  beep(freq = 880, dur = 0.35) {
    return new Promise(res => {
      const c = this.ctx; if (!c) return res();
      try {
        if (c.state === 'suspended') c.resume();
        const o = c.createOscillator(), g = c.createGain();
        o.type = 'sine'; o.frequency.value = freq;
        g.gain.setValueAtTime(0.0001, c.currentTime);
        g.gain.exponentialRampToValueAtTime(0.35, c.currentTime + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + dur);
        o.connect(g); g.connect(c.destination); o.start(); o.stop(c.currentTime + dur + 0.05);
      } catch (e) {}
      setTimeout(res, (dur + 0.1) * 1000);
    });
  }
};

let voiceCache = null;
function pickVoice() {
  if (!('speechSynthesis' in window)) return null;
  const vs = speechSynthesis.getVoices(); if (!vs.length) return null;
  if (voiceCache && vs.includes(voiceCache)) return voiceCache;
  const pref = ['Samantha', 'Allison', 'Ava', 'Karen', 'Daniel', 'Google US English', 'Microsoft Aria', 'Microsoft Jenny'];
  for (const p of pref) { const v = vs.find(v => v.name.includes(p) && v.lang && v.lang.startsWith('en')); if (v) return (voiceCache = v); }
  return (voiceCache = vs.find(v => v.lang === 'en-US') || vs.find(v => (v.lang || '').startsWith('en')) || null);
}
if ('speechSynthesis' in window) { try { speechSynthesis.onvoiceschanged = () => { voiceCache = null; }; } catch (e) {} }
let speakWarned = false;
function speak(text, rate) {
  return new Promise(res => {
    if (!('speechSynthesis' in window) || !text) return res();
    audioMode('playback');
    try { if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel(); } catch (e) {}
    const u = new SpeechSynthesisUtterance(text);
    const v = pickVoice(); if (v) u.voice = v;
    u.lang = 'en-US'; u.rate = rate || S.ttsRate || 0.95; u.volume = 1;
    let done = false, started = false; const fin = () => { if (!done) { done = true; clearTimeout(tm); clearTimeout(chk); res(); } };
    u.onstart = () => { started = true; };
    u.onend = fin; u.onerror = fin;
    const words = text.split(/\s+/).length;
    const tm = setTimeout(fin, Math.max(4000, words * 520 / u.rate) + 3000);
    const chk = setTimeout(() => { if (!started && !speakWarned) { speakWarned = true; toast('🔇 소리가 안 나면: 아이폰 옆 무음 스위치를 끄고 볼륨을 올려 주세요', 6000); } }, 2500);
    try { speechSynthesis.speak(u); try { speechSynthesis.resume(); } catch (e) {} } catch (e) { fin(); }
  });
}
function stopSpeak() { try { speechSynthesis.cancel(); } catch (e) {} }

/* ---------- 시험장 소음 (웅성거림 비슷한 낮은 잡음) ---------- */
const noise = {
  node: null, gain: null,
  start() {
    try {
      const c = snd.ctx; if (!c || this.node) return;
      const len = c.sampleRate * 2; const buf = c.createBuffer(1, len, c.sampleRate); const d = buf.getChannelData(0);
      let last = 0; for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = last * 3.2; }
      const src = c.createBufferSource(); src.buffer = buf; src.loop = true;
      const lp = c.createBiquadFilter(); lp.type = 'bandpass'; lp.frequency.value = 450; lp.Q.value = 0.6;
      const g = c.createGain(); g.gain.value = 0.12;
      src.connect(lp); lp.connect(g); g.connect(c.destination); src.start();
      this.node = src; this.gain = g;
    } catch (e) {}
  },
  stop() { try { if (this.node) this.node.stop(); } catch (e) {} this.node = null; }
};

/* ---------- 녹음 ---------- */
const rec = {
  stream: null, mr: null, chunks: [], mime: '',
  async ensure() {
    if (this.stream && this.stream.getAudioTracks().some(t => t.readyState === 'live')) return;
    audioMode('play-and-record');
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw new Error('이 브라우저는 녹음을 지원하지 않아요');
    this.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
  },
  release() { if (this.stream) { this.stream.getTracks().forEach(t => t.stop()); this.stream = null; } audioMode('playback'); },
  pickMime() {
    const c = ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm', 'audio/ogg;codecs=opus'];
    if (!window.MediaRecorder) return '';
    for (const m of c) { try { if (MediaRecorder.isTypeSupported(m)) return m; } catch (e) {} }
    return '';
  },
  async start() {
    await this.ensure();
    this.chunks = []; this.mime = this.pickMime();
    this.mr = new MediaRecorder(this.stream, this.mime ? { mimeType: this.mime } : undefined);
    this.mr.ondataavailable = e => { if (e.data && e.data.size) this.chunks.push(e.data); };
    this.mr.start(1000);
  },
  stop() {
    return new Promise(res => {
      const mr = this.mr;
      if (!mr || mr.state === 'inactive') return res(null);
      const t = setTimeout(() => res(this.chunks.length ? new Blob(this.chunks, { type: mr.mimeType || this.mime || 'audio/mp4' }) : null), 4000);
      mr.onstop = () => { clearTimeout(t); const type = mr.mimeType || this.mime || 'audio/mp4'; const b = new Blob(this.chunks, { type }); this.chunks = []; res(b); };
      try { mr.stop(); } catch (e) { clearTimeout(t); res(null); }
    });
  }
};

// 녹음 → 16kHz 모노 WAV (+ 소리 크기 확인)
async function toWav16k(blob) {
  const buf = await blob.arrayBuffer();
  const C = window.AudioContext || window.webkitAudioContext;
  const ctx = snd.ctx || new C();
  const decoded = await new Promise((res, rej) => { const p = ctx.decodeAudioData(buf.slice(0), res, rej); if (p && p.then) p.then(res, rej); });
  // 모노로 합치고 16kHz로 직접 줄이기 (OfflineAudioContext를 안 써서 아이폰에서 안전)
  const rate = 16000; const srcRate = decoded.sampleRate; const chs = decoded.numberOfChannels;
  const n0 = decoded.length; const mono = new Float32Array(n0);
  for (let c = 0; c < chs; c++) { const d = decoded.getChannelData(c); for (let i = 0; i < n0; i++) mono[i] += d[i] / chs; }
  const ratio = srcRate / rate; const len = Math.max(1, Math.floor(n0 / ratio));
  const data = new Float32Array(len);
  for (let i = 0; i < len; i++) { // 구간 평균으로 줄이기(간단한 저역 통과)
    const a = Math.floor(i * ratio), b = Math.min(n0, Math.floor((i + 1) * ratio)); let sm = 0, k = 0;
    for (let j = a; j < b; j++) { sm += mono[j]; k++; } data[i] = k ? sm / k : mono[Math.min(a, n0 - 1)];
  }
  let sum = 0; for (let i = 0; i < data.length; i += 4) sum += data[i] * data[i];
  const rms = Math.sqrt(sum / Math.max(1, data.length / 4));
  const out = new DataView(new ArrayBuffer(44 + data.length * 2));
  const w = (o, s) => { for (let i = 0; i < s.length; i++) out.setUint8(o + i, s.charCodeAt(i)); };
  w(0, 'RIFF'); out.setUint32(4, 36 + data.length * 2, true); w(8, 'WAVE'); w(12, 'fmt ');
  out.setUint32(16, 16, true); out.setUint16(20, 1, true); out.setUint16(22, 1, true);
  out.setUint32(24, rate, true); out.setUint32(28, rate * 2, true); out.setUint16(32, 2, true); out.setUint16(34, 16, true);
  w(36, 'data'); out.setUint32(40, data.length * 2, true);
  for (let i = 0; i < data.length; i++) { const s = Math.max(-1, Math.min(1, data[i])); out.setInt16(44 + i * 2, s < 0 ? s * 0x8000 : s * 0x7fff, true); }
  return { blob: new Blob([out], { type: 'audio/wav' }), duration: decoded.duration, rms };
}
function blobToB64(blob) {
  return new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1] || ''); r.onerror = () => rej(r.error); r.readAsDataURL(blob); });
}

/* ---------- Gemini 채점 ---------- */
const API = 'https://generativelanguage.googleapis.com/v1beta';
function verNum(n) { const m = /gemini-(\d+(?:\.\d+)?)/.exec(n); return m ? parseFloat(m[1]) : 0; }
async function listModels(key) {
  const r = await fetch(API + '/models?pageSize=1000', { headers: { 'x-goog-api-key': key } });
  if (!r.ok) { const t = await r.text(); throw new Error(r.status === 400 || r.status === 403 ? '키가 맞지 않아요 (' + r.status + ')' : 'HTTP ' + r.status + ' ' + t.slice(0, 120)); }
  const j = await r.json();
  return (j.models || []).filter(m => (m.supportedGenerationMethods || []).includes('generateContent')).map(m => m.name.replace(/^models\//, ''));
}
async function resolveModel(force) {
  if (S.model && S.model !== 'auto') return S.model;
  const c = store.get('model_cache', null);
  if (!force && c && c.k === S.apiKey.slice(-6) && Date.now() - c.t < 3 * 864e5) return c.m;
  let pick = 'gemini-flash-latest';
  try {
    const ms = await listModels(S.apiKey);
    const stable = ms.filter(n => /flash/.test(n) && !/(image|tts|live|audio|lite|embed|thinking|exp|8b|robotics|computer)/.test(n));
    stable.sort((a, b) => verNum(b) - verNum(a) || a.length - b.length);
    if (ms.includes('gemini-flash-latest')) pick = 'gemini-flash-latest';
    else if (stable.length) pick = stable[0];
    else if (ms.length) pick = ms.find(n => /flash/.test(n)) || ms[0];
  } catch (e) { if (/키가 맞지/.test(e.message)) throw e; }
  store.set('model_cache', { m: pick, t: Date.now(), k: S.apiKey.slice(-6) });
  return pick;
}
function parseJSON(t) {
  try { return JSON.parse(t); } catch (e) {}
  const m = t.match(/\{[\s\S]*\}/); if (m) { try { return JSON.parse(m[0]); } catch (e) {} }
  throw new Error('AI 답을 읽지 못했어요');
}
async function gemini(parts, opts = {}) {
  if (!S.apiKey) throw new Error('NO_KEY');
  const st = opts.onStatus || (() => {});
  let model = await withTimeout(resolveModel(), 20000, '모델 목록을 못 받았어요');
  let thinking = store.get('no_thinking_cfg', false) ? null : { thinkingLevel: 'low' }; // 생각 토큰 줄여 비용 절약
  const mkBody = () => ({ contents: [{ role: 'user', parts }], generationConfig: Object.assign({ temperature: 0.2, responseMimeType: opts.json === false ? 'text/plain' : 'application/json' }, thinking ? { thinkingConfig: thinking } : {}) });
  let body = mkBody();
  let triedRefresh = false;
  for (let attempt = 0; attempt < 5; attempt++) {
    let r;
    const ac = new AbortController(); const tmo = setTimeout(() => ac.abort(), opts.timeout || 75000);
    try {
      st(attempt ? `AI가 듣는 중… (${attempt + 1}번째 시도)` : 'AI가 듣는 중…');
      r = await fetch(`${API}/models/${encodeURIComponent(model)}:generateContent`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': S.apiKey }, body: JSON.stringify(body), signal: ac.signal });
    } catch (e) { clearTimeout(tmo); st(e.name === 'AbortError' ? '너무 오래 걸려 다시 보내요' : '연결 끊김 — 다시 보내요'); await sleep(1500 * (attempt + 1)); continue; }
    clearTimeout(tmo);
    if (r.ok) {
      const j = await r.json();
      const cand = (j.candidates || [])[0];
      const t = ((cand && cand.content && cand.content.parts) || []).map(p => p.text || '').join('');
      if (!t) throw new Error('AI 답이 비었어요' + (cand && cand.finishReason ? ' (' + cand.finishReason + ')' : ''));
      return opts.json === false ? t : parseJSON(t);
    }
    if (r.status === 404 || r.status === 400) {
      const t = await r.text();
      if (/API key not valid|API_KEY_INVALID|PERMISSION_DENIED/i.test(t)) throw new Error('키가 맞지 않아요. 설정에서 키를 확인해 주세요');
      if (thinking && /thinking/i.test(t)) { thinking = null; store.set('no_thinking_cfg', true); body = mkBody(); continue; }
      if (triedRefresh || S.model !== 'auto') throw new Error('요청 오류 ' + r.status + ': ' + t.slice(0, 160));
      if (/model|not found|not supported/i.test(t)) { triedRefresh = true; store.del('model_cache'); model = await resolveModel(true); continue; }
      throw new Error('요청 오류 ' + r.status + ': ' + t.slice(0, 160));
    }
    if (r.status === 429 || r.status >= 500) {
      const t = await r.text().catch(() => '');
      if (r.status === 429 && /quota|exceeded|per day|PerDay/i.test(t) && /day/i.test(t)) throw new Error('오늘 무료 사용량을 다 썼어요. 내일 다시 하거나 키에 결제를 설정해 주세요');
      const w = Math.min(20000, 3000 * Math.pow(2, attempt)) + Math.random() * 700;
      st(r.status === 429 ? `AI 사용량이 몰려 ${Math.round(w / 1000)}초 뒤 다시 시도` : `AI 서버가 바빠 ${Math.round(w / 1000)}초 뒤 다시 시도`);
      await sleep(w); continue;
    }
    if (r.status === 401 || r.status === 403) throw new Error('키가 맞지 않거나 막혔어요 (' + r.status + ')');
    const t = await r.text(); throw new Error('오류 ' + r.status + ': ' + t.slice(0, 160));
  }
  throw new Error('AI가 바빠요. 조금 뒤 "다시 채점"을 눌러 주세요');
}

const RUBRIC = {
  read: `Questions 1-2 (Read a text aloud). Rate PRONUNCIATION (0-3) and INTONATION & STRESS (0-3) separately.
3 = highly intelligible, only minor lapses; 2 = generally intelligible with some lapses; 1 = limited intelligibility, frequent problems; 0 = no response / unrelated.
"score" = the rounded average of pronunciation and intonation (0-3). List words that were skipped, misread or mispronounced in "missed_words".`,
  picture: `Questions 3-4 (Describe a picture), score 0-3.
3 = describes the main features of the picture; delivery highly intelligible; appropriate vocabulary and structures.
2 = relevant to the picture, but meaning sometimes obscured; limited vocabulary/grammar.
1 = only a little relevant content; hard to understand; very limited vocabulary/grammar.
0 = no response, or unrelated to the picture. Look at the attached picture to judge accuracy.`,
  respond: `Questions 5-7 (Respond to questions in a telephone survey), score 0-3.
3 = full, relevant, socially appropriate answer to the question; highly intelligible; good vocabulary and grammar.
2 = answers the question but not completely or appropriately; some lapses in delivery/language.
1 = fails to answer adequately; very limited language; hard to understand.
0 = no response or unrelated. Q5-6 have 15 seconds (1-2 sentences is fine), Q7 has 30 seconds (needs a reason or example).`,
  info: `Questions 8-10 (Respond to questions using information provided), score 0-3.
3 = answers accurately and completely using the information in the table; highly intelligible; appropriate language.
2 = relevant, but some information missing or inaccurate; some lapses.
1 = inaccurate or very limited information; hard to understand.
0 = no response or unrelated. Check facts against the table strictly (times, places, prices, canceled/changed items).`,
  opinion: `Question 11 (Express an opinion), score 0-5.
5 = clear opinion with well-developed reasons and specific examples; coherent; highly intelligible; wide range of vocabulary and grammar with minor errors.
4 = clear opinion, adequately supported, generally coherent and intelligible; some errors that do not obscure meaning.
3 = opinion stated with limited development; some unclear connections; noticeable errors.
2 = limited support for the opinion; frequent lapses; hard to follow at times.
1 = only states an opinion or very limited content; mostly unintelligible.
0 = no response or unrelated.`
};

function taskContext(it) {
  if (it.type === 'read') return 'Text the speaker had to read aloud:\n"""' + it.text + '"""';
  if (it.type === 'picture') return 'The picture is attached. The speaker had 30 seconds to describe it.';
  if (it.type === 'respond') return 'Survey situation: ' + it.scenario + '\nQuestion ' + it.n + ': ' + it.question;
  if (it.type === 'info') {
    const inf = it.info;
    const tbl = [inf.title, ...(inf.notes || []), inf.head.join(' | '), ...inf.rows.map(r => r.join(' | '))].join('\n');
    return 'Information table shown to the speaker:\n' + tbl + '\nCaller: ' + inf.intro + '\nQuestion ' + it.n + ': ' + it.question;
  }
  return 'Question 11: ' + it.question;
}

function scorePrompt(it) {
  return `You are an experienced TOEIC Speaking rater and a warm, practical English tutor for a Korean learner.
Listen to the attached recording of the test taker's answer and rate it strictly but fairly like the real TOEIC Speaking test.

${taskContext(it)}
Answer time limit: ${it.ans} seconds.

Rubric:
${RUBRIC[it.type]}

Rules:
- Transcribe exactly what the speaker said (English). If silent or only noise, transcript = "" and score = 0.
- "fluency" = smoothness: pauses, fillers (um/uh), self-corrections, speed.
- Feedback must be in natural Korean (부드러운 존댓말, 짧고 구체적으로). Mention specific words for pronunciation/intonation tips.
- "improved_answer": rewrite the speaker's own answer in correct, natural English, keeping her ideas, and short enough for ${it.ans} seconds.
- "model_answer": a high-scoring (AL~AH level) sample answer for this question that fits ${it.ans} seconds.
- Keep it short: good_ko max 2, fix_ko max 3, corrections max 3. No extra text outside JSON.${it.type === 'read' ? ' For read-aloud, model_answer = the text with "/" marks for pauses and CAPITALS for stressed words.' : ''}

Return ONLY this JSON:
{
  "transcript": "string",
  "score": integer,
  "criteria": {"pronunciation": 0-3, "intonation": 0-3, "fluency": 0-3, "grammar": 0-3 or null, "vocabulary": 0-3 or null, "cohesion": 0-3 or null, "content": 0-3 or null},
  "missed_words": ["..."],
  "summary_ko": "한 줄 총평",
  "good_ko": ["잘한 점 1~3개"],
  "fix_ko": ["고칠 점 1~4개, 구체적으로"],
  "corrections": [{"original": "her phrase", "better": "corrected phrase", "why_ko": "짧은 이유"}],
  "improved_answer": "string",
  "model_answer": "string"
}`;
}

const imgCache = {};
async function imageB64(src) {
  if (imgCache[src]) return imgCache[src];
  const r = await fetch(src); const b = await r.blob();
  return (imgCache[src] = { mime: b.type || 'image/jpeg', data: await blobToB64(b) });
}

async function scoreItem(run, it, onStatus) {
  const st = onStatus || (() => {});
  st('녹음 불러오는 중');
  const saved = await idb.get(run.id + ':' + it.key);
  if (!saved || !saved.buf) return { score: 0, transcript: '', summary_ko: '녹음이 없어요.', noAudio: true };
  const blob = new Blob([saved.buf], { type: saved.type || 'audio/mp4' });
  let audioPart;
  try {
    st('소리 변환 중');
    const w = await withTimeout(toWav16k(blob), 12000, 'DECODE_TIMEOUT');
    if (w.duration < 0.6 || w.rms < 0.0025) return { score: 0, transcript: '', summary_ko: '소리가 거의 녹음되지 않았어요. 마이크를 확인해 주세요.', silent: true };
    audioPart = { inline_data: { mime_type: 'audio/wav', data: await blobToB64(w.blob) } };
  } catch (e) {
    audioPart = { inline_data: { mime_type: (blob.type || 'audio/mp4').split(';')[0], data: await blobToB64(blob) } };
  }
  const parts = [{ text: scorePrompt(it) }, audioPart];
  if (it.type === 'picture') { try { const im = await imageB64(it.img); parts.push({ inline_data: { mime_type: im.mime, data: im.data } }); } catch (e) {} }
  const r = await gemini(parts, { onStatus: st });
  const mx = maxOf(it);
  r.score = Math.max(0, Math.min(mx, Math.round(Number(r.score) || 0)));
  r.max = mx; r.at = Date.now();
  return r;
}

/* ---------- 기록 ---------- */
function history() { return store.get('history', []); }
function saveRun(run) {
  const hs = history().filter(r => r.id !== run.id);
  const slim = { id: run.id, mode: run.mode, title: run.title, at: run.at, keys: run.items.map(it => it.key), results: run.results || {}, total: run.total || null, level: run.level || null, status: run.status, compare: run.compare || null };
  hs.unshift(slim);
  while (hs.length > 60) { const old = hs.pop(); idb.delPrefix(old.id + ':'); }
  store.set('history', hs);
}
function itemByKey(key) { for (const t of TESTS) { const it = t.items.find(i => i.key === key); if (it) return it; } return null; }
function runItems(r) { return r.keys.map(itemByKey).filter(Boolean); }

/* ---------- 화면: 처음 설정 ---------- */
function viewSetup(edit) {
  const name = h('input', { placeholder: '예: 지은', value: S.name });
  const exam = h('input', { type: 'date', value: S.examDate });
  const target = h('select', null, ...['AL', 'IH', 'IM3', 'IM2', 'IM1'].map(l => h('option', { value: l, selected: S.target === l }, l)));
  const key = h('input', { type: 'password', placeholder: 'AIza로 시작하는 키', value: S.apiKey, autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false' });
  const keyMsg = h('div', { class: 'muted small' });
  const micMsg = h('div', { class: 'muted small' });
  async function testKey() {
    const k = key.value.trim(); if (!k) { keyMsg.textContent = '키를 붙여 넣어 주세요.'; return false; }
    keyMsg.textContent = '확인 중…';
    try { const ms = await listModels(k); keyMsg.textContent = '✅ 키 확인 완료 (쓸 수 있는 모델 ' + ms.length + '개)'; return true; }
    catch (e) { keyMsg.textContent = '❌ ' + e.message; return false; }
  }
  async function micTest() {
    snd.unlock(); micMsg.textContent = '3초 동안 아무 말이나 해 보세요… 🎙️';
    try {
      await rec.start(); await sleep(3000); const b = await rec.stop(); if (!S.keepMic) rec.release();
      if (!b || !b.size) { micMsg.textContent = '❌ 녹음이 안 됐어요.'; return; }
      micMsg.textContent = '✅ 녹음 성공! 들어 보세요 ↓';
      const a = h('audio', { controls: true, src: URL.createObjectURL(b), style: 'width:100%;margin-top:6px' }); micMsg.appendChild(a);
    } catch (e) { micMsg.textContent = '❌ 마이크를 쓸 수 없어요: ' + (e.message || e.name) + ' (설정 > Safari > 마이크 허용 확인)'; }
  }
  function save() {
    S.name = name.value.trim(); S.examDate = exam.value; S.target = target.value; S.apiKey = key.value.trim(); S.onboarded = true;
    saveSettings(); store.del('model_cache'); toast('저장했어요'); go('#home');
  }
  mount(
    edit ? topbar('기본 설정', () => go('#settings')) : h('div', { class: 'top' }, h('div', { class: 'title brand', html: '<b>말</b>문 <span class="muted" style="font-weight:600">토익스피킹 연습</span>' })),
    !edit ? h('div', { class: 'card' }, h('h2', null, '반가워요! 👋'), h('p', { class: 'muted' }, '실전처럼 풀고, AI가 바로 채점·첨삭해 주는 토익스피킹 연습 앱이에요. 몇 가지만 정해 주세요.')) : null,
    h('div', { class: 'card' },
      h('label', null, '이름(부를 이름)'), name,
      h('label', null, '시험 날짜'), exam,
      h('label', null, '목표 등급'), target),
    h('div', { class: 'card' },
      h('h3', null, '🎙️ 마이크 시험'),
      h('p', { class: 'muted small' }, '처음 한 번 마이크 허용을 눌러 주세요.'),
      h('button', { class: 'btn ghost', onclick: micTest }, '3초 녹음해 보기'), micMsg),
    h('div', { class: 'card' },
      h('h3', null, '🤖 AI 채점 키'),
      h('p', { class: 'muted small' }, '받은 키를 여기에 붙여 넣으면 이 폰에만 저장돼요. 나중에 설정에서 넣어도 돼요.'),
      key, h('div', { class: 'row', style: 'margin-top:8px' }, h('button', { class: 'btn sm ghost', onclick: testKey }, '키 확인'), h('button', { class: 'btn sm ghost', onclick: () => { key.type = key.type === 'password' ? 'text' : 'password'; } }, '보기')), keyMsg),
    h('button', { class: 'btn', onclick: save }, edit ? '저장' : '시작하기')
  );
}

/* ---------- 화면: 홈 ---------- */
function lastScored() { return history().find(r => r.mode !== 'practice' && r.total); }
function viewHome() {
  const d = dday(); const last = lastScored();
  const hs = history();
  const tiles = [
    ['📝', '실전 모의고사', '11문항 · 약 20분', '#tests'],
    ['🎯', '파트별 연습', '필요한 파트만', '#practice'],
    ['⚡', '미니테스트', '5문항 · 약 6분', startMini],
    ['📒', '마이노트', '약점·오답 모음', '#notes'],
    ['🧩', '만능 템플릿', '틀 + 따라 말하기', '#templates'],
    ['🗓️', '학습 플랜', '시험일 맞춤', '#plan']
  ];
  mount(
    h('div', { class: 'top' },
      h('div', { class: 'title brand', html: '<b>말</b>문' }),
      d != null ? h('span', { class: 'dday' }, d > 0 ? 'D-' + d : d === 0 ? 'D-DAY' : '시험 끝') : null,
      h('button', { class: 'back', 'aria-label': '설정', onclick: () => go('#settings') }, '⚙︎')),
    !S.apiKey ? h('div', { class: 'banner', onclick: () => go('#settings') }, '🤖 AI 채점 키가 아직 없어요. 풀기는 되지만 채점은 키를 넣어야 해요 → ', h('b', null, '설정')) : null,
    isIOS() && !isStandalone() ? h('div', { class: 'banner red' }, '📲 앱처럼 쓰기: 사파리 아래 ', h('b', null, '공유(□↑)'), ' → ', h('b', null, '홈 화면에 추가'), '를 눌러 주세요.') : null,
    h('div', { class: 'hero' },
      h('div', { class: 'muted' }, (S.name ? S.name + '님, ' : '') + '오늘도 한 마디 해 볼까요?'),
      h('div', { class: 'row between', style: 'margin-top:10px;align-items:flex-end' },
        h('div', null,
          h('div', { class: 'muted small' }, last ? '최근 예상 등급 · ' + fmtDate(last.at) : '아직 예상 등급이 없어요'),
          h('div', { class: 'lv' }, last ? last.level : '—'),
          last ? h('div', { class: 'muted' }, last.total + '점 / 200 (AI 추정)') : h('div', { class: 'muted small' }, '미니테스트로 진단해 보세요')),
        h('div', { style: 'text-align:right' }, h('div', { class: 'muted small' }, '목표'), h('div', { style: 'font-size:26px;font-weight:800' }, S.target || '—')))),
    h('div', { class: 'grid2' }, tiles.map(([i, t, dsc, href]) => h('button', { class: 'tile', onclick: () => (typeof href === 'function' ? href() : go(href)) }, h('span', { class: 'ico' }, i), t, h('span', { class: 'd' }, dsc)))),
    h('div', { class: 'card' },
      h('div', { class: 'row between' }, h('h3', null, '최근 기록'), hs.length ? h('a', { href: '#history' }, '전체') : null),
      hs.length ? h('div', { class: 'list' }, hs.slice(0, 3).map(recordRow)) : h('p', { class: 'muted' }, '아직 기록이 없어요.')),
    h('div', { class: 'foot' }, APP_NAME + ' v' + VERSION + ' · 점수는 AI 추정치예요 · 문제는 연습용으로 새로 만든 문제예요')
  );
}
function recordRow(r) {
  const n = r.keys.length; const scored = Object.keys(r.results || {}).length;
  return h('div', { class: 'item', onclick: () => go('#result/' + r.id), style: 'cursor:pointer' },
    h('div', { class: 'grow' }, h('div', { style: 'font-weight:700' }, r.title), h('div', { class: 'muted small' }, fmtDate(r.at) + ' · ' + n + '문항')),
    r.total ? h('span', { class: 'pill navy' }, r.level + ' ' + r.total) : scored < n ? h('span', { class: 'pill warn' }, '채점 대기') : h('span', { class: 'pill ok' }, '채점 완료'),
    h('span', { class: 'muted' }, '›'));
}

/* ---------- 화면: 모의고사 목록 ---------- */
function bestOf(testId) {
  return history().filter(r => r.mode === 'mock' && r.keys[0] && r.keys[0].startsWith(testId + '-') && r.total).sort((a, b) => b.total - a.total)[0];
}
function viewTests() {
  mount(topbar('실전 모의고사'),
    h('div', { class: 'card' }, h('p', { class: 'muted small' }, '실제 시험처럼 1~11번을 순서대로 풀어요. 조용한 곳에서, 이어폰 없이도 돼요. 끝나면 AI가 채점해요.')),
    h('div', { class: 'card' }, h('div', { class: 'list' }, TESTS.map(t => {
      const b = bestOf(t.id);
      return h('div', { class: 'item', style: 'cursor:pointer', onclick: () => startRun('mock', t.title, t.items) },
        h('div', { class: 'grow' }, h('div', { style: 'font-weight:700' }, t.title), h('div', { class: 'muted small' }, '11문항 · 약 20분')),
        b ? h('span', { class: 'pill navy' }, '최고 ' + b.level) : h('span', { class: 'pill' }, '풀기'),
        h('span', { class: 'muted' }, '›'));
    }))));
}

/* ---------- 화면: 파트별 연습 ---------- */
function viewPractice(part) {
  if (!part) {
    mount(topbar('파트별 연습'),
      h('div', { class: 'card' }, h('div', { class: 'list' }, [1, 2, 3, 4, 5].map(p => h('div', { class: 'item', style: 'cursor:pointer', onclick: () => go('#practice/' + p) },
        h('div', { class: 'grow' }, h('div', { style: 'font-weight:700' }, PART_INFO[p].name), h('div', { class: 'muted small' }, PART_INFO[p].qs + ' · ' + PART_INFO[p].tip)), h('span', { class: 'muted' }, '›'))))));
    return;
  }
  const p = Number(part); const sets = practiceSets(p);
  mount(topbar(PART_INFO[p].name, () => go('#practice')),
    h('div', { class: 'card' }, h('p', { class: 'muted small' }, PART_INFO[p].tip + ' 풀면 바로 채점해요.'),
      h('button', { class: 'btn', onclick: () => { const s = sets[Math.floor(Math.random() * sets.length)]; startRun('practice', PART_INFO[p].name + ' 연습', s.items); } }, '🎲 아무 문제나 풀기')),
    h('div', { class: 'card' }, h('div', { class: 'list' }, sets.map(s => h('div', { class: 'item', style: 'cursor:pointer', onclick: () => startRun('practice', PART_INFO[p].name + ' 연습', s.items) },
      h('div', { class: 'grow' }, s.label), h('span', { class: 'muted' }, '›'))))));
}

/* ---------- 시험 진행 ---------- */
let RUN = null; // 진행 중인 시험
let wakeLock = null;
async function keepAwake(on) {
  try {
    if (on && 'wakeLock' in navigator) wakeLock = await navigator.wakeLock.request('screen');
    else if (!on && wakeLock) { await wakeLock.release(); wakeLock = null; }
  } catch (e) {}
}

function startRun(mode, title, items, compare) {
  snd.unlock();
  RUN = { id: 'R' + Date.now(), mode, title, items: items.slice(), at: Date.now(), results: {}, recorded: {}, stop: false, skip: false, compare: compare || null };
  location.hash = '#run';
  runLoop(RUN).catch(e => { console.error(e); toast('오류: ' + e.message, 5000); });
}

function ringSVG(frac) {
  const R = 38, C = 2 * Math.PI * R;
  return `<svg width="86" height="86"><circle cx="43" cy="43" r="${R}" stroke="#efe7dc" stroke-width="8" fill="none"/><circle cx="43" cy="43" r="${R}" stroke="currentColor" stroke-width="8" fill="none" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - frac)}"/></svg>`;
}

function examFrame(run, it, content) {
  const idx = run.items.indexOf(it);
  const top = h('div', { class: 'qhead' },
    h('div', { class: 'qno' }, run.mode === 'mock' ? `Question ${it.n} of 11` : `${it.n}번 문항 (${idx + 1}/${run.items.length})`),
    h('button', { class: 'btn sm ghost', onclick: () => { if (confirm('그만할까요? 지금까지 녹음한 건 저장돼요.')) { run.stop = true; run.skip = true; stopSpeak(); } } }, '그만하기'));
  const prog = h('div', { class: 'bar', style: 'margin-bottom:12px' }, h('i', { style: `width:${Math.round(idx / run.items.length * 100)}%` }));
  const timer = h('div', { class: 'timer', id: 'timer' });
  const ctrl = h('div', { id: 'ctrl' });
  mount(h('div', { class: 'exam' }, top, prog, h('div', { class: 'stage' }, content), h('div', { class: 'dock' }, timer, ctrl)));
}

function infoTable(info) {
  return h('div', null,
    h('div', { class: 'info-title en' }, info.title),
    (info.notes || []).length ? h('div', { class: 'muted small en', style: 'margin-bottom:6px' }, info.notes.join(' · ')) : null,
    h('table', { class: 'info-table en' },
      h('thead', null, h('tr', null, info.head.map(c => h('th', null, c)))),
      h('tbody', null, info.rows.map(r => h('tr', null, r.map(c => h('td', null, c)))))));
}

function itemContent(it, showQ) {
  if (it.type === 'read') return h('div', { class: 'passage en' }, it.text);
  if (it.type === 'picture') return h('img', { class: 'qimg', src: it.img, alt: '사진' });
  if (it.type === 'respond') return h('div', null, h('div', { class: 'scenario en' }, it.scenario), showQ ? h('div', { class: 'qtext en' }, it.question) : null);
  if (it.type === 'info') return h('div', null, infoTable(it.info), showQ ? h('div', { class: 'qtext en', style: 'margin-top:12px' }, it.question) : null);
  return h('div', null, h('div', { class: 'qtext en' }, it.question));
}

// 카운트다운 (준비/답변). 건너뛰기 가능
async function countdown(run, label, sec, recording) {
  const timer = document.getElementById('timer'); const ctrl = document.getElementById('ctrl');
  if (!timer) return;
  run.skip = false;
  const btn = h('button', { class: 'btn ' + (recording ? 'navy' : 'ghost'), onclick: () => { run.skip = true; } }, recording ? '답변 끝내기' : '준비 끝 · 바로 시작');
  ctrl.innerHTML = ''; ctrl.appendChild(btn);
  const start = performance.now(); const total = Math.max(300, sec * 1000 * FAST);
  while (true) {
    const left = Math.max(0, total - (performance.now() - start));
    const s = Math.ceil(left / 1000);
    timer.innerHTML = '';
    const ring = h('div', { class: 'ring', style: `color:${recording ? 'var(--bad)' : 'var(--accent)'}` }); ring.innerHTML = ringSVG(left / total) + `<div class="num">${s}</div>`;
    timer.appendChild(ring);
    timer.appendChild(h('div', null, h('div', { class: 'phase' + (recording ? ' rec' : '') }, recording ? h('span', { class: 'dot' }) : null, label), h('div', { class: 'muted small' }, recording ? '말하고 있어요… 녹음 중' : '생각을 정리하세요')));
    if (left <= 0 || run.skip || run.stop) break;
    await sleep(200);
  }
  run.skip = false;
}

async function statusLine(text) {
  const timer = document.getElementById('timer'); const ctrl = document.getElementById('ctrl');
  if (timer) { timer.innerHTML = ''; timer.appendChild(h('div', { class: 'phase' }, text)); }
  if (ctrl) ctrl.innerHTML = '';
}

async function recordAnswer(run, it) {
  stopSpeak();
  if (!S.keepMic) { try { await rec.ensure(); } catch (e) { toast('마이크를 쓸 수 없어요: ' + (e.message || e.name), 5000); } }
  await snd.beep(880, 0.35);
  let started = false;
  try { await rec.start(); started = true; } catch (e) { toast('녹음 시작 실패: ' + (e.message || e.name), 5000); }
  await countdown(run, '답변 시간', it.ans, true);
  const blob = started ? await rec.stop() : null;
  if (!S.keepMic) rec.release();
  await snd.beep(660, 0.2);
  if (blob && blob.size) {
    try { await idb.put(run.id + ':' + it.key, { buf: await blob.arrayBuffer(), type: blob.type, at: Date.now() }); run.recorded[it.key] = true; }
    catch (e) { toast('녹음 저장 실패 — 저장 공간을 확인해 주세요', 4000); }
  }
}

async function partIntro(run, part) {
  const pi = PART_INFO[part];
  mount(h('div', { class: 'exam' }, h('div', { class: 'stage center', style: 'padding:30px 18px' },
    h('div', { class: 'pill navy' }, pi.qs), h('h2', { style: 'margin:12px 0 6px' }, pi.name), h('div', { class: 'muted en' }, pi.en), h('p', { class: 'muted', style: 'margin-top:14px' }, pi.tip)),
    h('div', { class: 'dock' }, h('div', { id: 'timer', class: 'timer' }), h('div', { id: 'ctrl' }))));
  await countdown(run, '곧 시작해요', 5, false);
}

async function runLoop(run) {
  try { await runLoopInner(run); }
  catch (e) { console.error(e); toast('진행 중 오류가 났어요: ' + (e.message || e), 5000); try { rec.release(); stopSpeak(); noise.stop(); keepAwake(false); } catch (x) {} if (RUN === run) { RUN = null; go('#home'); } }
}
async function runLoopInner(run) {
  await keepAwake(true);
  if (S.noise) noise.start();
  if (S.keepMic) { try { await rec.ensure(); } catch (e) { toast('마이크를 쓸 수 없어요. 설정에서 마이크를 허용해 주세요.', 6000); } }
  let lastPart = 0; let lastGroup = null;
  for (let i = 0; i < run.items.length && !run.stop; i++) {
    const it = run.items[i];
    if (location.hash !== '#run') { run.stop = true; break; }
    if (it.part !== lastPart) { await partIntro(run, it.part); lastPart = it.part; if (run.stop) break; }
    const newGroup = it.group && it.group !== lastGroup;
    if (it.type === 'read' || it.type === 'picture') {
      examFrame(run, it, itemContent(it));
      await countdown(run, '준비 시간', it.prep, false); if (run.stop) break;
      await recordAnswer(run, it);
    } else if (it.type === 'respond') {
      examFrame(run, it, itemContent(it, false));
      if (newGroup) { await statusLine('🔊 상황 설명을 들어요'); await speak(it.scenario); }
      examFrame(run, it, itemContent(it, true));
      await statusLine('🔊 질문을 들어요'); await speak(it.question); if (run.stop) break;
      await countdown(run, '준비 시간', it.prep, false); if (run.stop) break;
      await recordAnswer(run, it);
    } else if (it.type === 'info') {
      examFrame(run, it, itemContent(it, S.showInfoQ));
      if (newGroup) {
        await countdown(run, '표 읽는 시간', it.readTime || 45, false); if (run.stop) break;
        await statusLine('🔊 전화가 왔어요'); await speak(it.info.intro);
      }
      await statusLine('🔊 질문을 들어요'); await speak(it.question);
      if (it.repeat) { await sleep(600); await speak(it.question); }
      if (run.stop) break;
      await countdown(run, '준비 시간', it.prep, false); if (run.stop) break;
      await recordAnswer(run, it);
    } else {
      examFrame(run, it, itemContent(it));
      await statusLine('🔊 질문을 들어요'); await speak(it.question); if (run.stop) break;
      await countdown(run, '준비 시간', it.prep, false); if (run.stop) break;
      await recordAnswer(run, it);
    }
    lastGroup = it.group || null;
  }
  rec.release(); stopSpeak(); noise.stop(); await keepAwake(false);
  const answered = run.items.filter(it => run.recorded[it.key]);
  if (!answered.length) { RUN = null; toast('녹음한 문항이 없어요'); go('#home'); return; }
  if (run.stop) run.items = answered; // 중간에 그만두면 푼 문항만
  run.status = 'recorded'; saveRun(run);
  RUN = null;
  go('#result/' + run.id + '/score');
}

/* ---------- 채점 ---------- */
async function scoreRun(runRec, onProgress, onlyKeys, onItem) {
  const items = runItems(runRec).filter(it => !onlyKeys || onlyKeys.includes(it.key));
  let done = 0; const errors = [];
  const queue = items.slice();
  async function worker() {
    while (queue.length) {
      const it = queue.shift();
      const st = (m) => onItem && onItem(it, m);
      try { runRec.results[it.key] = await scoreItem(runRec, it, st); st('✅ 완료 (' + runRec.results[it.key].score + '/' + maxOf(it) + ')'); }
      catch (e) { st('❌ ' + e.message); if (e.message === 'NO_KEY') { errors.push('NO_KEY'); queue.length = 0; break; } errors.push(it.n + '번: ' + e.message); if (/무료 사용량/.test(e.message)) { queue.length = 0; } }
      done++; onProgress && onProgress(done, items.length);
      saveRunResults(runRec);
    }
  }
  await Promise.all([worker(), worker(), worker(), worker()]);
  saveRunResults(runRec);
  return errors;
}
function saveRunResults(runRec) {
  const items = runItems(runRec);
  const allScored = items.every(it => runRec.results[it.key]);
  if (runRec.mode !== 'practice' && items.length >= 5 && allScored) {
    runRec.total = scaledScore(runRec.results, items); runRec.level = levelOf(runRec.total);
  }
  runRec.status = allScored ? 'scored' : 'recorded';
  const hs = history(); const i = hs.findIndex(r => r.id === runRec.id);
  if (i >= 0) { hs[i] = runRec; store.set('history', hs); }
}

function viewScoring(id) {
  const r = history().find(x => x.id === id); if (!r) return go('#home');
  if (!S.apiKey) { go('#result/' + id); return; }
  const prog = h('div', { class: 'muted center' }, '시작하는 중…');
  const bar = h('i', { style: 'width:3%' });
  const todo = r.keys.filter(k => !r.results[k]);
  const rows = {};
  const list = h('div', { class: 'list', style: 'margin-top:10px;text-align:left' }, todo.map(k => { const it = itemByKey(k); const s = h('span', { class: 'muted small' }, '기다리는 중'); rows[k] = s; return h('div', { class: 'item' }, h('div', { class: 'grow', style: 'font-weight:700' }, it.n + '번'), s); }));
  const t0 = Date.now(); const el = h('div', { class: 'muted small center' }, '0초');
  const tick = setInterval(() => { if (!document.body.contains(el)) return clearInterval(tick); el.textContent = Math.round((Date.now() - t0) / 1000) + '초 지남'; }, 1000);
  mount(topbar('AI 채점 중', false), h('div', { class: 'card center' }, h('div', { class: 'spin' }), h('h3', null, '답변을 듣고 채점하고 있어요'), h('p', { class: 'muted small' }, '4문항씩 같이 채점해요. 보통 문항당 10~30초. 화면을 켜 두세요.'), h('div', { class: 'bar', style: 'margin:14px 0 8px' }, bar), prog, el, list),
    h('button', { class: 'btn ghost', onclick: () => go('#result/' + id) }, '채점 끝난 것만 먼저 보기'));
  scoreRun(r, (d, n) => { prog.textContent = `${d} / ${n} 문항 끝`; bar.style.width = Math.max(3, Math.round(d / n * 100)) + '%'; }, todo, (it, m) => { if (rows[it.key]) rows[it.key].textContent = m; }).then(errs => {
    clearInterval(tick);
    if (errs.length) toast(errs.includes('NO_KEY') ? 'AI 채점 키가 없어요' : errs.find(e => /무료 사용량/.test(e)) || '일부 문항 채점 실패 — 결과에서 다시 채점할 수 있어요', 6000);
    if (location.hash.startsWith('#result/' + id)) go('#result/' + id);
  });
}

/* ---------- 결과 ---------- */
const CRIT_KO = { pronunciation: '발음', intonation: '억양·강세', fluency: '유창성', grammar: '문법', vocabulary: '어휘', cohesion: '연결성', content: '내용' };
function scoreColor(s, mx) { const f = s / mx; return f >= 0.85 ? 'ok' : f >= 0.6 ? 'navy' : f >= 0.4 ? 'warn' : 'bad'; }

function viewResult(id) {
  const r = history().find(x => x.id === id); if (!r) return go('#home');
  const items = runItems(r);
  const unscored = items.filter(it => !r.results[it.key]);
  const parts = {};
  items.forEach(it => { const res = r.results[it.key]; if (!res) return; (parts[it.part] = parts[it.part] || { s: 0, m: 0 }); parts[it.part].s += res.score; parts[it.part].m += maxOf(it); });

  const head = h('div', { class: 'hero' },
    h('div', { class: 'muted small' }, r.title + ' · ' + fmtDate(r.at)),
    r.total ? h('div', { class: 'row between', style: 'margin-top:8px;align-items:flex-end' },
      h('div', null, h('div', { class: 'lv' }, r.level), h('div', { class: 'muted' }, r.total + '점 / 200 · AI 예상')),
      h('div', { style: 'text-align:right' }, h('div', { class: 'muted small' }, '목표 ' + S.target), h('div', { style: 'font-weight:800' }, LEVEL_ORDER.indexOf(r.level) >= LEVEL_ORDER.indexOf(S.target) ? '🎉 달성!' : '조금만 더!')))
      : h('div', { style: 'margin-top:8px;font-weight:700' }, unscored.length ? '채점 전 문항 ' + unscored.length + '개' : '채점 완료'));

  const partCard = Object.keys(parts).length ? h('div', { class: 'card partbars' }, h('h3', null, '파트별 점수'),
    Object.keys(parts).sort().map(p => { const v = parts[p]; const f = v.s / v.m; const avg = (v.s / (v.m / (p === '5' ? 5 : 3))).toFixed(1);
      return h('div', { class: 'pb' }, h('div', { class: 'row between small' }, h('span', null, PART_INFO[p].name), h('b', null, avg + ' / ' + (p === '5' ? 5 : 3))), h('div', { class: 'bar' }, h('i', { style: `width:${Math.round(f * 100)}%` }))); })) : null;

  const actions = h('div', { class: 'card' },
    unscored.length ? h('button', { class: 'btn', onclick: () => S.apiKey ? go('#result/' + id + '/score') : go('#settings') }, S.apiKey ? `🤖 남은 ${unscored.length}문항 채점하기` : '🤖 채점하려면 설정에서 키를 넣어 주세요') : null,
    h('div', { class: 'row', style: 'margin-top:8px' },
      h('button', { class: 'btn ghost', onclick: () => startRun(r.mode, r.title, items) }, '🔁 다시 풀기'),
      h('button', { class: 'btn ghost', onclick: () => go('#home') }, '🏠 홈')));

  const list = h('div', { class: 'card' }, h('h3', null, '문항별 피드백'), items.map(it => qCard(r, it)));
  mount(topbar('결과'), head, partCard, actions, list);
}

function speakBtn(text, label) { return h('button', { class: 'btn sm ghost', onclick: () => speak(text) }, label || '🔊 듣기'); }

function qCard(r, it) {
  const res = r.results[it.key];
  const wrap = h('div', { class: 'qcard' });
  const play = h('button', { class: 'btn sm ghost', onclick: async () => {
    const s = await idb.get(r.id + ':' + it.key); if (!s) return toast('녹음이 없어요');
    const a = new Audio(URL.createObjectURL(new Blob([s.buf], { type: s.type }))); a.play().catch(() => toast('재생 실패'));
  } }, '▶ 내 녹음');
  const rescore = h('button', { class: 'btn sm ghost', onclick: async () => {
    if (!S.apiKey) return go('#settings');
    rescore.disabled = true; rescore.textContent = '채점 중…';
    try { r.results[it.key] = await scoreItem(r, it); saveRunResults(r); viewResult(r.id); }
    catch (e) { toast('실패: ' + e.message, 5000); rescore.disabled = false; rescore.textContent = '다시 채점'; }
  } }, res ? '다시 채점' : '채점하기');
  wrap.appendChild(h('div', { class: 'row between' },
    h('div', { style: 'font-weight:800' }, it.n + '번 · ' + PART_INFO[it.part].name.split('· ')[1]),
    h('div', { class: 'row', style: 'gap:6px' },
      res && r.compare && typeof r.compare[it.key] === 'number' ? h('span', { class: 'pill ' + (res.score > r.compare[it.key] ? 'ok' : res.score < r.compare[it.key] ? 'bad' : 'navy') }, '이전 ' + r.compare[it.key] + ' → ' + res.score) : null,
      res ? h('span', { class: 'pill ' + scoreColor(res.score, maxOf(it)) }, res.score + ' / ' + maxOf(it)) : h('span', { class: 'pill warn' }, '미채점'))));
  const det = h('details', null, h('summary', { class: 'muted small', style: 'margin:6px 0' }, '문제 보기'), itemContent(it, true));
  wrap.appendChild(det);
  if (res) {
    if (res.summary_ko) wrap.appendChild(h('p', { style: 'font-weight:600' }, res.summary_ko));
    if (res.criteria) {
      const chips = Object.entries(res.criteria).filter(([, v]) => typeof v === 'number').map(([k, v]) => h('span', { class: 'pill ' + scoreColor(v, 3) }, (CRIT_KO[k] || k) + ' ' + v));
      if (chips.length) wrap.appendChild(h('div', { class: 'chips' }, chips));
    }
    if (res.transcript) wrap.appendChild(h('div', null, h('div', { class: 'sec-t' }, '🗣️ 내가 한 말'), h('div', { class: 'box en' }, res.transcript)));
    if ((res.missed_words || []).length) wrap.appendChild(h('div', null, h('div', { class: 'sec-t' }, '👂 놓치거나 어색한 단어'), h('div', { class: 'chips' }, res.missed_words.map(w => h('span', { class: 'pill bad en' }, w)))));
    if ((res.good_ko || []).length) wrap.appendChild(h('div', null, h('div', { class: 'sec-t' }, '👍 잘한 점'), h('ul', null, res.good_ko.map(x => h('li', null, x)))));
    if ((res.fix_ko || []).length) wrap.appendChild(h('div', null, h('div', { class: 'sec-t' }, '🔧 고칠 점'), h('ul', null, res.fix_ko.map(x => h('li', null, x)))));
    if ((res.corrections || []).length) wrap.appendChild(h('div', null, h('div', { class: 'sec-t' }, '✏️ 표현 고치기'),
      res.corrections.map(c => h('div', { class: 'corr en' }, h('s', null, c.original || ''), ' → ', h('b', null, c.better || ''), c.why_ko ? h('div', { class: 'muted small' }, c.why_ko) : null))));
    if (res.improved_answer) wrap.appendChild(h('div', null, h('div', { class: 'row between' }, h('div', { class: 'sec-t' }, '🪄 내 답 다듬은 버전'), h('div', { class: 'row', style: 'gap:6px' }, speakBtn(res.improved_answer), h('button', { class: 'btn sm ghost', onclick: () => addMyLine(res.improved_answer, it.n + '번 다듬은 답') }, '📌'))), h('div', { class: 'box en' }, res.improved_answer), shadowWidget(res.improved_answer)));
    if (res.model_answer) { const ma = res.model_answer.replace(/\//g, ',').replace(/\s+,/g, ','); wrap.appendChild(h('div', null, h('div', { class: 'row between' }, h('div', { class: 'sec-t' }, '⭐ 모범 답안'), h('div', { class: 'row', style: 'gap:6px' }, speakBtn(ma), h('button', { class: 'btn sm ghost', onclick: () => addMyLine(ma, it.n + '번 모범 답안') }, '📌'))), h('div', { class: 'box en' }, res.model_answer), shadowWidget(ma))); }
  }
  const groupItems = it.group ? TESTS.find(t => t.id === it.testId).items.filter(x => x.group === it.group) : [it];
  const retry = h('button', { class: 'btn sm ghost', onclick: () => {
    const cmp = {}; groupItems.forEach(x => { const rr = r.results[x.key]; if (rr) cmp[x.key] = rr.score; });
    startRun('practice', '다시 답하기 · ' + it.n + '번' + (groupItems.length > 1 ? ' 묶음' : ''), groupItems, cmp);
  } }, '↺ 다시 답하기');
  wrap.appendChild(h('div', { class: 'row', style: 'margin-top:10px;flex-wrap:wrap' }, play, rescore, retry));
  return wrap;
}

/* ---------- 마이노트 ---------- */
function viewNotes() {
  const hs = history();
  const crit = {}; const partAgg = {}; const corrections = []; const weakQs = [];
  hs.forEach(r => Object.entries(r.results || {}).forEach(([key, res]) => {
    const it = itemByKey(key); if (!it || !res) return;
    if (res.criteria) Object.entries(res.criteria).forEach(([k, v]) => { if (typeof v === 'number') { (crit[k] = crit[k] || []).push(v); } });
    (partAgg[it.part] = partAgg[it.part] || []).push(res.score / maxOf(it));
    (res.corrections || []).forEach(c => corrections.push(Object.assign({ at: res.at || r.at }, c)));
    if (res.score / maxOf(it) < 0.67) weakQs.push({ r, it, res });
  }));
  const avg = a => a.reduce((x, y) => x + y, 0) / a.length;
  const critRows = Object.entries(crit).map(([k, a]) => [k, avg(a)]).sort((a, b) => a[1] - b[1]);
  const partRows = Object.entries(partAgg).map(([p, a]) => [p, avg(a)]).sort((a, b) => a[1] - b[1]);
  const weakest = partRows[0];
  const rep0 = store.get('report', null);
  const repBox = h('div');
  function showReport(rp) {
    repBox.innerHTML = '';
    if (!rp) return;
    repBox.appendChild(h('div', null,
      h('p', { class: 'muted small' }, fmtDate(rp.at) + ' 기준'),
      h('p', { style: 'font-weight:700' }, rp.summary_ko || ''),
      (rp.weaknesses || []).map((w, i) => h('div', { class: 'box', style: 'margin:8px 0' }, h('b', null, (i + 1) + '. ' + (w.title || '')), h('div', { class: 'small' }, w.why || ''), w.practice ? h('div', { class: 'small', style: 'margin-top:4px' }, '👉 ' + w.practice) : null)),
      (rp.plan_ko || []).length ? h('div', null, h('div', { class: 'sec-t' }, '🗓️ 이번 주 이렇게'), h('ol', { class: 'small' }, rp.plan_ko.map(x => h('li', null, x)))) : null,
      (rp.phrases || []).length ? h('div', null, h('div', { class: 'sec-t' }, '💬 외워 둘 표현'), rp.phrases.map(x => h('div', { class: 'row', style: 'margin:4px 0' }, h('button', { class: 'btn sm ghost', onclick: () => speak(x) }, '🔊'), h('span', { class: 'en' }, x), h('button', { class: 'btn sm ghost', onclick: () => addMyLine(x, 'AI 리포트') }, '📌')))) : null));
  }
  showReport(rep0);
  const repBtn = h('button', { class: 'btn', onclick: async () => {
    if (!S.apiKey) return go('#settings');
    repBtn.disabled = true; repBtn.textContent = 'AI가 분석하는 중… (20초쯤)';
    try {
      const data = { target: S.target, examInDays: dday(), parts: partRows.map(([p, v]) => ({ part: PART_INFO[p].name, avgPercent: Math.round(v * 100) })), criteria: critRows.map(([k, v]) => ({ item: CRIT_KO[k] || k, avgOf3: +v.toFixed(2) })),
        recentFix: hs.slice(0, 8).flatMap(r => Object.values(r.results || {}).flatMap(x => x.fix_ko || [])).slice(0, 40),
        recentCorrections: corrections.slice(0, 25).map(c => ({ wrong: c.original, better: c.better })) };
      const prompt = `You are a TOEIC Speaking coach for a Korean learner. Based on this practice data (JSON), write a personal weakness report in Korean (부드러운 존댓말, 짧고 구체적으로).\n${JSON.stringify(data)}\nReturn ONLY JSON: {"summary_ko":"지금 실력과 목표까지 한두 문장","weaknesses":[{"title":"약점 이름","why":"근거(데이터에서)","practice":"바로 할 연습 1개"}],"plan_ko":["이번 주 할 일 3~5개, 앱 기능(파트별 연습·미니테스트·템플릿 따라 말하기)으로"],"phrases":["외워 둘 영어 표현 5개"]}`;
      const rp = await gemini([{ text: prompt }]); rp.at = Date.now(); store.set('report', rp); showReport(rp);
    } catch (e) { toast('실패: ' + e.message, 5000); }
    repBtn.disabled = false; repBtn.textContent = '🤖 AI 약점 리포트 다시 만들기';
  } }, rep0 ? '🤖 AI 약점 리포트 다시 만들기' : '🤖 AI 약점 리포트 만들기');
  mount(topbar('마이노트'),
    hs.length ? h('div', { class: 'card' }, h('h3', null, '🧑‍🏫 1:1 약점 리포트'), h('p', { class: 'muted small' }, '지금까지 푼 기록을 AI가 읽고 약점·이번 주 할 일·외울 표현을 정리해 줘요.'), repBtn, repBox) : null,
    !hs.length ? h('div', { class: 'card' }, h('p', null, '아직 기록이 없어요. 미니테스트부터 풀어 보세요!'), h('button', { class: 'btn', onclick: startMini }, '⚡ 미니테스트')) : null,
    weakest ? h('div', { class: 'card' }, h('h3', null, '🎯 지금 제일 약한 파트'), h('p', null, h('b', null, PART_INFO[weakest[0]].name), ' — 평균 ' + Math.round(weakest[1] * 100) + '%'),
      h('button', { class: 'btn', onclick: () => go('#practice/' + weakest[0]) }, '이 파트 연습하기')) : null,
    critRows.length ? h('div', { class: 'card' }, h('h3', null, '📊 항목별 평균 (3점 만점)'), critRows.map(([k, v]) => h('div', { class: 'pb', style: 'margin:8px 0' }, h('div', { class: 'row between small' }, h('span', null, CRIT_KO[k] || k), h('b', null, v.toFixed(1))), h('div', { class: 'bar' }, h('i', { style: `width:${Math.round(v / 3 * 100)}%` }))))) : null,
    weakQs.length ? h('div', { class: 'card' }, h('h3', null, '🔁 다시 풀 문항 (점수 낮은 것)'), h('div', { class: 'list' }, weakQs.slice(0, 15).map(({ r, it, res }) => h('div', { class: 'item' },
      h('div', { class: 'grow' }, h('div', { style: 'font-weight:700' }, it.n + '번 · ' + PART_INFO[it.part].name.split('· ')[1]), h('div', { class: 'muted small' }, r.title + ' · ' + res.score + '/' + maxOf(it))),
      h('button', { class: 'btn sm ghost', onclick: () => startRun('practice', '오답 다시 풀기', it.group ? TESTS.find(t => t.id === it.testId).items.filter(x => x.group === it.group) : [it]) }, '다시'))))) : null,
    corrections.length ? h('div', { class: 'card' }, h('h3', null, '✏️ 표현 노트'), corrections.slice(0, 40).map(c => h('div', { class: 'corr en' }, h('s', null, c.original || ''), ' → ', h('b', null, c.better || ''), ' ', h('button', { class: 'btn sm ghost', style: 'padding:2px 8px', onclick: () => speak(c.better) }, '🔊'), c.why_ko ? h('div', { class: 'muted small' }, c.why_ko) : null))) : null
  );
}

/* ---------- 따라 말하기(쉐도잉) 위젯 ---------- */
let shadowBusy = false;
function shadowWidget(text) {
  const out = h('div', { class: 'muted small' });
  const btn = h('button', { class: 'btn sm ghost' }, '🎙️ 따라 말하기');
  let lastBlob = null;
  btn.addEventListener('click', async () => {
    if (shadowBusy && btn.dataset.on !== '1') return toast('다른 녹음이 진행 중이에요');
    if (btn.dataset.on === '1') { // 멈춤
      btn.dataset.on = ''; btn.textContent = '🎙️ 따라 말하기';
      const b = await rec.stop(); rec.release(); shadowBusy = false;
      if (!b || !b.size) { out.textContent = '녹음이 안 됐어요.'; return; }
      lastBlob = b; out.innerHTML = '';
      out.appendChild(h('div', { class: 'row', style: 'flex-wrap:wrap;margin-top:6px' },
        h('button', { class: 'btn sm ghost', onclick: () => speak(text) }, '🔊 원래 문장'),
        h('button', { class: 'btn sm ghost', onclick: () => new Audio(URL.createObjectURL(lastBlob)).play() }, '▶ 내 목소리'),
        h('button', { class: 'btn sm ghost', onclick: async (e) => {
          if (!S.apiKey) return go('#settings');
          const bb = e.currentTarget; bb.disabled = true; bb.textContent = 'AI 듣는 중…';
          try { const r = await shadowCheck(text, lastBlob); bb.remove(); out.appendChild(h('div', { class: 'box', style: 'margin-top:6px' }, h('b', null, '발음 ' + r.pronunciation + '/3 · 억양 ' + r.intonation + '/3 · 유창성 ' + r.fluency + '/3'), h('div', null, r.feedback_ko || ''), (r.words || []).length ? h('div', { class: 'chips' }, r.words.map(w => h('span', { class: 'pill bad en' }, w))) : null)); }
          catch (er) { bb.disabled = false; bb.textContent = '🤖 AI 발음 체크'; toast('실패: ' + er.message, 4000); }
        } }, '🤖 AI 발음 체크')));
      return;
    }
    snd.unlock(); shadowBusy = true;
    try { await speak(text); await rec.start(); btn.dataset.on = '1'; btn.textContent = '⏹ 다 말했어요'; out.textContent = '듣고 똑같이 따라 말해 보세요… 🎙️'; }
    catch (e) { shadowBusy = false; out.textContent = '마이크를 쓸 수 없어요: ' + (e.message || e.name); }
  });
  return h('div', { style: 'margin:4px 0 2px' }, btn, out);
}
async function shadowCheck(text, blob) {
  let part;
  try { const w = await toWav16k(blob); part = { inline_data: { mime_type: 'audio/wav', data: await blobToB64(w.blob) } }; }
  catch (e) { part = { inline_data: { mime_type: (blob.type || 'audio/mp4').split(';')[0], data: await blobToB64(blob) } }; }
  const prompt = `A Korean learner is shadowing (repeating) this English sentence for TOEIC Speaking practice:\n"${text}"\nListen to the recording and rate pronunciation, intonation/stress and fluency (0-3 each).\nReturn ONLY JSON: {"pronunciation":0-3,"intonation":0-3,"fluency":0-3,"words":["mispronounced or skipped words"],"feedback_ko":"1~2문장, 부드러운 존댓말, 구체적으로"}`;
  return gemini([{ text: prompt }, part]);
}

/* ---------- 내 문장 (나만의 템플릿) ---------- */
function myLines() { return store.get('my_lines', []); }
function addMyLine(text, from) {
  const t = String(text || '').trim(); if (!t) return;
  const ls = myLines(); if (ls.some(l => l.text === t)) return toast('이미 저장돼 있어요');
  ls.unshift({ text: t, from: from || '', at: Date.now() }); store.set('my_lines', ls.slice(0, 200)); toast('📌 내 문장에 저장했어요');
}

/* ---------- 만능 템플릿 + 따라 말하기 ---------- */
function viewTemplates() {
  const input = h('textarea', { rows: 2, placeholder: '자주 쓸 영어 문장을 적어 두세요 (예: That\'s a good question.)' });
  const mine = myLines();
  const myCard = h('div', { class: 'card' },
    h('h3', null, '📌 내 문장 (' + mine.length + ')'),
    h('p', { class: 'muted small' }, '결과 화면의 모범 답안·다듬은 답도 "📌 저장"으로 여기에 모여요.'),
    input, h('button', { class: 'btn sm', style: 'margin-top:6px', onclick: () => { addMyLine(input.value, '직접'); viewTemplates(); } }, '저장'),
    mine.map((l, i) => h('div', { style: 'border-top:1px solid var(--line);padding:8px 0;margin-top:8px' },
      h('div', { class: 'en' }, l.text),
      h('div', { class: 'row', style: 'flex-wrap:wrap;margin-top:4px' },
        h('button', { class: 'btn sm ghost', onclick: () => speak(l.text) }, '🔊'),
        h('button', { class: 'btn sm ghost', style: 'color:var(--bad)', onclick: () => { const ls = myLines(); ls.splice(i, 1); store.set('my_lines', ls); viewTemplates(); } }, '삭제'),
        l.from ? h('span', { class: 'muted small' }, l.from) : null),
      shadowWidget(l.text))));
  mount(topbar('만능 템플릿'),
    h('div', { class: 'card' }, h('p', { class: 'muted small' }, '🔊로 듣고 🎙️로 따라 말해 보세요(쉐도잉). 녹음한 내 목소리를 원래 문장과 비교하고, AI가 발음을 체크해 줘요.')),
    myCard,
    TEMPLATES.map(t => h('div', { class: 'card' },
      h('div', { class: 'row between' }, h('h3', null, t.title), h('button', { class: 'btn sm ghost', onclick: async () => { for (const l of t.lines) { await speak(l); await sleep(1800); } } }, '▶ 전체')),
      h('ul', { class: 'small' }, t.tips.map(x => h('li', null, x))),
      t.lines.map(l => h('div', { style: 'border-top:1px solid var(--line);padding:8px 0' },
        h('div', { class: 'row', style: 'align-items:flex-start' }, h('button', { class: 'btn sm ghost', style: 'flex:none', onclick: () => speak(l) }, '🔊'), h('div', { class: 'en', style: 'flex:1' }, l), h('button', { class: 'btn sm ghost', style: 'flex:none', onclick: () => addMyLine(l, t.title) }, '📌')),
        shadowWidget(l))))));
}

/* ---------- 학습 플랜 ---------- */
function viewPlan() {
  const d = dday();
  if (d == null || d < 0) {
    mount(topbar('학습 플랜'), h('div', { class: 'card' }, h('p', null, '시험 날짜를 정하면 날짜별 계획을 만들어 드려요.'), h('button', { class: 'btn', onclick: () => go('#setup') }, '시험 날짜 정하기')));
    return;
  }
  const notes = (() => { const agg = {}; history().forEach(r => Object.entries(r.results || {}).forEach(([k, res]) => { const it = itemByKey(k); if (it && res) (agg[it.part] = agg[it.part] || []).push(res.score / maxOf(it)); })); const rows = Object.entries(agg).map(([p, a]) => [Number(p), a.reduce((x, y) => x + y, 0) / a.length]).sort((a, b) => a[1] - b[1]); return rows; })();
  const weak = notes.length ? notes[0][0] : 5;
  const days = Math.min(Math.max(d, 1), 30);
  const done = store.get('plan_done', {});
  const plan = [];
  let mock = 1; const cyc = [1, 2, 3, 4, 5];
  for (let i = 0; i < days; i++) {
    const date = new Date(); date.setDate(date.getDate() + i);
    let task;
    if (i === 0 && !history().length) task = { t: '⚡ 미니테스트로 실력 진단', href: '#mini' };
    else if (i === days - 1 && days > 1) task = { t: '🧩 만능 템플릿 전체 따라 말하기 + 일찍 자기', href: '#templates' };
    else if (i % 3 === 1 && mock <= TESTS.length) { task = { t: '📝 ' + TESTS[mock - 1].title, href: '#tests' }; mock++; }
    else if (i % 3 === 2) task = { t: '🎯 약점 파트 연습: ' + PART_INFO[weak].name, href: '#practice/' + weak };
    else { const p = cyc[i % 5]; task = { t: '🎯 ' + PART_INFO[p].name + ' 2세트 + 템플릿', href: '#practice/' + p }; }
    const key = date.toISOString().slice(0, 10);
    plan.push(Object.assign({ key, label: `${date.getMonth() + 1}/${date.getDate()} (${'일월화수목금토'[date.getDay()]})` }, task));
  }
  mount(topbar('학습 플랜'),
    h('div', { class: 'card' }, h('div', { class: 'row between' }, h('h3', null, '시험까지 ' + (d === 0 ? '오늘!' : d + '일')), h('span', { class: 'pill navy' }, '목표 ' + S.target)), h('p', { class: 'muted small' }, '하루 20~30분 기준. 약한 파트(' + PART_INFO[weak].name + ')를 더 자주 넣었어요.')),
    h('div', { class: 'card' }, plan.map(p => {
      const cb = h('input', { type: 'checkbox', checked: !!done[p.key] });
      const row = h('div', { class: 'plan-day' + (done[p.key] ? ' done' : '') }, cb, h('div', { class: 'grow', style: 'flex:1' }, h('div', { class: 'muted small' }, p.label), h('div', { class: 't', style: 'font-weight:700' }, p.t)), h('button', { class: 'btn sm ghost', onclick: () => go(p.href) }, '하기'));
      cb.addEventListener('change', () => { done[p.key] = cb.checked; store.set('plan_done', done); row.classList.toggle('done', cb.checked); });
      return row;
    })));
}

/* ---------- 미니테스트 ---------- */
function startMini() { const m = miniTest(history().length); startRun('mini', m.title, m.items); }
function viewMini() {
  mount(topbar('미니테스트'), h('div', { class: 'card' }, h('h3', null, '⚡ 5문항 · 약 6분'), h('p', { class: 'muted' }, '파트마다 1문항씩 풀고 AI가 예상 등급을 알려줘요. 실력 진단용으로 좋아요.'), h('button', { class: 'btn', onclick: startMini }, '시작하기')));
}

/* ---------- 기록 전체 ---------- */
function viewHistory() {
  const hs = history();
  mount(topbar('전체 기록'), h('div', { class: 'card' }, hs.length ? h('div', { class: 'list' }, hs.map(recordRow)) : h('p', { class: 'muted' }, '아직 기록이 없어요.')));
}

/* ---------- 설정 ---------- */
function viewSettings() {
  const key = h('input', { type: 'password', value: S.apiKey, placeholder: 'AIza로 시작하는 키', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false' });
  const keyMsg = h('div', { class: 'muted small' });
  const model = h('input', { value: S.model, placeholder: 'auto' });
  const rate = h('select', null, [['0.8', '천천히'], ['0.95', '보통'], ['1.05', '빠르게(실전보다)']].map(([v, l]) => h('option', { value: v, selected: String(S.ttsRate) === v }, l)));
  const showQ = h('input', { type: 'checkbox', checked: S.showInfoQ, style: 'width:auto' });
  const keepMic = h('input', { type: 'checkbox', checked: S.keepMic, style: 'width:auto' });
  const noiseCb = h('input', { type: 'checkbox', checked: S.noise, style: 'width:auto' });
  mount(topbar('설정'),
    h('div', { class: 'card' },
      h('h3', null, '🤖 AI 채점 키 (Google Gemini)'),
      h('p', { class: 'muted small' }, '키는 이 폰에만 저장되고, 채점할 때만 구글로 바로 보내져요.'),
      key,
      h('div', { class: 'row', style: 'margin-top:8px;flex-wrap:wrap' },
        h('button', { class: 'btn sm ghost', onclick: () => { key.type = key.type === 'password' ? 'text' : 'password'; } }, '보기'),
        h('button', { class: 'btn sm ghost', onclick: async () => { keyMsg.textContent = '확인 중…'; try { const ms = await listModels(key.value.trim()); S.apiKey = key.value.trim(); saveSettings(); store.del('model_cache'); const m = await resolveModel(true); keyMsg.textContent = '✅ 연결됨 · 채점 모델: ' + m + ' (전체 ' + ms.length + '개)'; } catch (e) { keyMsg.textContent = '❌ ' + e.message; } } }, '키 확인·저장')),
      keyMsg,
      h('label', null, '채점 모델 (보통은 auto)'), model),
    h('div', { class: 'card' },
      h('h3', null, '🎧 시험 설정'),
      h('label', null, '질문 읽어주는 속도'), rate,
      h('label', { class: 'row', style: 'font-weight:600' }, showQ, ' 8~10번 질문을 글로도 보기 (실제 시험엔 안 보여요)'),
      h('label', { class: 'row', style: 'font-weight:600' }, keepMic, ' 시험 내내 마이크 켜 두기 (마이크 허용 창이 자주 뜰 때만)'),
      h('label', { class: 'row', style: 'font-weight:600' }, noiseCb, ' 시험장 소음 켜기 (옆사람 웅성거림처럼 낮은 잡음)'),
      h('button', { class: 'btn sm ghost', style: 'margin-top:8px', onclick: () => { snd.unlock(); speak('This is a sample question. How often do you go to a coffee shop?'); } }, '🔊 목소리 들어보기')),
    h('button', { class: 'btn', onclick: () => {
      S.apiKey = key.value.trim(); S.model = model.value.trim() || 'auto'; S.ttsRate = parseFloat(rate.value); S.showInfoQ = showQ.checked; S.keepMic = keepMic.checked; S.noise = noiseCb.checked;
      saveSettings(); store.del('model_cache'); toast('저장했어요'); go('#home');
    } }, '저장'),
    h('div', { class: 'card' },
      h('button', { class: 'btn ghost', onclick: () => go('#setup') }, '이름·시험일·목표 바꾸기'),
      h('button', { class: 'btn ghost', style: 'margin-top:8px', onclick: () => {
        const blob = new Blob([JSON.stringify({ settings: Object.assign({}, S, { apiKey: '' }), history: history() }, null, 1)], { type: 'application/json' });
        const a = h('a', { href: URL.createObjectURL(blob), download: 'malmun-backup.json' }); document.body.appendChild(a); a.click(); a.remove();
      } }, '기록 내보내기'),
      h('button', { class: 'btn ghost', style: 'margin-top:8px;color:var(--bad)', onclick: async () => {
        if (!confirm('기록과 녹음을 모두 지울까요? (키·설정은 남아요)')) return;
        store.set('history', []); store.set('plan_done', {}); await idb.clear(); toast('지웠어요'); go('#home');
      } }, '기록 모두 지우기')),
    h('div', { class: 'foot' }, APP_NAME + ' v' + VERSION + ' · 사진: Unsplash · 문제는 연습용으로 새로 쓴 것이에요'));
}

/* ---------- 라우터 ---------- */
// 다른 파일(templates.js, practice.js 등)이 화면을 더하거나 덮어쓸 때: registerRoute('이름', (b, c) => { ... })
const ROUTES = {};
function registerRoute(name, fn) { ROUTES[name] = fn; }
function route() {
  const hsh = location.hash || '#home';
  if (RUN && hsh !== '#run') { RUN.stop = true; stopSpeak(); }
  if (!S.onboarded && hsh !== '#setup') return viewSetup(false);
  const [, a, b, c] = hsh.split(/[#/]/);
  if (ROUTES[a]) return ROUTES[a](b, c);
  switch (a) {
    case 'setup': return viewSetup(S.onboarded);
    case 'tests': return viewTests();
    case 'practice': return viewPractice(b);
    case 'mini': return viewMini();
    case 'run': if (!RUN) return go('#home'); return;
    case 'result': return c === 'score' ? viewScoring(b) : viewResult(b);
    case 'notes': return viewNotes();
    case 'templates': return viewTemplates();
    case 'plan': return viewPlan();
    case 'history': return viewHistory();
    case 'settings': return viewSettings();
    default: return viewHome();
  }
}
window.addEventListener('hashchange', route);
document.addEventListener('touchend', function once() { snd.unlock(); document.removeEventListener('touchend', once); }, { passive: true });
document.addEventListener('click', function once2() { snd.unlock(); document.removeEventListener('click', once2); });
document.addEventListener('visibilitychange', () => { if (!document.hidden && RUN) toast('시험 중엔 앱을 나가지 마세요 — 녹음이 끊길 수 있어요', 3500); });
document.addEventListener('DOMContentLoaded', route); // 모든 스크립트(모듈)를 읽은 뒤 첫 화면

if ('serviceWorker' in navigator) { window.addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => {}); }); }
