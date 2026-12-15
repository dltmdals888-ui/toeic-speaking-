/* 말문 — 토익스피킹 연습 웹앱 v1
   - 문제: questions.js (새로 쓴 연습 문제)
   - 녹음: MediaRecorder → 16kHz WAV로 바꿔 채점에 보냄
   - 채점: 구글 Gemini API (키는 이 폰에만 저장, 서버 없음)
*/
'use strict';

const APP_NAME = '말문';
const VERSION = '3.6.0';
const $app = document.getElementById('app');
const FAST = /[?&]fast=1/.test(location.search) ? 0.08 : 1; // 점검용: 시간 줄이기

/* ---------- 저장 ---------- */
const store = {
  get(k, d) { try { const v = localStorage.getItem('mm_' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('mm_' + k, JSON.stringify(v)); return true; } catch (e) { toast('저장 공간이 부족해요'); return false; } },
  del(k) { try { localStorage.removeItem('mm_' + k); } catch (e) {} }
};
const DEFAULTS = { name: '', apiKey: '', model: 'auto', examDate: '', target: 'IH', ttsRate: 0.95, showInfoQ: false, keepMic: false, noise: false, onboarded: false, pretest: true, skipDirections: false, voiceMode: 'auto', aiVoice: true };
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
function mount(...nodes) { $app.innerHTML = ''; nodes.flat().forEach(n => n && $app.appendChild(n)); window.scrollTo(0, 0); renderTabbar(); }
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
function todayKey() { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }

/* ---------- 하단 탭 바 ---------- */
const TAB_LIST = [
  ['home', '🏠', '홈'],
  ['tests', '📝', '모의고사'],
  ['templates', '🧩', '템플릿'],
  ['practice', '🎯', '실전문제'],
  ['notes', '📒', '마이노트']
];
const TAB_HASHES = ['home', 'tests', 'templates', 'practice', 'notes', 'plan', 'history'];
let hideTabs = false;
function tabWord() { const w = (location.hash || '#home').replace(/^#/, '').split('/')[0]; return w || 'home'; }
function renderTabbar() {
  const old = document.querySelector('.tabbar'); if (old) old.remove();
  const w = tabWord();
  if (hideTabs || !S.onboarded || !TAB_HASHES.includes(w) || (location.hash || '').includes('/')) return;
  const bar = h('nav', { class: 'tabbar', 'aria-label': '하단 메뉴' },
    h('div', { class: 'tabbar-in' }, TAB_LIST.map(([key, ico, label]) =>
      h('button', { class: 'tab' + (w === key ? ' on' : ''), onclick: () => go('#' + key) },
        h('span', { class: 't-ico' }, ico), h('span', { class: 't-lb' }, label)))));
  document.body.appendChild(bar);
}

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
// 등급별 설명 (직접 쓴 두 문장)
const LEVEL_DESC = {
  AH: ['거의 모든 상황에서 자연스럽고 정확하게 말할 수 있는 최상위 수준이에요.', '억양과 유창성까지 안정적이라 실전에서도 높은 점수를 기대할 수 있어요.'],
  AM: ['복잡한 주제도 논리적으로 잘 풀어내는 아주 높은 수준이에요.', '표현을 조금만 더 다듬으면 최상위 등급도 충분히 노려볼 수 있어요.'],
  AL: ['대부분의 질문에 자신감 있게 답할 수 있는 수준이에요.', '어휘와 문장의 폭을 넓히면 더 높은 등급으로 올라갈 수 있어요.'],
  IH: ['익숙한 주제는 매끄럽게 이어 말할 수 있는 수준이에요.', '이유와 예시를 조금 더 구체적으로 붙이면 답변이 한층 탄탄해져요.'],
  IM3: ['기본 답변은 잘 이어 가는 수준이에요.', '문장을 조금 더 길게 잇고 다양한 표현을 써 보세요.'],
  IM2: ['핵심은 전달하지만 문장이 짧아지기 쉬운 수준이에요.', '자주 쓰는 표현을 템플릿으로 익히면 큰 도움이 돼요.'],
  IM1: ['간단한 질문에는 답할 수 있는 기초 수준이에요.', '문장 구조와 발음을 차근차근 다져 보세요.'],
  IL: ['기초 표현으로 짧게 답하는 단계예요.', '모범 답안을 따라 말하며 기본 문장 틀을 먼저 익혀 보세요.'],
  NH: ['아직 문장으로 길게 이어 말하기가 어려운 단계예요.', '짧은 문장부터 소리 내어 반복해 보세요.'],
  NM: ['기본 단어와 문장 패턴을 익히는 단계예요.', '매일 조금씩 따라 말하기로 입에 붙여 보세요.'],
  NL: ['영어 말하기의 첫걸음 단계예요.', '부담 갖지 말고 아는 표현부터 천천히 말해 보세요.']
};
// 반원 게이지 SVG (고정 문자열만 innerHTML에 넣음)
function semicircleGaugeHTML(frac, opts = {}) {
  const r = 88, cx = 100, cy = 100, len = Math.PI * r;
  const f = Math.max(0, Math.min(1, Number(frac) || 0));
  const sw = opts.stroke || 16;
  const d = `M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`;
  return `<svg viewBox="0 0 200 112" style="width:100%;max-width:${opts.max || 280}px;height:auto;display:block;margin:0 auto"><path d="${d}" fill="none" stroke="#ece4da" stroke-width="${sw}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="var(--accent)" stroke-width="${sw}" stroke-linecap="round" stroke-dasharray="${len}" stroke-dashoffset="${len * (1 - f)}"/></svg>`;
}
function gaugeBox(frac, centerKids, opts = {}) {
  const wrap = h('div', { class: 'gauge-wrap', style: opts.style || '' });
  wrap.innerHTML = semicircleGaugeHTML(frac, opts);
  if (centerKids) wrap.appendChild(h('div', { class: 'gauge-center' }, centerKids));
  return wrap;
}
// 문항 점수 (0~3, 파트5는 0~5). criteria 숫자 평균, 없으면 score
function decScore(res, it) {
  if (!res) return null;
  if (it && it.part === 5) return typeof res.score === 'number' ? res.score : null;
  const vals = Object.values(res.criteria || {}).filter(v => typeof v === 'number');
  if (vals.length) return Math.round(vals.reduce((a, b) => a + b, 0) / vals.length * 10) / 10;
  return typeof res.score === 'number' ? res.score : null;
}

/* ---------- 소리 ---------- */
function audioMode(kind) { // 아이폰 마이크와 충돌해서 'playback'은 쓰지 않는다. 재생은 미디어 플레이어라 무음 스위치와 상관없음
  try { if (navigator.audioSession) navigator.audioSession.type = kind === 'play-and-record' ? 'play-and-record' : 'auto'; } catch (e) {}
}
const snd = {
  ctx: null,
  unlock() {
    audioMode('playback'); try { player.bless(); } catch (e) {}
    try { if (!this.beepEl) { this.beepEl = new Audio(); this.beepEl.setAttribute('playsinline', ''); } if (this.beepEl.paused && !this.beepEl.src) { this.beepEl.src = wavURL(new Int16Array(400), 8000); const p = this.beepEl.play(); if (p && p.catch) p.catch(() => {}); } } catch (e) {}
    try {
      if (!this.ctx) { const C = window.AudioContext || window.webkitAudioContext; if (C) this.ctx = new C(); }
      if (this.ctx && this.ctx.state !== 'running') this.ctx.resume();
    } catch (e) {}
    try { if ('speechSynthesis' in window) { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); } } catch (e) {}
  },
  beepEl: null, beepUrls: {},
  beep(freq = 880, dur = 0.35) { // 미디어 플레이어로 울린다(무음 스위치에 안 막힘)
    return new Promise(res => {
      try {
        const k = freq + '_' + dur;
        if (!this.beepUrls[k]) { const rate = 22050, n = Math.floor(rate * dur), d = new Int16Array(n);
          for (let i = 0; i < n; i++) { const env = Math.min(1, i / (rate * 0.02), (n - i) / (rate * 0.06)); d[i] = Math.round(Math.sin(2 * Math.PI * freq * i / rate) * env * 12000); }
          this.beepUrls[k] = wavURL(d, rate); }
        if (!this.beepEl) { this.beepEl = new Audio(); this.beepEl.setAttribute('playsinline', ''); }
        const a = this.beepEl; a.src = this.beepUrls[k]; const p = a.play(); if (p && p.catch) p.catch(() => {});
      } catch (e) {}
      setTimeout(res, (dur + 0.1) * 1000);
    });
  }
};

/* ---------- 목소리: ① 미리 녹음한 성우 음성(audio/) ② 제미나이 AI 음성(그때그때 생기는 글) ③ 기기 음성 ---------- */
function vnorm(t) { return String(t || '').trim().replace(/\s+/g, ' '); }
function vkey(t) { // tools/tts_build.js 와 똑같아야 함
  t = vnorm(t); let a = 2166136261, b = 5381;
  for (let i = 0; i < t.length; i++) { const c = t.charCodeAt(i); a = Math.imul(a ^ c, 16777619) >>> 0; b = (Math.imul(b, 33) + c) >>> 0; }
  return ('0000000' + a.toString(16)).slice(-8) + ('0000000' + b.toString(16)).slice(-8);
}
function audioCtx() {
  if (!snd.ctx) { try { const C = window.AudioContext || window.webkitAudioContext; if (C) snd.ctx = new C(); } catch (e) {} }
  if (snd.ctx && snd.ctx.state !== 'running') { try { snd.ctx.resume(); } catch (e) {} }
  return snd.ctx;
}
function decodeAB(ab) {
  const c = audioCtx(); if (!c) return Promise.reject(new Error('소리 장치 없음'));
  return new Promise((res, rej) => { try { const p = c.decodeAudioData(ab, res, rej); if (p && p.then) p.then(res, rej); } catch (e) { rej(e); } });
}
// 아이폰: 웹오디오는 무음 스위치에 막히고 녹음 뒤 멈추기도 해서, 미디어 플레이어(<audio>) 하나를 터치로 깨워 두고 계속 재사용한다.
function wavURL(int16, rate) {
  const n = int16.length, dv = new DataView(new ArrayBuffer(44 + n * 2));
  const w = (o, t) => { for (let i = 0; i < t.length; i++) dv.setUint8(o + i, t.charCodeAt(i)); };
  w(0, 'RIFF'); dv.setUint32(4, 36 + n * 2, true); w(8, 'WAVE'); w(12, 'fmt '); dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true);
  dv.setUint32(24, rate, true); dv.setUint32(28, rate * 2, true); dv.setUint16(32, 2, true); dv.setUint16(34, 16, true); w(36, 'data'); dv.setUint32(40, n * 2, true);
  for (let i = 0; i < n; i++) dv.setInt16(44 + i * 2, int16[i], true);
  return URL.createObjectURL(new Blob([dv], { type: 'audio/wav' }));
}
const player = {
  el: null, silent: null, blessed: false,
  get() { if (!this.el) { const a = new Audio(); a.preload = 'auto'; a.setAttribute('playsinline', ''); a.setAttribute('webkit-playsinline', ''); this.el = a; } return this.el; },
  idleT: null,
  // 클립 사이에 소리 없는 오디오를 계속 틀어 둔다 → 아이폰이 멜론·유튜브 같은 다른 앱 음악을 다시 켜지 않음
  hold(ms) {
    const a = this.get(); clearTimeout(this.idleT);
    if (!this.silent) this.silent = wavURL(new Int16Array(800), 8000);
    try { if (a.src !== this.silent || a.paused) { a.loop = true; a.src = this.silent; const p = a.play(); if (p && p.catch) p.catch(() => {}); } } catch (e) {}
    this.idleT = setTimeout(() => this.release(), ms || 25000);
  },
  release() { clearTimeout(this.idleT); const a = this.el; if (a && a.src === this.silent) { try { a.pause(); } catch (e) {} } if (a) a.loop = false; },
  bless() { // 터치 안에서만 부른다
    const a = this.get(); if (this.blessed || !a.paused) return;
    if (!this.silent) this.silent = wavURL(new Int16Array(800), 8000);
    try { a.src = this.silent; const p = a.play(); if (p && p.then) p.then(() => { this.blessed = true; }).catch(() => {}); } catch (e) {}
  }
};
const voice = {
  idx: null, idxP: null, cur: null, token: 0, warm: new Set(),
  loadIndex() {
    if (!this.idxP) this.idxP = fetch('audio/index.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : { keys: [] })
      .then(j => { this.idx = new Set(j.keys || []); return this.idx; }).catch(() => { this.idxP = null; this.idx = this.idx || new Set(); return this.idx; });
    return this.idxP;
  },
  has(t) { return !!(this.idx && this.idx.has(vkey(t))); },
  url(t) { return 'audio/' + vkey(t) + '.mp3'; },
  prefetch(texts) { this.loadIndex().then(() => (texts || []).forEach(t => { if (t && this.has(t)) { const u = this.url(t); if (!this.warm.has(u)) { this.warm.add(u); fetch(u).catch(() => this.warm.delete(u)); } } })); },
  // 재생이 끝나면 resolve, 소리가 안 나면 reject(→ 폰 목소리로)
  play(url, rate) {
    return new Promise((res, rej) => {
      const a = player.get(); let done = false, started = false;
      const end = (ok, err) => { if (done) return; done = true; clearTimeout(t1); clearTimeout(t2); a.onended = a.onerror = a.onplaying = null; if (this.cur && this.cur.a === a) this.cur = null; if (ok) player.hold(typeof RUN !== 'undefined' && RUN ? 150000 : 25000); ok ? res() : rej(err || new Error('재생 실패')); };
      a.onended = () => end(true); a.onerror = () => end(false);
      a.onplaying = () => { started = true; clearTimeout(t1); };
      this.cur = { a, end };
      const r = rate || S.ttsRate || 0.95;
      clearTimeout(player.idleT); a.loop = false;
      try { a.pause(); } catch (e) {}
      a.src = url; try { a.preservesPitch = true; a.webkitPreservesPitch = true; } catch (e) {}
      a.playbackRate = r < 0.9 ? 0.85 : r > 1 ? 1.1 : 1; a.defaultPlaybackRate = a.playbackRate;
      let p; try { p = a.play(); } catch (e) { return end(false, e); }
      if (p && p.then) p.then(() => { started = true; player.blessed = true; }).catch(e => end(false, e));
      const t1 = setTimeout(() => { if (!started) { try { a.pause(); } catch (e) {} end(false, new Error('시작 안 됨')); } }, 5000);
      let t2 = setTimeout(() => end(true), 90000);
      a.ondurationchange = () => { if (isFinite(a.duration) && a.duration > 0) { clearTimeout(t2); t2 = setTimeout(() => end(true), (a.duration / (a.playbackRate || 1)) * 1000 + 4000); } };
      // 아이폰이 중간에 멈추면(전화·알림·녹음 전환) 'ended'가 안 와서 멈춰 버림 → 진행이 4초 없으면 넘어간다
      let lastT = -1, still = 0;
      const wd = setInterval(() => { if (done) return clearInterval(wd); if (!started) return; const ct = a.currentTime;
        if (Math.abs(ct - lastT) < 0.01) { still++; if (still === 2 && a.paused) { try { a.play().catch(() => {}); } catch (e) {} } if (still >= 4) { clearInterval(wd); end(true); } } else { still = 0; lastT = ct; } }, 1000);
    });
  },
  stop() { const c = this.cur; this.cur = null; if (c) { try { c.a.pause(); } catch (e) {} c.end(true); } }
};
// 제미나이 AI 음성 (모범 답안·다듬은 답처럼 그때그때 생기는 글). 무료 한도가 작아서 실패하면 그날은 기기 음성으로.
const aiVoice = {
  model: null,
  off() { return S.aiVoice === false || !S.apiKey || store.get('aivoice_off') === todayKey(); },
  async pickModel() {
    if (this.model) return this.model;
    let pick = 'gemini-2.5-flash-preview-tts';
    try {
      const ms = (await listModels(S.apiKey)).filter(n => /tts/.test(n));
      const flash = ms.filter(n => /flash/.test(n) && !/lite/.test(n)).sort((a, b) => verNum(b) - verNum(a));
      pick = flash[0] || ms.filter(n => /flash/.test(n))[0] || ms[0] || pick;
    } catch (e) {}
    return (this.model = pick);
  },
  urls: new Map(),
  async get(t) {
    const k = 'tts:' + vkey(t);
    if (this.urls.has(k)) return this.urls.get(k);
    let pcm = null; try { pcm = await idb.get(k); } catch (e) {}
    if (!pcm) {
      const model = await this.pickModel();
      const ctl = new AbortController(); const tm = setTimeout(() => ctl.abort(), 30000);
      let r;
      try {
        r = await fetch(API + '/models/' + model + ':generateContent', { method: 'POST', signal: ctl.signal,
          headers: { 'content-type': 'application/json', 'x-goog-api-key': S.apiKey },
          body: JSON.stringify({ contents: [{ parts: [{ text: 'Read this aloud like a friendly TOEIC Speaking test taker giving a model answer, in natural American English with clear intonation and a calm, moderate pace:\n' + t }] }],
            generationConfig: { responseModalities: ['AUDIO'], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } } } } }) });
      } finally { clearTimeout(tm); }
      if (!r.ok) { if (r.status === 429 || r.status === 403 || r.status === 404) { store.set('aivoice_off', todayKey()); if (r.status === 429) toast('오늘 AI 목소리 무료 한도를 다 썼어요. 내일까지는 폰 목소리로 읽어요', 5000); } throw new Error('AI 목소리 ' + r.status); }
      const j = await r.json();
      const part = (((j.candidates || [])[0] || {}).content || {}).parts || [];
      const inl = (part.find(x => x.inlineData || x.inline_data) || {}); const d = inl.inlineData || inl.inline_data;
      if (!d || !d.data) throw new Error('AI 목소리 없음');
      const rate = parseInt((/rate=(\d+)/.exec(d.mimeType || d.mime_type || '') || [])[1] || '24000', 10);
      const bin = atob(d.data); const u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
      pcm = { rate, data: u8.buffer };
      try { await idb.put(k, pcm); } catch (e) {}
    }
    const url = wavURL(new Int16Array(pcm.data.slice(0, pcm.data.byteLength - (pcm.data.byteLength % 2))), pcm.rate);
    this.urls.set(k, url); return url;
  }
};
let voiceCache = null;
function pickVoice() {
  if (!('speechSynthesis' in window)) return null;
  const vs = speechSynthesis.getVoices().filter(v => (v.lang || '').toLowerCase().replace('_', '-').startsWith('en')); if (!vs.length) return null;
  if (voiceCache && vs.includes(voiceCache)) return voiceCache;
  const good = ['Ava', 'Zoe', 'Evan', 'Nathan', 'Samantha', 'Allison', 'Susan', 'Tom', 'Serena', 'Daniel', 'Karen', 'Google US English', 'Microsoft Aria', 'Microsoft Jenny'];
  const score = v => { const n = (v.name + ' ' + (v.voiceURI || '')).toLowerCase(); let s = 0;
    if (/premium|프리미엄/.test(n)) s += 50; if (/enhanced|향상/.test(n)) s += 40; if (/siri/.test(n)) s += 20;
    const gi = good.findIndex(g => n.includes(g.toLowerCase())); if (gi >= 0) s += 20 - gi;
    if (/en-us/i.test(v.lang.replace('_', '-'))) s += 5; if (/compact|eloquence|grandma|grandpa|bad news|bells|boing|bubbles|cellos|jester|organ|superstar|trinoids|whisper|wobble|zarvox|albert|fred|junior|ralph|kathy|bahh/.test(n)) s -= 60; return s; };
  return (voiceCache = vs.slice().sort((a, b) => score(b) - score(a))[0] || null);
}
if ('speechSynthesis' in window) { try { speechSynthesis.onvoiceschanged = () => { voiceCache = null; }; } catch (e) {} }
let speakWarned = false;
function deviceSpeak(text, rate) {
  return new Promise(res => {
    if (!('speechSynthesis' in window) || !text) return res();
    audioMode('playback');
    try { if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel(); } catch (e) {}
    const u = new SpeechSynthesisUtterance(text);
    const v = pickVoice(); if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-US';
    u.rate = rate || S.ttsRate || 0.95; u.volume = 1;
    let done = false, started = false; const fin = () => { if (!done) { done = true; clearTimeout(tm); clearTimeout(chk); res(); } };
    u.onstart = () => { started = true; };
    u.onend = fin; u.onerror = fin;
    const words = text.split(/\s+/).length;
    const tm = setTimeout(fin, Math.max(4000, words * 520 / u.rate) + 3000);
    const chk = setTimeout(() => { if (!started && !speakWarned) { speakWarned = true; toast('🔇 소리가 안 나면: 아이폰 옆 무음 스위치를 끄고 볼륨을 올려 주세요', 6000); } }, 2500);
    try { speechSynthesis.speak(u); try { speechSynthesis.resume(); } catch (e) {} } catch (e) { fin(); }
  });
}
// 영어 읽기. 녹음된 성우 음성이 있으면 그걸, 없으면 AI 음성, 그것도 안 되면 기기 음성.
const speakWaiters = new Set();
function speak(text, rate, opts) {
  text = vnorm(text); if (!text) return Promise.resolve();
  const inner = speakInner(text, rate, opts);
  const limit = Math.max(8000, text.split(' ').length * 650 + 8000) + (opts && opts.ai ? 30000 : 0);
  return new Promise(res => { let t; const fin = () => { clearTimeout(t); speakWaiters.delete(fin); res(); };
    speakWaiters.add(fin); t = setTimeout(fin, limit); Promise.resolve(inner).then(fin, fin); });
}
function speakInner(text, rate, opts) {
  stopSpeak(); const my = ++voice.token; audioMode('playback');
  const still = () => my === voice.token;
  const fallback = () => still() ? deviceSpeak(text, rate) : null;
  if (S.voiceMode === 'device') return deviceSpeak(text, rate);
  if (voice.has(text)) return voice.play(voice.url(text), rate).catch(fallback);
  if (opts && opts.ai && !aiVoice.off() && /[a-z]{2}/i.test(text) && text.length > 12) {
    player.bless();
    const slow = setTimeout(() => { if (still() && !voice.cur) toast('🎙️ AI 목소리를 만드는 중이에요…', 2500); }, 1500);
    return aiVoice.get(text).then(u => { clearTimeout(slow); return still() ? voice.play(u, 1) : null; }).catch(() => { clearTimeout(slow); return fallback(); });
  }
  return deviceSpeak(text, rate);
}
function stopSpeak() { voice.token++; voice.stop(); try { speechSynthesis.cancel(); } catch (e) {} [...speakWaiters].forEach(f => f()); }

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
    if (this.stream && this.stream.getAudioTracks().some(t => t.readyState === 'live' && !t.muted && t.enabled)) return;
    if (this.stream) { try { this.stream.getTracks().forEach(t => t.stop()); } catch (e) {} this.stream = null; }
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
    for (let tryN = 0; tryN < 2; tryN++) {
      try {
        try { player.release(); } catch (e) {}
        await this.ensure();
        this.chunks = []; this.mime = this.pickMime();
        this.mr = new MediaRecorder(this.stream, this.mime ? { mimeType: this.mime } : undefined);
        this.mr.ondataavailable = e => { if (e.data && e.data.size) this.chunks.push(e.data); };
        this.mr.start(1000);
        const tr = this.stream.getAudioTracks()[0];
        if (tr && tr.muted) toast('🎙️ 다른 앱(유튜브 작은 화면·음악·통화)이 소리를 쓰고 있어서 마이크가 막혀 있어요. 그걸 끄고 다시 해 주세요', 6000);
        return;
      } catch (e) {
        if (this.stream) { try { this.stream.getTracks().forEach(t => t.stop()); } catch (x) {} this.stream = null; }
        if (tryN === 1) throw e;
        await new Promise(r => setTimeout(r, 400));
      }
    }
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
  // 실제로 목소리가 난 시간(초): 30ms 구간별 크기를 재서 바닥 소음보다 확실히 큰 구간만 센다
  const fr = 480, frames = []; for (let i = 0; i + fr <= data.length; i += fr) { let q = 0; for (let j = i; j < i + fr; j += 2) q += data[j] * data[j]; frames.push(Math.sqrt(q / (fr / 2))); }
  const sorted = frames.slice().sort((a, b) => a - b); const floor = sorted.length ? sorted[Math.floor(sorted.length * 0.1)] : 0;
  const th = Math.max(0.012, floor * 3.5); const voiced = frames.filter(v => v > th).length * fr / rate;
  const out = new DataView(new ArrayBuffer(44 + data.length * 2));
  const w = (o, s) => { for (let i = 0; i < s.length; i++) out.setUint8(o + i, s.charCodeAt(i)); };
  w(0, 'RIFF'); out.setUint32(4, 36 + data.length * 2, true); w(8, 'WAVE'); w(12, 'fmt ');
  out.setUint32(16, 16, true); out.setUint16(20, 1, true); out.setUint16(22, 1, true);
  out.setUint32(24, rate, true); out.setUint32(28, rate * 2, true); out.setUint16(32, 2, true); out.setUint16(34, 16, true);
  w(36, 'data'); out.setUint32(40, data.length * 2, true);
  for (let i = 0; i < data.length; i++) { const s = Math.max(-1, Math.min(1, data[i])); out.setInt16(44 + i * 2, s < 0 ? s * 0x8000 : s * 0x7fff, true); }
  return { blob: new Blob([out], { type: 'audio/wav' }), duration: decoded.duration, rms, voiced };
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
// ---------- 마이크로소프트 Azure 발음 평가 (템플릿 한 문장 채점, 1~2초) ----------
function azureOn() { return !!(S.azureKey && S.azureRegion); }
async function azurePron(text, wavBlob, timeoutMs) {
  const region = String(S.azureRegion || '').trim().toLowerCase().replace(/\s+/g, '');
  const cfg = { ReferenceText: text, GradingSystem: 'HundredMark', Granularity: 'Word', Dimension: 'Comprehensive', EnableMiscue: true, EnableProsodyAssessment: true };
  const b64 = btoa(unescape(encodeURIComponent(JSON.stringify(cfg))));
  const ac = new AbortController(); const tm = setTimeout(() => ac.abort(), timeoutMs || 12000);
  let r;
  try {
    r = await fetch('https://' + region + '.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=en-US&format=detailed', {
      method: 'POST', signal: ac.signal,
      headers: { 'Ocp-Apim-Subscription-Key': String(S.azureKey).trim(), 'Content-Type': 'audio/wav; codecs=audio/pcm; samplerate=16000', 'Accept': 'application/json', 'Pronunciation-Assessment': b64 },
      body: wavBlob });
  } catch (e) { throw new Error(e.name === 'AbortError' ? '애저 응답이 늦어요' : '애저에 연결하지 못했어요(지역 이름 확인)'); } finally { clearTimeout(tm); }
  if (r.status === 401 || r.status === 403) throw new Error('애저 키가 맞지 않아요(키·지역 확인)');
  if (r.status === 429) throw new Error('애저 무료 사용량을 다 썼어요');
  if (!r.ok) throw new Error('애저 오류 ' + r.status);
  return r.json();
}
// 애저 결과 → 앱 채점 모양 {pronunciation, intonation, fluency, match, words, stress_ko, feedback_ko}
function azureToGrade(j) {
  if (!j || j.RecognitionStatus !== 'Success' || !j.NBest || !j.NBest.length) {
    const st = j && j.RecognitionStatus;
    throw new Error(st === 'InitialSilenceTimeout' || st === 'NoMatch' ? '목소리가 안 들렸어요. 폰을 입에 가까이 하고 다시 녹음해 주세요' : '채점하지 못했어요(' + (st || '응답 없음') + ')');
  }
  const nb = j.NBest[0], pa = nb.PronunciationAssessment || nb;
  const s3 = v => (typeof v === 'number' && isFinite(v)) ? Math.max(0, Math.min(3, Math.round(v / 100 * 3 * 2) / 2)) : null;
  const acc = pa.AccuracyScore, flu = pa.FluencyScore, comp = pa.CompletenessScore, pros = pa.ProsodyScore, pron = pa.PronScore;
  const TIP = { Mispronunciation: '발음이 성우와 달라요 — 누르면 이 단어만 들려줘요', Omission: '빠뜨렸어요', Insertion: '문장에 없는 말이에요', UnexpectedBreak: '여기서 끊지 말고 이어서', MissingBreak: '여기서 살짝 쉬어 주세요', Monotone: '억양이 평평해요 — 힘을 줘 보세요' };
  let mono = false;
  const bad = [];
  (nb.Words || []).forEach(w => {
    const wa = w.PronunciationAssessment || w; const et = wa.ErrorType || 'None';
    const errs = Array.isArray(et) ? et : [et];
    const fb = w.Feedback || wa.Feedback; // 운율 오류는 Feedback.Prosody 안에 있을 수 있음
    const pe = fb && fb.Prosody && (fb.Prosody.Break || {}).ErrorTypes; const ie = fb && fb.Prosody && (fb.Prosody.Intonation || {}).ErrorTypes;
    const all = errs.concat(pe || [], ie || []).filter(x => x && x !== 'None');
    if (all.includes('Monotone')) mono = true;
    const lowAcc = typeof wa.AccuracyScore === 'number' && wa.AccuracyScore < 60;
    const main = all.find(x => x !== 'Insertion' && x !== 'Monotone') || (lowAcc ? 'Mispronunciation' : null);
    if (main) bad.push({ w: w.Word, ok: false, tip_ko: TIP[main] || '다시 연습해 보세요' });
  });
  const tone = typeof pros === 'number' ? pros : flu;
  const stress_ko = mono ? '문장이 평평하게 들려요. 핵심 단어에 힘을 주고 문장 끝을 내려 보세요.'
    : (typeof tone === 'number' && tone < 70) ? '강세·리듬이 성우와 조금 달라요. 성우를 한 번 더 듣고 리듬을 따라 해 보세요.' : '억양과 리듬이 자연스러워요.';
  const total = typeof pron === 'number' ? pron : acc;
  const feedback_ko = total >= 85 ? '아주 좋아요! 원어민에 가까워요.' + (bad.length ? ' 빨간 단어만 한 번 더 해 볼까요?' : '')
    : total >= 70 ? '잘했어요. 빨간 단어만 다시 연습하면 더 좋아져요.' : '천천히 또박또박 다시 해 볼까요? 성우를 먼저 듣고 따라 해 보세요.';
  return { pronunciation: s3(acc), intonation: s3(tone), fluency: s3(flu), match: typeof comp === 'number' ? Math.round(comp) : null, words: bad, bad, stress_ko, feedback_ko, transcript: nb.Display || j.DisplayText || '', engine: 'azure', total: typeof total === 'number' ? Math.round(total) : null };
}
// 오늘 무료 한도를 다 쓴 모델 목록(하루 지나면 초기화)
const deadModels = { get set() { const d = store.get('dead_models', null); return d && d.day === todayKey() ? new Set(d.list) : new Set(); },
  add(m) { const st = this.set; st.add(m); store.set('dead_models', { day: todayKey(), list: [...st] }); store.del('model_cache'); store.del('fast_model_cache'); },
  has(m) { return this.set.has(m); } };
async function nextAliveModel(fastFirst) {
  let ms = []; try { ms = await listModels(S.apiKey); } catch (e) { return null; }
  const ok = ms.filter(n => /flash/.test(n) && !/(image|tts|live|audio|embed|thinking|exp|8b|robotics|computer)/.test(n) && !deadModels.has(n));
  const lite = n => /lite/.test(n) ? 1 : 0;
  ok.sort((a, b) => (fastFirst ? lite(b) - lite(a) : lite(a) - lite(b)) || verNum(b) - verNum(a) || a.length - b.length);
  return ok[0] || null;
}
// 빠른 채점용(템플릿 한 문장): flash-lite 계열, 없으면 기본 모델
async function resolveFastModel() {
  const c = store.get('fast_model_cache', null);
  if (c && c.k === S.apiKey.slice(-6) && Date.now() - c.t < 3 * 864e5) return c.m;
  let pick = null;
  try {
    const ms = await listModels(S.apiKey);
    if (ms.includes('gemini-flash-lite-latest') && !deadModels.has('gemini-flash-lite-latest')) pick = 'gemini-flash-lite-latest';
    else { const lite = ms.filter(n => /flash-lite/.test(n) && !/(image|tts|live|audio|embed)/.test(n) && !deadModels.has(n)).sort((a, b) => verNum(b) - verNum(a) || a.length - b.length); pick = lite[0] || null; }
  } catch (e) {}
  if (!pick) return resolveModel();
  store.set('fast_model_cache', { m: pick, t: Date.now(), k: S.apiKey.slice(-6) });
  return pick;
}
async function resolveModel(force) {
  if (S.model && S.model !== 'auto') return S.model;
  const c = store.get('model_cache', null);
  if (!force && c && c.k === S.apiKey.slice(-6) && Date.now() - c.t < 3 * 864e5) return c.m;
  let pick = 'gemini-flash-latest';
  try {
    const ms = await listModels(S.apiKey);
    const stable = ms.filter(n => /flash/.test(n) && !/(image|tts|live|audio|lite|embed|thinking|exp|8b|robotics|computer)/.test(n) && !deadModels.has(n));
    stable.sort((a, b) => verNum(b) - verNum(a) || a.length - b.length);
    if (ms.includes('gemini-flash-latest') && !deadModels.has('gemini-flash-latest')) pick = 'gemini-flash-latest';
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
  let model = await withTimeout(opts.fast ? resolveFastModel() : resolveModel(), 20000, '모델 목록을 못 받았어요');
  let thinking = opts.fast ? { thinkingLevel: 'minimal' } : store.get('no_thinking_cfg', false) ? null : { thinkingLevel: 'low' }; // 생각 토큰 줄여 비용·시간 절약
  const mkBody = () => ({ contents: [{ role: 'user', parts }], generationConfig: Object.assign({ temperature: 0.2, responseMimeType: opts.json === false ? 'text/plain' : 'application/json' }, opts.maxOut ? { maxOutputTokens: opts.maxOut } : {}, thinking ? { thinkingConfig: thinking } : {}) });
  let body = mkBody();
  let triedRefresh = false;
  const tries = opts.tries || 5;
  for (let attempt = 0; attempt < tries; attempt++) {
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
      if (thinking && /thinking/i.test(t)) { thinking = null; if (!opts.fast) store.set('no_thinking_cfg', true); body = mkBody(); continue; }
      if (triedRefresh || S.model !== 'auto') throw new Error('요청 오류 ' + r.status + ': ' + t.slice(0, 160));
      if (/model|not found|not supported/i.test(t)) { triedRefresh = true; store.del('model_cache'); model = await resolveModel(true); continue; }
      throw new Error('요청 오류 ' + r.status + ': ' + t.slice(0, 160));
    }
    if (r.status === 429 || r.status >= 500) {
      const t = await r.text().catch(() => '');
      if (r.status === 429 && /quota|exceeded|per day|PerDay/i.test(t) && /day/i.test(t)) {
        // 무료 한도는 모델마다 따로라서, 다 쓴 모델은 오늘 빼고 다른 모델로 바로 넘어간다
        deadModels.add(model);
        const next = await nextAliveModel(opts.fast);
        if (next) { model = next; st('다른 AI 모델로 바꿔서 다시 보내요'); attempt--; if (attempt < -3) break; continue; }
        throw new Error('오늘 무료 사용량을 다 썼어요(모든 모델). 내일 다시 하거나 키에 결제를 설정해 주세요');
      }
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
- "model_marked": the exact same text as "model_answer" with speaking marks added: → for linking/continuing smoothly, ↘ for falling intonation, ↗ for rising intonation, // for a short pause.
- "pron_words": 3~6 words that Korean speakers often mispronounce. For read-aloud questions pick words from the passage; for other questions pick words from "model_answer". Each item: {"word":"...","ipa":"IPA with stress marks","ko_sound":"Korean-sounding pronunciation guide","meaning":"짧은 한국어 뜻"}.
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
  "model_answer": "string",
  "model_marked": "string",
  "pron_words": [{"word": "string", "ipa": "string", "ko_sound": "string", "meaning": "string"}]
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
    if (w.duration < 0.6 || w.rms < 0.0025 || (typeof w.voiced === 'number' && w.voiced < 0.6)) return { score: 0, transcript: '', summary_ko: '소리가 거의 녹음되지 않았어요. 마이크를 확인해 주세요.', silent: true };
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
function itemByKey(key) { for (const t of TESTS) { const it = t.items.find(i => i.key === key); if (it) return it; } return (typeof practiceItemByKey === 'function' ? practiceItemByKey(key) : null); }
function runItems(r) { return r.keys.map(itemByKey).filter(Boolean); }

/* ---------- 화면: 처음 설정 ---------- */
function viewSetup(edit) {
  hideTabs = true;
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
  hideTabs = false;
  const d = dday(); const last = lastScored();
  const hs = history();
  const cur = store.get('curriculum', null);
  let todayItems = null, todayMin = 0;
  if (cur && Array.isArray(cur.days)) {
    const day = cur.days.find(x => x && x.date === todayKey());
    if (day && Array.isArray(day.items)) { todayItems = day.items; todayMin = day.items.reduce((s, x) => s + (Number(x.minutes) || 0), 0); }
  }
  const todayCard = h('div', { class: 'card' },
    h('h3', null, '오늘의 학습'),
    cur
      ? h('div', null,
        todayItems ? h('p', { class: 'muted' }, `오늘 항목 ${todayItems.length}개 · 약 ${todayMin}분`) : h('p', { class: 'muted' }, '오늘 예정된 항목이 없어요. 계획을 확인해 보세요.'),
        h('button', { class: 'btn', onclick: () => go('#plan') }, '오늘 학습 시작'))
      : h('div', null,
        h('p', { class: 'muted' }, '시험 날짜와 목표에 맞춰 매일 할 일을 짜 드려요.'),
        h('button', { class: 'btn', onclick: () => go('#plan') }, '나만의 커리큘럼 만들기')));
  const frac = last ? (last.total || 0) / 200 : 0;
  const lvCard = h('div', { class: 'card' },
    h('div', { class: 'row between' }, h('h3', null, '최근 예상 등급'), last ? h('span', { class: 'muted small' }, fmtDate(last.at)) : null),
    gaugeBox(frac, [
      h('div', { class: 'gauge-lv' }, last ? last.level : '—'),
      h('div', { class: 'gauge-sub' }, last ? last.total + ' / 200' : '진단 전')
    ], { max: 170, stroke: 16 }),
    h('div', { class: 'row between', style: 'margin-top:10px' },
      h('span', { class: 'muted' }, last ? '최근 점수 ' + last.total + '점 · AI 예상' : '아직 예상 등급이 없어요'),
      h('span', { class: 'pill navy' }, '목표 등급 ' + (S.target || '—'))),
    !last ? h('p', { class: 'muted small center', style: 'margin:6px 0 0' }, '미니테스트로 진단해 보세요.') : null);
  mount(
    h('div', { class: 'top' },
      h('div', { class: 'title brand', html: '<b>말</b>문' }),
      d != null ? h('span', { class: 'dday' }, d > 0 ? 'D-' + d : d === 0 ? 'D-DAY' : '시험 끝') : null,
      h('button', { class: 'back', 'aria-label': '설정', onclick: () => go('#settings') }, '⚙︎')),
    !S.apiKey ? h('div', { class: 'banner', onclick: () => go('#settings') }, '🤖 AI 채점 키가 아직 없어요. 풀기는 되지만 채점은 키를 넣어야 해요 → ', h('b', null, '설정')) : null,
    isIOS() && !isStandalone() ? h('div', { class: 'banner red' }, '📲 앱처럼 쓰기: 사파리 아래 ', h('b', null, '공유(□↑)'), ' → ', h('b', null, '홈 화면에 추가'), '를 눌러 주세요.') : null,
    todayCard,
    lvCard,
    h('div', { class: 'row', style: 'gap:10px;margin:12px 0' },
      h('button', { class: 'btn', style: 'flex:1;min-width:0', onclick: startMini }, '⚡ 미니테스트'),
      h('button', { class: 'btn navy', style: 'flex:1;min-width:0', onclick: () => go('#tests') }, '📝 모의고사')),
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
function latestOf(testId) {
  return history().filter(r => r.mode === 'mock' && r.keys[0] && r.keys[0].startsWith(testId + '-')).sort((a, b) => b.at - a.at)[0];
}
function pickPicturesForNewTest() {
  const counts = {};
  for (let i = 1; i <= 30; i++) counts['img/p' + i + '.jpg'] = 0;
  TESTS.forEach(t => t.items.forEach(it => { if (it.type === 'picture' && counts[it.img] != null) counts[it.img]++; }));
  return Object.keys(counts).sort((a, b) => counts[a] - counts[b] || (parseInt(a.replace(/\D/g, ''), 10) - parseInt(b.replace(/\D/g, ''), 10))).slice(0, 2);
}
function validateAiTest(raw, pics) {
  if (!raw || typeof raw !== 'object') throw new Error('AI 답이 비었어요');
  const str = (s) => typeof s === 'string' && s.trim().length > 0;
  if (!Array.isArray(raw.read) || raw.read.length !== 2 || !raw.read.every(str)) throw new Error('지문 형식이 맞지 않아요');
  const rs = raw.respond;
  if (!rs || !str(rs.scenario) || !Array.isArray(rs.qs) || rs.qs.length !== 3 || !rs.qs.every(str)) throw new Error('질문 형식이 맞지 않아요');
  const inf = raw.info;
  if (!inf || !str(inf.title) || !Array.isArray(inf.head) || inf.head.length < 2 || !inf.head.every(str) ||
    !Array.isArray(inf.rows) || inf.rows.length < 2 || !Array.isArray(inf.notes)) throw new Error('표 형식이 맞지 않아요');
  if (!inf.rows.every(r => Array.isArray(r) && r.length === inf.head.length && r.every(x => typeof x === 'string'))) throw new Error('표 줄 형식이 맞지 않아요');
  if (!str(inf.intro) || !Array.isArray(inf.qs) || inf.qs.length !== 3 || !inf.qs.every(str)) throw new Error('표 질문 형식이 맞지 않아요');
  if (!str(raw.opinion)) throw new Error('의견 질문이 없어요');
  const custom = store.get('custom_tests', []);
  const title = 'AI 모의고사 ' + (Array.isArray(custom) ? custom.length + 1 : 1);
  return {
    title,
    read: raw.read.map(s => String(s).trim()),
    pictures: pics,
    respond: { scenario: rs.scenario.trim(), qs: rs.qs.map(s => String(s).trim()) },
    info: { title: inf.title.trim(), notes: inf.notes.map(s => String(s)), head: inf.head.map(s => String(s)), rows: inf.rows.map(r => r.map(x => String(x))), intro: inf.intro.trim(), qs: inf.qs.map(s => String(s).trim()) },
    opinion: raw.opinion.trim()
  };
}
async function makeAiMockTest(onStatus) {
  const pics = pickPicturesForNewTest();
  const prompt = `You are creating a brand-new TOEIC Speaking mock test set for a Korean learner. Write completely original content. Do not copy any existing test, book, or app.
Return ONLY JSON in exactly this structure:
{
  "read": ["passage 1", "passage 2"],
  "respond": {"scenario": "...", "qs": ["...", "...", "..."]},
  "info": {"title": "...", "notes": ["..."], "head": ["...", "..."], "rows": [["...", "..."]], "intro": "...", "qs": ["...", "...", "..."]},
  "opinion": "..."
}
Rules:
- "read": exactly 2 passages, each 55-65 words, like a public announcement, notice, advertisement, or short news item. Natural spoken English.
- "respond": a telephone survey scenario and exactly 3 questions. Question 1 and 2 are simple (answerable in 15 seconds); question 3 asks for a reason or example (30 seconds).
- "info": a schedule, notice table, or event list. "head" has 3 to 5 column names. "rows" has 4 to 6 rows, each with the same number of cells as "head". Include one row marked "CANCELED" or "moved" (for example "— CANCELED" or "moved to Room 305"). "notes" has 1-2 short lines (place, fee, etc.). "intro" is a short phone call opening. "qs" has exactly 3 questions: the first asks for details (time/place/price), the second is the caller confirming wrong information that the listener must correct, and the third asks about multiple related rows that should be grouped together in one answer.
- "opinion": one question asking the speaker to agree or disagree, or choose between two options, with specific reasons and examples.
- All test content in English. No Korean, no markdown, no extra fields, no "pictures" field.`;
  const raw = await gemini([{ text: prompt }], { onStatus });
  return validateAiTest(raw, pics);
}
function viewTests() {
  hideTabs = false;
  const aiBtn = h('button', { class: 'btn', onclick: async () => {
    if (!S.apiKey) return go('#settings');
    if (aiBtn.disabled) return;
    aiBtn.disabled = true; aiBtn.textContent = '🤖 AI가 새 모의고사를 만드는 중…';
    try {
      const raw = await makeAiMockTest((m) => { aiBtn.textContent = '🤖 ' + m; });
      const custom = store.get('custom_tests', []);
      const arr = Array.isArray(custom) ? custom.slice() : [];
      arr.push(raw); store.set('custom_tests', arr);
      TESTS.push(buildTest(raw, TESTS.length));
      toast('새 모의고사를 만들었어요');
      viewTests();
    } catch (e) { toast('만들기 실패: ' + e.message, 5000); aiBtn.disabled = false; aiBtn.textContent = '🤖 AI로 새 모의고사 만들기'; }
  } }, '🤖 AI로 새 모의고사 만들기');
  const ordered = TESTS.map((t, i) => ({ t, i })).reverse();
  mount(topbar('모의고사'),
    h('div', { class: 'card banner-ai' },
      h('div', { style: 'font-weight:800;font-size:17px' }, 'AI가 새 모의고사를 계속 만들어 줘요'),
      h('p', { class: 'small', style: 'opacity:.92;margin:6px 0 0' }, '새 지문·표·질문으로 한 세트를 더 만들어 드려요.'),
      aiBtn),
    h('div', { class: 'testlist' }, ordered.map(({ t, i }, pos) => {
      const b = bestOf(t.id); const latest = latestOf(t.id);
      return h('div', { class: 'card testcard' },
        h('div', { class: 'row between' },
          h('div', { style: 'font-weight:800;font-size:17px' }, t.title),
          pos === 0 ? h('span', { class: 'badge-new' }, 'NEW') : null),
        h('div', { class: 'muted small', style: 'margin-top:2px' }, '11문항 · 약 20분 · 1~11번'),
        b ? h('div', { class: 'chips' }, h('span', { class: 'pill navy' }, '최고 등급 ' + b.level)) : null,
        h('button', { class: 'btn', style: 'margin-top:10px', onclick: () => startRun('mock', t.title, t.items) }, '▶ 응시하기'),
        latest ? h('button', { class: 'btn ghost', style: 'margin-top:8px', onclick: () => go('#result/' + latest.id) }, '🔍 성적확인') : null);
    })));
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
let rotateEl = null;
function setExamLand(on) {
  document.body.classList.toggle('exam-land', !!on);
  if (on) {
    if (!rotateEl) {
      rotateEl = h('div', { class: 'exam-rotate' },
        h('div', { class: 'er-ico', 'aria-hidden': 'true' }, '📱'),
        h('div', { class: 'er-title' }, '폰을 가로로 돌려 주세요'),
        h('div', { class: 'er-sub' }, '아이폰 화면 회전 잠금이 켜져 있으면 제어센터에서 잠금을 꺼 주세요.'));
      document.body.appendChild(rotateEl);
    }
  } else if (rotateEl) {
    rotateEl.remove(); rotateEl = null;
  }
}
async function keepAwake(on) {
  try {
    if (on && 'wakeLock' in navigator) wakeLock = await navigator.wakeLock.request('screen');
    else if (!on && wakeLock) { await wakeLock.release(); wakeLock = null; }
  } catch (e) {}
}

let PENDING_RUN = null;
let micCheckBusy = false;

function runTexts(items) {
  const out = []; const parts = new Set();
  items.forEach(it => { if (!parts.has(it.part)) { parts.add(it.part); if (!S.skipDirections && DIRECTIONS[it.part]) out.push(DIRECTIONS[it.part].en); }
    if (it.scenario) out.push(it.scenario); if (it.info && it.info.intro) out.push(it.info.intro); if (it.question) out.push(it.question); });
  return out;
}
function startRun(mode, title, items, compare) {
  snd.unlock(); voice.prefetch(runTexts(items));
  const pending = { mode, title, items: items.slice(), compare: compare || null };
  showStart(pending);
}
function launchRun(p) {
  if (!S.keepMic) { try { rec.release(); } catch (e) {} }
  RUN = { id: 'R' + Date.now(), mode: p.mode, title: p.title, items: p.items.slice(), at: Date.now(), results: {}, recorded: {}, stop: false, skip: false, compare: p.compare || null };
  setExamLand(store.get('exam_orient', 'land') === 'land');
  location.hash = '#run';
  runLoop(RUN).catch(e => { console.error(e); toast('오류: ' + e.message, 5000); });
}
function launchPending() {
  const p = PENDING_RUN; PENDING_RUN = null; hideTabs = false;
  if (!p) return go('#home');
  launchRun(p);
}

/* ---------- 시작 화면: 가로/세로 모드 고르기 (매번 뜸, 건너뛰기 가능) ---------- */
function showStart(pending) {
  PENDING_RUN = pending; hideTabs = true; RUN = null;
  setExamLand(false);
  const cur = store.get('exam_orient', 'land') === 'port' ? 'port' : 'land';
  const kind = pending.mode === 'mock' ? '모의고사' : pending.mode === 'mini' ? '미니테스트' : '실전문제';
  const close = () => { PENDING_RUN = null; hideTabs = false; stopSpeak(); go('#home'); };
  const proceed = (orient) => {
    if (orient) store.set('exam_orient', orient);
    if (S.pretest !== false && store.get('pretest_day') !== todayKey()) showPretest(pending);
    else launchPending();
  };
  const card = (orient, icon, label, sub, badge) => h('button', {
    class: 'orient-btn' + (cur === orient ? ' sel' : ''),
    onclick: () => proceed(orient)
  },
    badge ? h('span', { class: 'ob-badge' }, badge) : null,
    h('span', { class: 'ob-ico' }, icon),
    h('span', { class: 'ob-text' }, h('span', { class: 'ob-txt' }, label), h('span', { class: 'ob-sub' }, sub)));
  mount(h('div', { class: 'orient' },
    h('div', { class: 'orient-top' },
      h('button', { class: 'closebtn', 'aria-label': '닫기', onclick: close }, '✕'),
      h('button', { class: 'linkbtn', onclick: () => proceed(null) }, '건너뛰기')),
    h('div', { class: 'orient-body' },
      h('div', { class: 'orient-art', 'aria-hidden': 'true' },
        h('span', { class: 'oa-v' }, '📱'),
        h('span', { class: 'oa-arrow' }, '↪️'),
        h('span', { class: 'oa-h' }, '📱')),
      h('h2', { class: 'orient-title' }, h('span', { class: 'coral' }, kind), '를 시작해요.'),
      h('div', { class: 'orient-guide' },
        h('p', null, '폰을 가로로 돌리면 실제 시험 화면처럼 넓게 볼 수 있어요.'),
        h('p', null, '조용한 곳에서 이어폰 없이 해 보세요.'),
        h('p', null, '중간에 나가면 처음부터 다시 해야 해요.')),
      h('div', { class: 'orient-cards' },
        card('land', '📱', '가로 모드', '실제 시험처럼 넓게', '추천'),
        card('port', '📱', '세로 모드', '한 손으로 편하게', null)),
      h('div', { class: 'orient-warn' }, '⚠️ 시험 중에는 모드를 바꿀 수 없어요.'))));
}

/* ---------- 시험 전 점검 (모의고사·미니테스트·실전문제 전) ---------- */
function showPretest(pending) {
  PENDING_RUN = pending; hideTabs = true; RUN = null;
  let step = 0;
  const dots = [0, 1, 2].map(() => h('span', { class: 'pdot' }));
  const stepBox = h('div');
  const skipBtn = h('button', { class: 'linkbtn', onclick: () => { store.set('pretest_day', todayKey()); launchPending(); } }, '건너뛰기');
  const closeBtn = h('button', { class: 'closebtn', 'aria-label': '닫기', onclick: () => { PENDING_RUN = null; hideTabs = false; stopSpeak(); go('#home'); } }, '✕');
  mount(h('div', { class: 'pretest' },
    h('div', { class: 'row between', style: 'margin-bottom:4px' }, closeBtn, h('div', { class: 'pdots' }, dots), skipBtn),
    stepBox));
  function setDots() { dots.forEach((d, i) => { d.className = 'pdot' + (i === step ? ' on' : ''); }); }
  function next() { if (step < 2) { step++; render(); } }
  function finish() {
    store.set('pretest_day', todayKey());
    launchPending();
  }
  function render() {
    setDots(); stepBox.innerHTML = '';
    if (step === 0) renderSound();
    else if (step === 1) renderMic();
    else renderRules();
  }
  function renderSound() {
    const CHECK_TEXT = 'This is a sound check. Can you hear me clearly?';
    const speaker = h('div', { class: 'spk-ico' }, '🔊');
    const meterI = h('i');
    const progTxt = h('div', { class: 'muted small center' }, '아래 버튼을 눌러 소리를 확인해 주세요.');
    const guide = h('div', { class: 'banner red', style: 'display:none' },
      h('div', null, '소리가 재생되지 않았어요. ① 아이폰 옆 무음 스위치 끄기 ② 볼륨 올리기 ③ 블루투스 이어폰 연결 해제 후 다시 눌러 주세요.'));
    const retryBtn = h('button', { class: 'btn sm ghost', style: 'margin-top:8px', onclick: () => playCheck() }, '다시 듣기');
    guide.appendChild(retryBtn);
    const nextBtn = h('button', { class: 'btn', style: 'display:none', onclick: next }, '잘 들려요 → 다음');
    const noBtn = h('button', { class: 'btn ghost', style: 'display:none', onclick: () => {
      S.voiceMode = 'device'; saveSettings();
      guide.style.display = '';
      devBtn.style.display = '';
      progTxt.textContent = '아이폰 기본 목소리로 다시 들어 보세요.';
    } }, '안 들려요');
    const devBtn = h('button', { class: 'btn ghost', style: 'display:none', onclick: () => {
      S.voiceMode = 'device'; saveSettings();
      playCheck();
    } }, '폰 목소리로 들어보기');
    const checkBtn = h('button', { class: 'btn' }, '🔊 사운드 체크하기');
    let runId = 0;
    function showWarning() {
      speaker.classList.remove('playing');
      guide.style.display = '';
      nextBtn.style.display = 'none'; noBtn.style.display = 'none';
      checkBtn.disabled = false; checkBtn.textContent = '🔊 사운드 체크하기';
      progTxt.textContent = '소리가 들리지 않아요. 위 안내를 확인해 주세요.';
    }
    function finishUi() {
      speaker.classList.remove('playing');
      guide.style.display = 'none';
      nextBtn.style.display = ''; noBtn.style.display = '';
      checkBtn.disabled = false; checkBtn.textContent = '🔊 사운드 체크하기 다시 듣기';
      progTxt.textContent = '소리가 잘 들리나요?';
    }
    async function playCheck() {
      const my = ++runId;
      snd.unlock();
      guide.style.display = 'none';
      nextBtn.style.display = 'none'; noBtn.style.display = 'none';
      checkBtn.disabled = true; checkBtn.textContent = '🔊 재생 중…';
      speaker.classList.add('playing');
      meterI.style.width = '0%';
      const a = player.get();
      try { a.pause(); a.currentTime = 0; } catch (e) {}
      const words = CHECK_TEXT.split(/\s+/).length;
      const est = Math.max(2.5, words * 0.42);
      let everHeard = false, warned = false, audioDur = 0;
      const t0 = performance.now();
      const onMeta = () => { if (isFinite(a.duration) && a.duration > 0) audioDur = a.duration; };
      a.addEventListener('loadedmetadata', onMeta);
      a.addEventListener('durationchange', onMeta);
      let tick = 0;
      const cleanup = () => { clearInterval(tick); a.removeEventListener('loadedmetadata', onMeta); a.removeEventListener('durationchange', onMeta); };
      tick = setInterval(() => {
        if (my !== runId) { cleanup(); return; }
        const elapsed = (performance.now() - t0) / 1000;
        const audioLive = !a.paused && a.currentTime > 0;
        const synthLive = ('speechSynthesis' in window) && speechSynthesis.speaking;
        if (audioLive || synthLive) everHeard = true;
        let cur, tot;
        if (audioLive) {
          cur = a.currentTime;
          tot = (isFinite(a.duration) && a.duration > 0) ? a.duration : (audioDur || est);
        } else {
          cur = Math.min(est, elapsed); tot = est;
        }
        if (!(tot > 0)) tot = est;
        cur = Math.max(0, Math.min(cur, tot));
        progTxt.textContent = `재생 중… ${cur.toFixed(1)}초 / ${tot.toFixed(1)}초`;
        meterI.style.width = Math.min(100, Math.round(cur / tot * 100)) + '%';
        if (!warned && elapsed >= 3 && !everHeard) {
          warned = true;
          showWarning();
          cleanup();
        }
      }, 100);
      let p;
      try { p = speak(CHECK_TEXT); } catch (e) { p = Promise.resolve(); }
      try { await p; } catch (e) {}
      if (my !== runId) return;
      cleanup();
      if (!everHeard) { showWarning(); return; }
      finishUi();
    }
    checkBtn.onclick = playCheck;
    stepBox.appendChild(h('div', { class: 'pretest-card' },
      h('div', { class: 'step-ico' }, '🎧'),
      h('h2', { class: 'center' }, '사운드 체크'),
      h('p', { class: 'center muted', style: 'margin:0' }, '정확한 연습을 위해 소리를 켜 주세요. 아래 버튼을 누르고 영어 문장이 잘 들리는지 확인해 주세요.'),
      speaker,
      h('div', { class: 'track' }, meterI),
      progTxt,
      guide,
      checkBtn, devBtn, nextBtn, noBtn,
      h('div', { class: 'muted small center' }, '1 / 3')));
  }
  function renderMic() {
    const meterI = h('i');
    const timerTxt = h('div', { class: 'muted small center' }, '');
    const status = h('div', { class: 'muted center' }, '아래 버튼을 누르면 5초 동안 녹음해요.');
    const sentence = h('div', { class: 'mic-sentence en center', style: 'display:none' }, 'I usually study English in the morning.');
    const playBox = h('div');
    const micBtn = h('button', { class: 'btn' }, '🎙️ 마이크 체크하기');
    micBtn.onclick = async () => {
      if (micCheckBusy) return;
      micCheckBusy = true;
      micBtn.disabled = true; micBtn.textContent = '🎙️ 녹음 중… (5초)';
      status.textContent = '아래 문장을 읽어 보세요';
      sentence.style.display = '';
      playBox.innerHTML = ''; meterI.style.width = '0%';
      let ac = null, src = null, an = null, raf = 0, peak = 0, leftT = 0;
      const durMs = 5000 * FAST;
      const startedAt = performance.now();
      timerTxt.textContent = `남은 시간 ${Math.ceil(durMs / 1000)}초`;
      try {
        audioMode('play-and-record');
        await rec.start();
        leftT = setInterval(() => {
          const left = Math.max(0, durMs - (performance.now() - startedAt));
          timerTxt.textContent = `남은 시간 ${Math.ceil(left / 1000)}초`;
        }, 100);
        const C = window.AudioContext || window.webkitAudioContext;
        if (C && rec.stream) {
          ac = new C();
          src = ac.createMediaStreamSource(rec.stream);
          an = ac.createAnalyser(); an.fftSize = 256;
          src.connect(an);
          const data = new Uint8Array(an.fftSize);
          const loop = () => {
            let sum = 0;
            try {
              an.getByteTimeDomainData(data);
              for (let i = 0; i < data.length; i++) { const v = (data[i] - 128) / 128; sum += v * v; }
              const rms = Math.sqrt(sum / data.length);
              if (rms > peak) peak = rms;
              meterI.style.width = Math.min(100, Math.round(rms * 400)) + '%';
            } catch (e) {}
            if (rec.mr && rec.mr.state !== 'inactive') raf = requestAnimationFrame(loop);
          };
          loop();
        }
        await sleep(durMs);
        const blob = await rec.stop();
        clearInterval(leftT);
        cancelAnimationFrame(raf);
        try { if (src) src.disconnect(); if (ac && ac.close) ac.close(); } catch (e) {}
        if (!S.keepMic) rec.release();
        meterI.style.width = '0%'; timerTxt.textContent = ''; sentence.style.display = 'none';
        if (!blob || !blob.size) {
          status.textContent = '녹음이 안 됐어요. 마이크 권한을 확인해 주세요. (설정 > Safari(또는 홈 화면 앱) > 마이크 허용)';
        } else {
          let rms = null;
          try { const wav = await toWav16k(blob); rms = wav.rms; } catch (e) { rms = peak; }
          const quiet = typeof rms === 'number' ? rms < 0.01 : peak < 0.02;
          status.textContent = quiet
            ? '목소리가 너무 작게 녹음됐어요. 폰을 입에 더 가까이 하거나 조용한 곳으로 옮겨 주세요.'
            : '✅ 잘 녹음됐어요';
          const url = URL.createObjectURL(blob);
          const playMine = () => {
            try {
              audioMode('playback');
              const a = player.get();
              a.pause(); a.src = url; a.currentTime = 0;
              const p = a.play(); if (p && p.catch) p.catch(() => {});
            } catch (e) {}
          };
          playBox.appendChild(h('button', { class: 'btn ghost', onclick: playMine }, '▶ 내 목소리 듣기'));
          playMine();
        }
      } catch (e) {
        clearInterval(leftT);
        cancelAnimationFrame(raf);
        try { if (src) src.disconnect(); if (ac && ac.close) ac.close(); } catch (x) {}
        try { rec.release(); } catch (x) {}
        meterI.style.width = '0%'; timerTxt.textContent = ''; sentence.style.display = 'none';
        const denied = /NotAllowed|Permission|Security/i.test((e && (e.name || e.message)) || '');
        status.textContent = denied
          ? '마이크 권한이 거부됐어요. 설정 > Safari(또는 홈 화면 앱) > 마이크 허용으로 바꿔 주세요.'
          : '마이크를 쓸 수 없어요: ' + (e.message || e.name) + ' — 설정 > Safari(또는 홈 화면 앱) > 마이크 허용을 확인해 주세요.';
      }
      micCheckBusy = false; micBtn.disabled = false; micBtn.textContent = '🎙️ 마이크 체크하기 다시 하기';
    };
    const nextBtn = h('button', { class: 'btn', onclick: next }, '다음');
    stepBox.appendChild(h('div', { class: 'pretest-card' },
      h('div', { class: 'step-ico' }, '🎙️'),
      h('h2', { class: 'center' }, '마이크 체크'),
      h('p', { class: 'center muted', style: 'margin:0' }, '5초 동안 아래 문장을 읽고 목소리가 잘 들어가는지 확인해 주세요.'),
      sentence,
      micBtn,
      h('div', { class: 'track' }, meterI),
      timerTxt,
      status, playBox, nextBtn,
      h('div', { class: 'muted small center' }, '2 / 3')));
  }
  function renderRules() {
    const skipDir = h('input', { type: 'checkbox', checked: !!S.skipDirections, style: 'width:auto' });
    skipDir.addEventListener('change', () => { S.skipDirections = skipDir.checked; saveSettings(); });
    const startBtn = h('button', { class: 'btn', onclick: () => {
      snd.unlock();
      S.skipDirections = skipDir.checked; saveSettings();
      store.set('pretest_day', todayKey());
      launchPending();
    } }, '시험 시작하기');
    const rules = [
      '삐 소리가 끝난 뒤에 말을 시작해요. 너무 일찍 말하면 녹음에서 잘릴 수 있어요.',
      '모르는 문제라도 짧게라도 꼭 말해요. 침묵보다는 한 문장이라도 말하는 게 점수에 좋아요.',
      '조용한 곳에서 연습해요. TV·음악·주변 사람들 말소리가 마이크에 들어가지 않게 해 주세요.',
      '시험 중에는 앱을 나가지 않아요. 다른 앱으로 갔다 오면 녹음이나 소리가 끊길 수 있어요.',
      '이어폰을 쓴다면 마이크 점검을 꼭 해요. 이어폰 마이크가 막혀 있으면 소리가 안 들어갈 수 있어요.'
    ];
    stepBox.appendChild(h('div', { class: 'pretest-card' },
      h('h2', { class: 'center' }, '시험 전 유의사항'),
      h('ol', { class: 'rules-list' }, rules.map(x => h('li', null, x))),
      h('label', { class: 'row', style: 'font-weight:600;margin:6px 0' }, skipDir, ' 파트 안내(Directions) 건너뛰기'),
      startBtn,
      h('div', { class: 'muted small center' }, '3 / 3')));
  }
  render();
}

function ringSVG(frac) {
  const R = 38, C = 2 * Math.PI * R;
  return `<svg width="86" height="86"><circle cx="43" cy="43" r="${R}" stroke="#efe7dc" stroke-width="8" fill="none"/><circle cx="43" cy="43" r="${R}" stroke="currentColor" stroke-width="8" fill="none" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - frac)}"/></svg>`;
}

function fmtClock(sec) {
  sec = Math.max(0, Math.ceil(sec));
  const hh = Math.floor(sec / 3600), mm = Math.floor((sec % 3600) / 60), ss = sec % 60;
  return String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0') + ':' + String(ss).padStart(2, '0');
}
function examPhase(phase) {
  const ex = document.querySelector('.exam'); if (ex) ex.className = 'exam exam-' + phase;
}
function examFrame(run, it, content) {
  const closeBtn = h('button', { class: 'exam-close', 'aria-label': '그만하기', onclick: () => { run.stop = true; run.skip = true; stopSpeak(); } }, '✕');
  const skipPort = h('button', { class: 'exam-skip skip-port', onclick: () => { run.skip = true; } }, '⏩ SKIP');
  const skipLand = h('button', { class: 'exam-skip skip-land', onclick: () => { run.skip = true; } }, '⏩ SKIP');
  const partTitle = (DIRECTIONS[it.part] && DIRECTIONS[it.part].title) || (PART_INFO[it.part] && PART_INFO[it.part].en) || (PART_INFO[it.part] && PART_INFO[it.part].name) || '';
  const timerTop = h('div', { class: 'tb-top' },
    h('span', { class: 'tb-dot', id: 'tbDot', style: 'display:none' }),
    h('span', { id: 'tbTopTxt' }, 'PREPARATION TIME'));
  const timerBottom = h('div', { class: 'tb-bottom', id: 'tbBottom' }, '00:00:00');
  const prog = h('div', { class: 'exam-prog', id: 'examProg' });
  const note = h('div', { class: 'exam-note', id: 'examNote' });
  const timerBox = h('div', { class: 'timer-box', id: 'timer' }, timerTop, timerBottom);
  const ctrl = h('div', { class: 'exam-ctrl', id: 'ctrl' });
  const timerWrap = h('div', { class: 'exam-timer-wrap' }, note, prog, timerBox, ctrl);
  mount(h('div', { class: 'exam' },
    h('div', { class: 'exam-band' }, closeBtn, h('div', { class: 'exam-title' }, run.title)),
    h('div', { class: 'exam-sheet' },
      h('div', { class: 'exam-main' },
        h('div', { class: 'exam-qtop' },
          h('span', { class: 'exam-qpill' }, 'Question ' + it.n),
          skipPort),
        h('div', { class: 'exam-partline' },
          h('div', { class: 'exam-rule' }),
          h('span', { class: 'exam-part en' }, partTitle),
          h('div', { class: 'exam-rule' })),
        h('div', { class: 'exam-body' }, content)),
      h('div', { class: 'exam-side' },
        skipLand,
        timerWrap))));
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
  const timer = document.getElementById('timer'); if (!timer) return;
  if (!recording && label === '준비 시간' && !run.stop) { await speak('Begin preparing now.'); if (!run.stop) await snd.beep(880, 0.3); }
  const topTxt = document.getElementById('tbTopTxt');
  const bottom = document.getElementById('tbBottom');
  const note = document.getElementById('examNote');
  const prog = document.getElementById('examProg');
  const ctrl = document.getElementById('ctrl');
  const dot = document.getElementById('tbDot');
  run.skip = false;
  examPhase(recording ? 'rec' : 'prep');
  if (topTxt) topTxt.textContent = recording ? 'RESPONSE TIME' : 'PREPARATION TIME';
  if (dot) dot.style.display = recording ? 'inline-block' : 'none';
  if (note) note.textContent = label || '';
  if (ctrl) {
    ctrl.innerHTML = '';
    if (recording) ctrl.appendChild(h('button', { class: 'btn sm ghost', onclick: () => { run.skip = true; } }, '답변 끝내기'));
  }
  const DOT_N = 24;
  const dots = [];
  if (prog) {
    prog.innerHTML = '';
    if (recording) {
      for (let i = 0; i < DOT_N; i++) { const d = h('span', { class: 'pd' }); dots.push(d); prog.appendChild(d); }
      prog.style.display = 'flex';
    } else prog.style.display = 'none';
  }
  const start = performance.now(); const total = Math.max(300, sec * 1000 * FAST);
  while (true) {
    const left = Math.max(0, total - (performance.now() - start));
    if (bottom) bottom.textContent = fmtClock(left / 1000);
    if (recording && dots.length) {
      const on = Math.round((left / total) * DOT_N);
      dots.forEach((d, i) => { d.className = 'pd' + (i < on ? ' on' : ''); });
    }
    if (left <= 0 || run.skip || run.stop) break;
    await sleep(100);
  }
  if (ctrl) ctrl.innerHTML = '';
  run.skip = false;
}

async function statusLine(text) {
  const topTxt = document.getElementById('tbTopTxt');
  const bottom = document.getElementById('tbBottom');
  const note = document.getElementById('examNote');
  const prog = document.getElementById('examProg');
  const ctrl = document.getElementById('ctrl');
  const dot = document.getElementById('tbDot');
  examPhase('listen');
  if (topTxt) topTxt.textContent = 'LISTENING';
  if (bottom) bottom.textContent = '🔊';
  if (note) note.textContent = text;
  if (prog) prog.style.display = 'none';
  if (dot) dot.style.display = 'none';
  if (ctrl) ctrl.innerHTML = '';
}

async function recordAnswer(run, it) {
  stopSpeak();
  examPhase('rec');
  const topTxt = document.getElementById('tbTopTxt');
  const bottom = document.getElementById('tbBottom');
  const dot = document.getElementById('tbDot');
  if (topTxt) topTxt.textContent = 'RESPONSE TIME';
  if (bottom) bottom.textContent = fmtClock(it.ans);
  if (dot) dot.style.display = 'inline-block';
  if (!S.keepMic) { try { await rec.ensure(); } catch (e) { toast('마이크를 쓸 수 없어요: ' + (e.message || e.name), 5000); } }
  if (!run.stop) await speak('Begin speaking now.');
  await snd.beep(880, 0.35);
  let started = false;
  try { await rec.start(); started = true; } catch (e) {
    started = await new Promise(res => {
      const box = h('div', { class: 'card', style: 'position:fixed;left:16px;right:16px;bottom:calc(var(--safe-b) + 24px);z-index:60;text-align:center' },
        h('p', { style: 'margin:0 0 10px;font-weight:700' }, '마이크가 잠깐 끊겼어요'),
        h('p', { class: 'muted small', style: 'margin:0 0 12px' }, '아래 버튼을 누르면 바로 녹음을 시작해요. (계속 안 되면 설정 > Safari > 마이크 > 허용)'),
        h('button', { class: 'btn', onclick: async () => { try { await rec.start(); box.remove(); res(true); } catch (x) { toast('녹음 시작 실패: ' + (x.message || x.name), 5000); } } }, '🎙️ 눌러서 녹음 시작'),
        h('button', { class: 'btn ghost sm', style: 'margin-top:8px', onclick: () => { box.remove(); res(false); } }, '이 문항 건너뛰기'));
      document.body.appendChild(box);
      const poll = setInterval(() => { if (run.stop || !document.body.contains(box)) { clearInterval(poll); if (document.body.contains(box)) { box.remove(); res(false); } } }, 300);
    });
    if (run.stop) return;
  }
  await countdown(run, '답변 시간', it.ans, true);
  const blob = started ? await rec.stop() : null;
  if (!S.keepMic) rec.release();
  await snd.beep(660, 0.2);
  if (blob && blob.size) {
    try { await idb.put(run.id + ':' + it.key, { buf: await blob.arrayBuffer(), type: blob.type, at: Date.now() }); run.recorded[it.key] = true; }
    catch (e) { toast('녹음 저장 실패 — 저장 공간을 확인해 주세요', 4000); }
  }
}

const DIRECTIONS = {
  1: {
    title: 'Read a Text Aloud',
    en: 'In this part, you will read a text aloud. Read the text as clearly and naturally as you can, paying attention to pronunciation and intonation. You will have 45 seconds to prepare, and 45 seconds to read.',
    ko: '화면의 글을 45초 동안 준비한 뒤 45초 동안 소리 내어 읽어요.'
  },
  2: {
    title: 'Describe a Picture',
    en: 'In this part, you will describe a picture. Look closely at the people, objects, and places in the picture and describe them in as much detail as you can. You will have 45 seconds to prepare, and 30 seconds to speak.',
    ko: '사진을 45초 동안 살펴본 뒤 30초 동안 최대한 자세히 묘사해요.'
  },
  3: {
    title: 'Respond to Questions',
    en: 'In this part, you will hear a short situation and three questions about it. Answer each question as fully as you can. You will have 3 seconds to prepare before each question, and you will answer for 15, 15, and 30 seconds.',
    ko: '전화 설문 상황과 질문 3개를 듣고, 질문마다 3초 준비 후 15·15·30초 동안 답해요.'
  },
  4: {
    title: 'Respond Using Information',
    en: 'In this part, you will read an information table and then listen to three questions. Use the details in the table to answer each question accurately. You will have 45 seconds to read the table, 3 seconds to prepare before each question, and 15, 15, and 30 seconds to answer.',
    ko: '표를 45초 동안 읽은 뒤, 질문마다 3초 준비 후 15·15·30초 동안 표를 보고 답해요.'
  },
  5: {
    title: 'Express an Opinion',
    en: 'In this part, you will hear a question asking for your opinion. State your opinion clearly and support it with reasons and examples. You will have 45 seconds to prepare, and 60 seconds to speak.',
    ko: '질문을 듣고 45초 동안 준비한 뒤 60초 동안 의견과 이유를 말해요.'
  }
};

async function partIntro(run, part) {
  const d = DIRECTIONS[part] || { title: PART_INFO[part].en, en: PART_INFO[part].tip, ko: PART_INFO[part].tip };
  if (S.skipDirections) {
    mount(h('div', { class: 'dirscreen' },
      h('div', { class: 'dirband' }, h('span', { class: 'dirbadge' }, 'Directions'), h('span', { class: 'dirskip' }, 'SKIP ▶▶')),
      h('div', { class: 'card dircard' }, h('h2', { class: 'center en', style: 'margin:4px 0' }, d.title))));
    const t0 = performance.now();
    while (performance.now() - t0 < 1000 * FAST && !run.stop) await sleep(40);
    return;
  }
  let wake = null;
  const waitDone = new Promise(res => { wake = res; });
  let settled = false;
  const done = () => { if (!settled) { settled = true; wake(); } };
  const skipBtn = h('button', { class: 'dirskipbtn', onclick: () => { stopSpeak(); done(); } }, 'SKIP ▶▶');
  const stopBtn = h('button', { class: 'btn sm ghost', onclick: () => { run.stop = true; stopSpeak(); done(); } }, '그만하기');
  mount(h('div', { class: 'dirscreen' },
    h('div', { class: 'dirband' }, h('span', { class: 'dirbadge' }, 'Directions'), skipBtn),
    h('div', { class: 'card dircard' },
      h('div', { class: 'muted small' }, PART_INFO[part].qs),
      h('h2', { class: 'en', style: 'margin:8px 0 10px' }, d.title),
      h('div', { class: 'en dirtext' }, d.en),
      h('p', { class: 'muted', style: 'margin-top:12px' }, d.ko),
      h('div', { class: 'row', style: 'margin-top:14px' }, stopBtn)),
    h('div', { class: 'muted small center', style: 'margin-top:10px' }, '안내를 다 읽거나 SKIP을 누르면 바로 다음으로 넘어가요.')));
  const sp = speak(d.en);
  Promise.resolve(sp).then(() => { if (!settled) { stopSpeak(); done(); } });
  const poll = setInterval(() => { if (run.stop) { stopSpeak(); done(); } }, 100);
  await waitDone;
  clearInterval(poll);
  stopSpeak();
}

async function runLoop(run) {
  try { await runLoopInner(run); }
  catch (e) { console.error(e); toast('진행 중 오류가 났어요: ' + (e.message || e), 5000); try { rec.release(); stopSpeak(); noise.stop(); keepAwake(false); } catch (x) {} setExamLand(false); if (RUN === run) { RUN = null; go('#home'); } }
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
  rec.release(); stopSpeak(); noise.stop(); await keepAwake(false); player.release();
  setExamLand(false);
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
const PART_SHORT = { 1: '지문 읽기', 2: '사진 묘사', 3: '질문 답하기', 4: '정보 보고 답하기', 5: '의견 말하기' };
function scoreColor(s, mx) { const f = s / mx; return f >= 0.85 ? 'ok' : f >= 0.6 ? 'navy' : f >= 0.4 ? 'warn' : 'bad'; }
function renderMarkedText(text) {
  const box = h('div', { class: 'box en model-text' });
  if (!text) return box;
  const parts = String(text).split(/(→|↘|↗|\/\/)/g);
  parts.forEach(p => {
    if (!p) return;
    if (p === '→' || p === '↘' || p === '↗' || p === '//') box.appendChild(h('span', { class: 'mark' }, p));
    else box.appendChild(document.createTextNode(p));
  });
  return box;
}

function viewResult(id) {
  hideTabs = true;
  const r = history().find(x => x.id === id); if (!r) return go('#home');
  const items = runItems(r);
  const scoredItems = items.filter(it => r.results[it.key]);
  const unscored = items.filter(it => !r.results[it.key]);
  const parts = {};
  scoredItems.forEach(it => {
    const res = r.results[it.key];
    const ds = decScore(res, it);
    const p = String(it.part);
    if (!parts[p]) parts[p] = { vals: [] };
    if (typeof ds === 'number') parts[p].vals.push(ds);
  });
  let gaugeFrac = 0, gaugeCenter;
  if (r.total) {
    gaugeFrac = (r.total || 0) / 200;
    gaugeCenter = [h('div', { class: 'gauge-big' }, r.level + ' ' + r.total), h('div', { class: 'gauge-sub' }, '200점 만점 · AI 예상')];
  } else {
    const dsVals = scoredItems.map(it => decScore(r.results[it.key], it)).filter(v => typeof v === 'number');
    const mxVals = scoredItems.map(it => maxOf(it));
    if (dsVals.length) {
      const avg = dsVals.reduce((a, b) => a + b, 0) / dsVals.length;
      const mx = mxVals.reduce((a, b) => a + b, 0) / mxVals.length;
      gaugeFrac = mx ? avg / mx : 0;
      gaugeCenter = [h('div', { class: 'gauge-mid' }, '평균 ' + avg.toFixed(1) + ' / ' + mx.toFixed(1)), h('div', { class: 'gauge-sub' }, '문항 평균')];
    } else {
      gaugeCenter = [h('div', { class: 'gauge-mid' }, unscored.length ? '채점 전' : '—'), h('div', { class: 'gauge-sub' }, unscored.length ? '남은 문항 ' + unscored.length + '개' : '')];
    }
  }
  const desc = r.level && LEVEL_DESC[r.level] ? LEVEL_DESC[r.level] : [
    '연습한 문항의 점수와 피드백을 모았어요.',
    '문항을 골라 모범 답안과 내 답변을 하나씩 비교해 보세요.'
  ];
  const achieved = r.level && LEVEL_ORDER.indexOf(r.level) >= LEVEL_ORDER.indexOf(S.target);
  const hero = h('div', { class: 'card center', style: 'padding-top:18px' },
    h('div', { class: 'muted small' }, r.title + ' · ' + fmtDate(r.at)),
    gaugeBox(gaugeFrac, gaugeCenter, { max: 260, stroke: 16, style: 'margin:6px 0 2px' }),
    h('h2', { style: 'margin:10px 0 6px' }, '응시 결과'),
    h('p', { class: 'muted', style: 'margin:2px 0' }, desc[0]),
    h('p', { class: 'muted', style: 'margin:2px 0' }, desc[1]),
    r.total ? h('div', { class: 'row between', style: 'margin-top:12px;text-align:left' },
      h('span', { class: 'muted small' }, '목표 ' + (S.target || '—')),
      h('span', { class: 'pill ' + (achieved ? 'ok' : 'navy') }, achieved ? '🎉 목표 달성!' : '조금만 더!')) : null);

  const partKeys = Object.keys(parts).sort((a, b) => Number(a) - Number(b));
  const partCard = partKeys.length ? h('div', { class: 'card' },
    h('h3', null, '파트별 점수'),
    h('div', { class: 'partrings' }, partKeys.map(p => {
      const v = parts[p];
      const avg = v.vals.length ? v.vals.reduce((a, b) => a + b, 0) / v.vals.length : 0;
      const max = p === '5' ? 5 : 3;
      const ring = h('div', { class: 'pring-ring' });
      ring.innerHTML = ringSVG(Math.max(0, Math.min(1, avg / max)));
      ring.appendChild(h('div', { class: 'pring-num' }, avg.toFixed(1) + ' /' + max.toFixed(1)));
      return h('div', { class: 'pring' }, ring,
        h('div', { class: 'pring-lb' }, 'Part ' + p + ' / ' + (PART_SHORT[p] || PART_INFO[p].name)));
    }))) : null;

  let sel = 0;
  const detBox = h('div');
  const chipEls = [];
  function drawChipState() { chipEls.forEach((c, i) => { c.className = 'chip' + (i === sel ? ' on' : ''); }); }
  function select(i) { sel = i; drawChipState(); drawDetail(); }
  const chipRow = h('div', { class: 'chiprow' }, items.map((it, i) => {
    const res = r.results[it.key];
    const ds = decScore(res, it);
    const mx = maxOf(it);
    const chip = h('button', { class: 'chip', onclick: () => select(i) },
      h('b', null, 'Q' + String(it.n).padStart(2, '0')),
      h('span', { class: 'cs' }, typeof ds === 'number' ? ds.toFixed(1) + ' /' + mx.toFixed(1) : '— /' + mx.toFixed(1)));
    chipEls.push(chip);
    return chip;
  }));

  async function doRescore(it, btn) {
    if (!S.apiKey) return go('#settings');
    if (btn) { btn.disabled = true; btn.textContent = '채점 중…'; }
    try {
      r.results[it.key] = await scoreItem(r, it);
      saveRunResults(r);
      viewResult(r.id);
      toast('채점을 새로 했어요');
    } catch (e) { toast('실패: ' + e.message, 5000); if (btn) { btn.disabled = false; btn.textContent = '다시 채점'; } }
  }

  function modelTab(it, res) {
    const out = h('div');
    const text = res.model_marked || res.model_answer || '';
    if (!text) { out.appendChild(h('p', { class: 'muted' }, '모범 답안이 없어요.')); return out; }
    const speakText = res.model_answer ? res.model_answer.replace(/\s*\/\s*/g, ', ') : text.replace(/→|↘|↗|\/\//g, ' ');
    const words = speakText.trim().split(/\s+/).filter(Boolean).length;
    const rate = S.ttsRate || 0.95;
    const expected = Math.max(1, words * 0.4 / rate);
    const trackI = h('i');
    const timeLbl = h('span', { class: 'muted small' }, '0.0초 / ' + expected.toFixed(1) + '초');
    let playing = false, timerId = null;
    const playBtn = h('button', { class: 'btn sm', onclick: async () => {
      if (playing) { stopSpeak(); return; }
      stopSpeak();
      playing = true; playBtn.textContent = '■ 멈추기';
      const t0 = performance.now();
      trackI.style.width = '0%';
      timerId = setInterval(() => {
        if (!document.body.contains(trackI)) { clearInterval(timerId); return; }
        const el = (performance.now() - t0) / 1000;
        const p = Math.min(1, el / expected);
        trackI.style.width = Math.round(p * 100) + '%';
        timeLbl.textContent = Math.min(el, expected).toFixed(1) + '초 / ' + expected.toFixed(1) + '초';
      }, 100);
      await speak(speakText, undefined, { ai: true });
      clearInterval(timerId);
      trackI.style.width = '100%';
      timeLbl.textContent = expected.toFixed(1) + '초 / ' + expected.toFixed(1) + '초';
      playing = false; playBtn.textContent = '▶ 재생';
    } }, '▶ 재생');
    out.appendChild(h('div', { class: 'row', style: 'margin-bottom:4px;flex-wrap:wrap' },
      playBtn,
      h('button', { class: 'btn sm ghost', onclick: () => addMyLine(text, it.n + '번 모범 답안') }, '📌 저장')));
    out.appendChild(h('div', { class: 'track' }, trackI));
    out.appendChild(h('div', { style: 'margin:2px 0 8px' }, timeLbl));
    out.appendChild(renderMarkedText(text));
    if ((res.pron_words || []).length) {
      out.appendChild(h('div', { class: 'sec-t' }, '발음을 주의할 단어'));
      out.appendChild(h('div', { class: 'pron-list' }, res.pron_words.map(pw => {
        const w = (pw && typeof pw === 'object') ? pw : { word: String(pw || '') };
        return h('div', { class: 'pron-row' },
          h('button', { class: 'word-btn', onclick: () => speak(w.word || '') }, w.word || ''),
          w.ipa ? h('span', null, '[' + w.ipa + ']') : null,
          w.ko_sound ? h('span', { class: 'muted' }, '[' + w.ko_sound + ']') : null,
          w.meaning ? h('span', null, w.meaning) : null);
      })));
    }
    return out;
  }

  function myTab(it, res) {
    const out = h('div');
    const play = h('button', { class: 'btn sm ghost', onclick: async () => {
      const s = await idb.get(r.id + ':' + it.key); if (!s) return toast('녹음이 없어요');
      const a = new Audio(URL.createObjectURL(new Blob([s.buf], { type: s.type }))); a.play().catch(() => toast('재생 실패'));
    } }, '▶ 내 녹음 재생');
    const row = h('div', { class: 'row', style: 'flex-wrap:wrap;margin-bottom:6px' }, play);
    if (res && typeof res.score === 'number') row.appendChild(h('span', { class: 'pill ' + scoreColor(res.score, maxOf(it)) }, res.score + ' / ' + maxOf(it)));
    out.appendChild(row);
    if (res.summary_ko) out.appendChild(h('p', { style: 'font-weight:600;margin:6px 0' }, res.summary_ko));
    if (res.transcript) out.appendChild(h('div', null, h('div', { class: 'sec-t' }, '🗣️ 받아쓰기'), h('div', { class: 'box en' }, res.transcript)));
    if ((res.missed_words || []).length) out.appendChild(h('div', null, h('div', { class: 'sec-t' }, '👂 놓치거나 어색한 단어'), h('div', { class: 'chips' }, res.missed_words.map(w => h('span', { class: 'pill bad en' }, w)))));
    if (res.improved_answer) out.appendChild(h('div', null,
      h('div', { class: 'row between' },
        h('div', { class: 'sec-t' }, '🪄 다듬은 답'),
        h('div', { class: 'row', style: 'gap:6px' }, speakBtn(res.improved_answer), h('button', { class: 'btn sm ghost', onclick: () => addMyLine(res.improved_answer, it.n + '번 다듬은 답') }, '📌'))),
      h('div', { class: 'box en' }, res.improved_answer)));
    if ((res.corrections || []).length) out.appendChild(h('div', null, h('div', { class: 'sec-t' }, '✏️ 표현 고치기'),
      res.corrections.map(c => h('div', { class: 'corr en' }, h('s', null, c.original || ''), ' → ', h('b', null, c.better || ''), c.why_ko ? h('div', { class: 'muted small' }, c.why_ko) : null))));
    if ((res.good_ko || []).length) out.appendChild(h('div', null, h('div', { class: 'sec-t' }, '👍 잘한 점'), h('ul', null, res.good_ko.map(x => h('li', null, x)))));
    if ((res.fix_ko || []).length) out.appendChild(h('div', null, h('div', { class: 'sec-t' }, '🔧 고칠 점'), h('ul', null, res.fix_ko.map(x => h('li', null, x)))));
    if (res.criteria) {
      const chips = Object.entries(res.criteria).filter(([, v]) => typeof v === 'number').map(([k, v]) => h('span', { class: 'pill ' + scoreColor(v, 3) }, (CRIT_KO[k] || k) + ' ' + v));
      if (chips.length) out.appendChild(h('div', { class: 'chips', style: 'margin-top:10px' }, chips));
    }
    return out;
  }

  function drawDetail() {
    detBox.innerHTML = '';
    const it = items[sel]; if (!it) return;
    const res = r.results[it.key];
    const wrap = h('div', { class: 'qcard' });
    const typeName = (PART_INFO[it.part].name.split('· ')[1] || PART_INFO[it.part].name).trim();
    wrap.appendChild(h('div', { class: 'row between', style: 'flex-wrap:wrap' },
      h('div', { style: 'font-weight:800;font-size:17px' }, 'Q' + String(it.n).padStart(2, '0') + ' · ' + typeName),
      res && r.compare && typeof r.compare[it.key] === 'number' ? h('span', { class: 'pill ' + (res.score > r.compare[it.key] ? 'ok' : res.score < r.compare[it.key] ? 'bad' : 'navy') }, '이전 ' + r.compare[it.key] + ' → ' + res.score) : null));
    wrap.appendChild(h('details', { style: 'margin:4px 0' }, h('summary', { class: 'muted small', style: 'margin:6px 0' }, '문제 보기'), itemContent(it, true)));
    if (!res) {
      wrap.appendChild(h('p', { class: 'muted' }, '아직 채점하지 않은 문항이에요.'));
      const btn = h('button', { class: 'btn', onclick: () => { if (!S.apiKey) return go('#settings'); doRescore(it, btn); } }, S.apiKey ? '채점하기' : '🤖 채점하려면 설정에서 키를 넣어 주세요');
      wrap.appendChild(btn);
      detBox.appendChild(wrap);
      return;
    }
    let tab = 'model';
    const modelBtn = h('button', { class: 'on', onclick: () => { tab = 'model'; renderTab(); } }, '모범 답변');
    const myBtn = h('button', { onclick: () => { tab = 'my'; renderTab(); } }, '내 답변');
    const tabBar = h('div', { class: 'tabs' }, modelBtn, myBtn);
    const tabBox = h('div');
    function renderTab() {
      modelBtn.className = tab === 'model' ? 'on' : '';
      myBtn.className = tab === 'my' ? 'on' : '';
      tabBox.innerHTML = '';
      tabBox.appendChild(tab === 'model' ? modelTab(it, res) : myTab(it, res));
    }
    wrap.append(tabBar, tabBox);
    const retry = h('button', { class: 'btn sm ghost', onclick: () => {
      const gi = (typeof groupItemsOf === 'function' ? groupItemsOf(it) : [it]);
      const cmp = {}; gi.forEach(x => { const rr = r.results[x.key]; if (rr) cmp[x.key] = rr.score; });
      startRun('practice', '다시 답하기 · ' + it.n + '번' + (gi.length > 1 ? ' 묶음' : ''), gi, cmp);
    } }, '↺ 다시 답하기');
    const rescore = h('button', { class: 'btn sm ghost', onclick: () => doRescore(it, rescore) }, '다시 채점');
    wrap.appendChild(h('div', { class: 'row', style: 'margin-top:12px;flex-wrap:wrap' }, retry, rescore));
    const shadowTarget = res.improved_answer || (res.model_answer ? res.model_answer.replace(/\s*\/\s*/g, ', ') : '') || res.transcript || '';
    if (shadowTarget) wrap.appendChild(h('div', { style: 'margin-top:10px' }, h('div', { class: 'sec-t' }, '🎙️ 따라 말하기'), shadowWidget(shadowTarget)));
    detBox.appendChild(wrap);
    renderTab();
  }

  const bottomCard = h('div', { class: 'card' },
    unscored.length ? h('button', { class: 'btn', style: 'margin-bottom:8px', onclick: () => S.apiKey ? go('#result/' + id + '/score') : go('#settings') }, S.apiKey ? `🤖 남은 ${unscored.length}문항 채점하기` : '🤖 채점하려면 설정에서 키를 넣어 주세요') : null,
    h('div', { class: 'row' },
      h('button', { class: 'btn ghost', onclick: () => startRun(r.mode, r.title, items) }, '🔁 다시 풀기'),
      h('button', { class: 'btn ghost', onclick: () => go('#home') }, '🏠 홈')));

  mount(topbar('결과'), hero, partCard,
    h('div', { class: 'card' }, h('h3', null, '문항별 피드백'), chipRow, detBox),
    bottomCard);
  drawChipState();
  drawDetail();
}

function speakBtn(text, label) { return h('button', { class: 'btn sm ghost', onclick: () => speak(text, undefined, { ai: true }) }, label || '🔊 듣기'); }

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
  const groupItems = (typeof groupItemsOf === 'function' ? groupItemsOf(it) : [it]);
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
      h('button', { class: 'btn sm ghost', onclick: () => startRun('practice', '오답 다시 풀기', typeof groupItemsOf === 'function' ? groupItemsOf(it) : [it]) }, '다시'))))) : null,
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
function nextMiniSeed() { const n = (store.get('mini_seed', Math.floor(Math.random() * 15)) + 1) % 1000; store.set('mini_seed', n); return n; }
function startMini() { const m = miniTest(nextMiniSeed()); startRun('mini', m.title, m.items); }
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
  const pretestCb = h('input', { type: 'checkbox', checked: S.pretest !== false, style: 'width:auto' });
  const skipDirCb = h('input', { type: 'checkbox', checked: !!S.skipDirections, style: 'width:auto' });
  const azKey = h('input', { type: 'password', value: S.azureKey || '', placeholder: '애저 Speech 키 1', autocomplete: 'off' });
  const azReg = h('input', { value: S.azureRegion || '', placeholder: '지역 (예: koreacentral)', autocomplete: 'off' });
  const azMsg = h('div', { class: 'muted small' }, azureOn() ? '✅ 템플릿 발음 채점은 마이크로소프트 애저로 해요(1~2초).' : '넣으면 템플릿 발음·억양 채점이 1~2초로 빨라져요. 비워 두면 제미나이로 채점해요.');
  const azTest = h('button', { class: 'btn sm ghost', onclick: async () => {
    S.azureKey = azKey.value.trim(); S.azureRegion = azReg.value.trim(); azMsg.textContent = '확인 중…';
    try { const sil = await (await fetch(wavURL(new Int16Array(9600), 16000))).blob(); const j = await azurePron('Hello.', sil, 10000); azMsg.textContent = '✅ 연결됐어요 (' + (j.RecognitionStatus || 'OK') + ') — 저장을 눌러 주세요'; }
    catch (e) { azMsg.textContent = '❌ ' + e.message; }
  } }, '애저 연결 확인');
  const vmode = h('select', null, [['auto', '성우 목소리 (사람처럼 억양 있는 녹음, 추천)'], ['device', '폰 기본 목소리']].map(([v, l]) => h('option', { value: v, selected: (S.voiceMode || 'auto') === v }, l)));
  const aiVoiceCb = h('input', { type: 'checkbox', checked: S.aiVoice !== false, style: 'width:auto' });
  const vinfo = h('div', { class: 'muted small' }, '성우 목소리 확인 중…');
  voice.loadIndex().then(ix => { vinfo.textContent = ix && ix.size ? '✅ 시험 문제·템플릿 문장 ' + ix.size + '개가 성우 목소리로 준비돼 있어요.' : '성우 목소리를 아직 받지 못했어요 (잠시 뒤 다시 열어 보세요).'; });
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
      h('h3', null, '🎯 발음 채점 (마이크로소프트 애저)'),
      h('label', null, '애저 Speech 키'), azKey,
      h('label', null, '지역'), azReg, h('div', { class: 'row', style: 'margin-top:8px' }, azTest), azMsg,
      h('h3', null, '📲 설정 옮기기'),
      h('div', { class: 'muted small' }, '키를 다른 폰(또는 홈 화면 앱)에 한 번에 넣어요. 링크 안에 키가 들어 있으니 믿는 사람에게 1:1로만 보내 주세요.'),
      h('div', { class: 'row', style: 'margin-top:8px;gap:8px' },
        h('button', { class: 'btn sm', onclick: shareSettings }, '📤 설정 링크 보내기'),
        h('button', { class: 'btn sm ghost', onclick: async () => { let t = ''; try { t = await navigator.clipboard.readText(); } catch (e) {} if (!/import=|^[A-Za-z0-9_-]{20,}$/.test(String(t).trim())) t = prompt('받은 설정 링크를 붙여넣어 주세요') || ''; if (t) viewImport(t); } }, '📥 받은 링크 붙여넣기')),
      h('h3', null, '🎧 시험 설정'),
      h('label', null, '읽어 주는 목소리'), vmode, vinfo,
      h('label', { class: 'row', style: 'font-weight:600' }, aiVoiceCb, ' 모범 답안은 AI 목소리로 읽기 (제미나이 · 하루 무료 횟수가 적어서 넘으면 폰 목소리로 바뀌어요)'),
      h('label', null, '질문 읽어주는 속도'), rate,
      h('label', { class: 'row', style: 'font-weight:600' }, showQ, ' 8~10번 질문을 글로도 보기 (실제 시험엔 안 보여요)'),
      h('label', { class: 'row', style: 'font-weight:600' }, keepMic, ' 시험 내내 마이크 켜 두기 (마이크 허용 창이 자주 뜰 때만)'),
      h('label', { class: 'row', style: 'font-weight:600' }, noiseCb, ' 시험장 소음 켜기 (옆사람 웅성거림처럼 낮은 잡음)'),
      h('label', { class: 'row', style: 'font-weight:600' }, pretestCb, ' 시험 전 점검 매일 보기'),
      h('label', { class: 'row', style: 'font-weight:600' }, skipDirCb, ' 파트 안내 건너뛰기'),
      h('button', { class: 'btn sm ghost', style: 'margin-top:8px', onclick: () => { snd.unlock(); speak('This is a sample question. How often do you go to a coffee shop?'); } }, '🔊 목소리 들어보기')),
    h('button', { class: 'btn', onclick: () => {
      S.apiKey = key.value.trim(); S.model = model.value.trim() || 'auto'; S.ttsRate = parseFloat(rate.value); S.showInfoQ = showQ.checked; S.keepMic = keepMic.checked; S.noise = noiseCb.checked;
      S.azureKey = azKey.value.trim(); S.azureRegion = azReg.value.trim();
      S.pretest = pretestCb.checked; S.skipDirections = skipDirCb.checked; S.voiceMode = vmode.value; S.aiVoice = aiVoiceCb.checked; store.del('aivoice_off'); store.del('dead_models'); store.del('model_cache'); store.del('fast_model_cache');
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

/* ---------- 처음 소개 슬라이드 ---------- */
function viewIntro() {
  hideTabs = true;
  const art1 = h('div', { class: 'intro-art' },
    h('div', { class: 'mock-card' },
      h('div', { class: 'mock-gauge' }, 'AL'),
      h('div', null, h('b', null, '예상 등급 AL 170'), h('div', { class: 'muted small' }, '파트별 점수까지 한눈에'))),
    h('div', { class: 'intro-parts' },
      h('span', { class: 'pill navy' }, 'Part 1 2.4'), h('span', { class: 'pill navy' }, 'Part 2 2.1'),
      h('span', { class: 'pill navy' }, 'Part 3 2.6'), h('span', { class: 'pill navy' }, 'Part 5 3.8')));
  const art2 = h('div', { class: 'intro-art' },
    h('div', { class: 'intro-parts' },
      ['Part 1 지문 읽기', 'Part 2 사진 묘사', 'Part 3 질문 답하기', 'Part 4 정보 보고 답하기', 'Part 5 의견 말하기'].map(x => h('span', { class: 'pill' }, x))),
    h('div', { class: 'muted small' }, '약한 파트만 골라서 반복 연습'));
  const art3 = h('div', { class: 'intro-art' },
    h('div', { class: 'row', style: 'gap:8px;flex-wrap:wrap;justify-content:center' },
      h('span', { class: 'pill navy' }, '🎧 리스닝'), h('span', { class: 'pill navy' }, '👁 쉐도잉'), h('span', { class: 'pill navy' }, '✏️ 테스트')),
    h('div', { class: 'muted small' }, '고득점 답변 문장을 내 것으로'));
  const art4 = h('div', { class: 'intro-art' },
    h('div', { class: 'intro-flow' },
      h('span', null, '진단'), '→', h('span', null, '분석'), '→', h('span', null, '보완')),
    h('div', { class: 'muted small' }, '🔄 매일 조금씩 반복'));
  const slides = [
    { art: art1, title: '모의고사로 실력 진단', desc: '실제 시험처럼 11문항을 풀면 AI가 예상 등급과 파트별 점수를 알려 줘요.' },
    { art: art2, title: '실전문제로 약한 파트 집중', desc: '부족한 파트만 골라서 짧게 반복하며 약점을 채울 수 있어요.' },
    { art: art3, title: '템플릿으로 고득점 답변', desc: '리스닝·쉐도잉·테스트로 고득점 답변 문장을 자연스럽게 익혀요.' },
    { art: art4, title: '진단 → 분석 → 보완 반복', desc: '매일 조금씩 진단하고 보완하면 목표 등급에 가까워져요.' }
  ];
  let idx = 0;
  const dots = slides.map(() => h('span', { class: 'pdot' }));
  const slideBox = h('div', { class: 'intro-slide' });
  const prevBtn = h('button', { class: 'btn ghost', onclick: () => show(idx - 1) }, '이전');
  const nextBtn = h('button', { class: 'btn', onclick: () => { if (idx === slides.length - 1) finishIntro(); else show(idx + 1); } }, '다음');
  function finishIntro() { store.set('intro_seen', true); hideTabs = false; go('#setup'); }
  const skipBtn = h('button', { class: 'linkbtn', onclick: finishIntro }, '건너뛰기');
  function show(i) {
    idx = Math.max(0, Math.min(slides.length - 1, i));
    dots.forEach((d, k) => { d.className = 'pdot' + (k === idx ? ' on' : ''); });
    slideBox.innerHTML = '';
    slideBox.append(slides[idx].art, h('h2', { class: 'center' }, slides[idx].title), h('p', { class: 'center muted', style: 'margin:0' }, slides[idx].desc));
    prevBtn.style.visibility = idx === 0 ? 'hidden' : 'visible';
    nextBtn.textContent = idx === slides.length - 1 ? '시작하기' : '다음';
  }
  const root = h('div', { class: 'intro' },
    h('div', { class: 'row between', style: 'padding:6px 0' },
      h('div', { class: 'brand', style: 'font-size:20px', html: '<b>말</b>문' }),
      skipBtn),
    slideBox,
    h('div', { class: 'pdots center', style: 'justify-content:center;margin:10px 0' }, dots),
    h('div', { class: 'row', style: 'gap:10px' }, prevBtn, nextBtn));
  let sx = 0, sy = 0;
  root.addEventListener('touchstart', (e) => { const t = e.changedTouches[0]; sx = t.clientX; sy = t.clientY; }, { passive: true });
  root.addEventListener('touchend', (e) => {
    const t = e.changedTouches[0]; const dx = t.clientX - sx, dy = t.clientY - sy;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) { if (idx < slides.length - 1) show(idx + 1); }
      else if (idx > 0) show(idx - 1);
    }
  }, { passive: true });
  mount(root);
  show(0);
}

/* ---------- 라우터 ---------- */
// 다른 파일(templates.js, practice.js 등)이 화면을 더하거나 덮어쓸 때: registerRoute('이름', (b, c) => { ... })
const ROUTES = {};
function registerRoute(name, fn) { ROUTES[name] = fn; }
function route() {
  hideTabs = false;
  PENDING_RUN = null;
  const hsh = location.hash || '#home';
  if (hsh !== '#run') setExamLand(false);
  if (RUN && hsh !== '#run') { RUN.stop = true; stopSpeak(); }
  if (!S.onboarded && hsh !== '#setup') {
    if (!store.get('intro_seen')) return viewIntro();
    return viewSetup(false);
  }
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
// AI로 만든 모의고사 불러오기 (앱 시작 시)
(function loadCustomTests() {
  const c = store.get('custom_tests', []);
  if (!Array.isArray(c)) return;
  c.forEach(raw => {
    try {
      if (!raw || !Array.isArray(raw.pictures) || raw.pictures.length !== 2) return;
      if (!Array.isArray(raw.read) || raw.read.length !== 2 || !raw.respond || !raw.info || typeof raw.opinion !== 'string') return;
      TESTS.push(buildTest(raw, TESTS.length));
    } catch (e) {}
  });
})();
window.addEventListener('hashchange', route);
document.addEventListener('touchend', function once() { snd.unlock(); document.removeEventListener('touchend', once); }, { passive: true });
document.addEventListener('click', function once2() { snd.unlock(); document.removeEventListener('click', once2); });
document.addEventListener('visibilitychange', () => { if (!document.hidden && RUN) toast('시험 중엔 앱을 나가지 마세요 — 녹음이 끊길 수 있어요', 3500); });
/* ---------- 설정 옮기기: 키를 링크 하나로 다른 폰에 넣기 ---------- */
function settingsCode() {
  const o = { v: 1, g: S.apiKey || '', a: S.azureKey || '', r: S.azureRegion || '' };
  return btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function readSettingsCode(txt) {
  let c = String(txt || '').trim(); const i = c.indexOf('#import='); if (i >= 0) c = c.slice(i + 8);
  c = c.replace(/-/g, '+').replace(/_/g, '/'); while (c.length % 4) c += '=';
  const o = JSON.parse(decodeURIComponent(escape(atob(c))));
  if (!o || o.v !== 1) throw new Error('설정 코드가 아니에요');
  return o;
}
function settingsLink() { return location.origin + location.pathname + '#import=' + settingsCode(); }
async function shareSettings() {
  if (!S.apiKey && !S.azureKey) return toast('먼저 키를 넣고 저장해 주세요', 3000);
  const url = settingsLink();
  try { if (navigator.share) { await navigator.share({ title: '말문 설정', text: '말문 앱 설정이에요. 눌러서 열면 키가 자동으로 들어가요. (다른 사람에게 보내지 마세요)', url }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
  try { await navigator.clipboard.writeText(url); toast('설정 링크를 복사했어요. 카톡 1:1로만 보내 주세요', 4000); } catch (e) { prompt('이 링크를 복사해서 보내 주세요', url); }
}
function viewImport(code) {
  let o; try { o = readSettingsCode(code); } catch (e) { toast('설정 링크가 잘못됐어요', 3000); location.replace(location.pathname + '#home'); return; }
  const tail = k => k ? '…' + String(k).slice(-4) : '없음';
  mount(h('div', { class: 'top' }, h('div', { class: 'title brand' }, '말문 설정 받기')),
    h('div', { class: 'card' },
      h('p', null, '보내 준 설정을 이 폰에 넣을까요?'),
      h('div', { class: 'box' }, '🤖 제미나이 키: ', tail(o.g)), h('div', { class: 'box', style: 'margin-top:6px' }, '🎯 애저 키: ', tail(o.a), o.r ? ' (' + o.r + ')' : ''),
      h('button', { class: 'btn', style: 'margin-top:14px', onclick: () => {
        if (o.g) S.apiKey = o.g; if (o.a) S.azureKey = o.a; if (o.r) S.azureRegion = o.r;
        if (!S.name) S.name = '나'; S.onboarded = true; saveSettings(); store.set('intro_seen', true);
        store.del('dead_models'); store.del('model_cache'); store.del('fast_model_cache');
        toast('✅ 설정을 넣었어요', 2500); location.replace(location.pathname + '#home');
      } }, '✅ 이 폰에 넣기'),
      h('button', { class: 'btn ghost', style: 'margin-top:8px', onclick: () => { location.replace(location.pathname + '#home'); } }, '취소')));
}
document.addEventListener('DOMContentLoaded', () => { voice.loadIndex(); if ((location.hash || '').startsWith('#import=')) return viewImport(location.hash); route(); }); // 모든 스크립트(모듈)를 읽은 뒤 첫 화면

if ('serviceWorker' in navigator) { window.addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => {}); }); }
