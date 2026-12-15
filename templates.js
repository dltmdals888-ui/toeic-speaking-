// 템플릿 탭 화면 — 말문 (일감 02)
// app.js의 전역(h, mount, topbar, toast, go, store, speak, stopSpeak, sleep, snd, rec,
// toWav16k, blobToB64, gemini, shadowCheck, addMyLine, registerRoute, S)을 그대로 씁니다.
'use strict';

const TPL_LEVELS = ['IM', 'IH', 'AL'];
const TPL_PARTS = [
  [1, 'Part 1. 지문읽기'],
  [2, 'Part 2. 사진묘사'],
  [3, 'Part 3. 질문에 답하기'],
  [4, 'Part 4. 정보 보고 답하기'],
  [5, 'Part 5. 의견 말하기']
];

/* ---------- 다른 화면에서 쓰는 전역 함수 ---------- */
function getTemplateBookmarks() {
  const arr = store.get('tpl_bookmarks', []);
  return Array.isArray(arr) ? arr : [];
}
function templateProgress() {
  const p = store.get('tpl_progress', {});
  return (p && typeof p === 'object' && !Array.isArray(p)) ? p : {};
}
function allTemplateSets() {
  const base = (typeof TEMPLATE_SETS !== 'undefined' && Array.isArray(TEMPLATE_SETS)) ? TEMPLATE_SETS : [];
  const custom = store.get('custom_tpl', []);
  return base.concat(Array.isArray(custom) ? custom : []);
}
function startTemplate(id, mode) {
  go('#templates/' + mode + '/' + id);
}

/* ---------- 내부 도구 ---------- */
let tplStopFn = null;
function tplStopAll() {
  const fn = tplStopFn;
  tplStopFn = null;
  if (fn) { try { fn(); } catch (e) {} }
  try { stopSpeak(); } catch (e) {}
}
function tplPad2(n) { return String(n).padStart(2, '0'); }
function tplMark(setId, mode) {
  const p = templateProgress();
  p[setId] = p[setId] || {};
  p[setId][mode] = true;
  store.set('tpl_progress', p);
}
function tplTargetLevel() {
  const t = (typeof S !== 'undefined' && S) ? S.target : '';
  if (['AL', 'AM', 'AH'].includes(t)) return 'AL';
  if (t === 'IH') return 'IH';
  return 'IM';
}
function tplCurrentLevel() {
  const lv = store.get('tpl_level', null);
  return TPL_LEVELS.includes(lv) ? lv : tplTargetLevel();
}
function tplCurrentPart() {
  const p = Number(store.get('tpl_part', 1));
  return (p >= 1 && p <= 5) ? p : 1;
}
function tplFindSet(id) {
  const found = allTemplateSets().find(s => s.id === id) || null;
  if (found && typeof voice !== 'undefined') voice.prefetch((found.lines || []).map(l => l.en));
  return found;
}
function tplCustomSets() {
  const c = store.get('custom_tpl', []);
  return Array.isArray(c) ? c : [];
}
function tplLabelFor(s) {
  if (String(s.id || '').startsWith('AI-') || s.no === 0) {
    const i = tplCustomSets().findIndex(x => x.id === s.id);
    return 'AI SET ' + (i >= 0 ? i + 1 : 1);
  }
  return 'SET ' + tplPad2(s.no);
}
function tplInfoBody(set) {
  if (set.part === 2 && set.img) {
    return h('div', null,
      h('img', { class: 'qimg', src: set.img, alt: set.title_ko || '사진' }),
      set.title_ko ? h('div', { class: 'muted small', style: 'margin-top:6px' }, set.title_ko) : null
    );
  }
  const q = set.question || set.title_ko || '';
  return h('div', null,
    q ? h('div', { class: 'scenario' }, q) : null,
    (q && set.question && set.title_ko) ? h('div', { class: 'muted small' }, set.title_ko) : null
  );
}
function tplFmt3(v) {
  const n = Number(v);
  return isFinite(n) ? Math.max(0, Math.min(3, n)).toFixed(1) : '?';
}
function tplPillClass(v) {
  const n = Number(v);
  if (!isFinite(n)) return 'pill navy';
  return n >= 2.5 ? 'pill ok' : n >= 1.5 ? 'pill warn' : 'pill bad';
}
function tplScoreNum(v) {
  if (v === null || v === undefined || v === '') return NaN;
  const n = Number(v);
  return isFinite(n) ? Math.max(0, Math.min(3, n)) : NaN;
}
function tplScoreAll() {
  const m = store.get('tpl_score', {});
  return (m && typeof m === 'object' && !Array.isArray(m)) ? m : {};
}
function tplScoreKey(setId, idx) { return String(setId || '') + '#' + Number(idx || 0); }
function tplSavedScore(setId, idx) {
  const r = tplScoreAll()[tplScoreKey(setId, idx)];
  return (r && typeof r === 'object') ? r : null;
}
function tplSaveBest(setId, idx, pron, into) {
  const m = tplScoreAll();
  const k = tplScoreKey(setId, idx);
  const old = (m[k] && typeof m[k] === 'object') ? m[k] : {};
  const op = Number(old.pron), oi = Number(old.into);
  const np = tplScoreNum(pron), ni = tplScoreNum(into);
  const next = {
    pron: isFinite(np) ? (isFinite(op) ? Math.max(op, np) : np) : (isFinite(op) ? op : null),
    into: isFinite(ni) ? (isFinite(oi) ? Math.max(oi, ni) : ni) : (isFinite(oi) ? oi : null)
  };
  if (next.pron == null && next.into == null) return;
  m[k] = next;
  store.set('tpl_score', m);
}
function tplNormWords(text, raw) {
  const out = [];
  if (Array.isArray(raw)) {
    raw.forEach(x => {
      if (typeof x === 'string') { const w = x.trim(); if (w) out.push({ w, ok: false, tip_ko: '' }); return; }
      if (!x || typeof x !== 'object') return;
      const w = String(x.w == null ? '' : x.w).trim();
      if (!w) return;
      out.push({ w, ok: x.ok !== false, tip_ko: String(x.tip_ko == null ? '' : x.tip_ko).trim() });
    });
  }
  // 문장 단어 순서대로 다시 맞춘다(AI가 일부 단어만 돌려줘도 문장이 잘리지 않게)
  const key = w => String(w).toLowerCase().replace(/[^a-z0-9']/g, '');
  const sent = String(text || '').split(/\s+/).filter(Boolean);
  if (!sent.length) return out;
  const bad = new Map(); out.filter(x => !x.ok).forEach(x => { const k = key(x.w); if (k && !bad.has(k)) bad.set(k, x.tip_ko); });
  return sent.map(w => { const k = key(w); return bad.has(k) ? { w, ok: false, tip_ko: bad.get(k) } : { w, ok: true, tip_ko: '' }; });
}
function tplModeBtn(s, mode, label, prog) {
  const done = !!(prog && prog[s.id] && prog[s.id][mode]);
  return h('button', {
    class: 'btn sm ghost',
    style: 'flex:1;padding:9px 2px;font-size:13px;border-radius:10px;white-space:nowrap',
    onclick: () => startTemplate(s.id, mode)
  }, label + (done ? ' ✓' : ''));
}

/* ---------- 목록 화면 ---------- */
function viewTemplateList() {
  tplStopAll();
  const level = tplCurrentLevel();
  const part = tplCurrentPart();
  const prog = templateProgress();

  // 기본 세트 + AI 세트를 현재 등급·파트로 거르기
  const baseSets = ((typeof TEMPLATE_SETS !== 'undefined' && Array.isArray(TEMPLATE_SETS)) ? TEMPLATE_SETS : [])
    .filter(s => s.level === level && s.part === part)
    .map(s => ({ s, label: tplLabelFor(s) }));
  const customAll = tplCustomSets();
  const customSets = customAll
    .map((s, i) => ({ s, label: 'AI SET ' + (i + 1), i }))
    .filter(x => x.s && x.s.level === level && x.s.part === part);
  const listSets = baseSets.concat(customSets);

  // 등급 탭
  const levelTabs = h('div', { style: 'display:flex;gap:18px;margin:2px 0 10px;border-bottom:1px solid var(--line)' },
    TPL_LEVELS.map(lv => h('button', {
      style: 'border:0;background:none;padding:8px 4px;font-size:16px;font-weight:800;cursor:pointer;color:' +
        (lv === level ? 'var(--accent-d)' : 'var(--sub)') + ';border-bottom:3px solid ' + (lv === level ? 'var(--accent)' : 'transparent'),
      onclick: () => { tplStopAll(); store.set('tpl_level', lv); viewTemplateList(); }
    }, lv))
  );

  // 파트 칩
  const partChips = h('div', { style: 'display:flex;gap:8px;overflow-x:auto;-webkit-overflow-scrolling:touch;padding:2px 0 10px' },
    TPL_PARTS.map(([p, label]) => h('button', {
      style: 'flex:none;border:0;border-radius:999px;padding:8px 14px;font-size:13.5px;font-weight:700;cursor:pointer;white-space:nowrap;' +
        'background:' + (p === part ? 'var(--navy)' : 'var(--card)') + ';color:' + (p === part ? '#fff' : 'var(--ink)') + ';box-shadow:var(--shadow)',
      onclick: () => { tplStopAll(); store.set('tpl_part', p); viewTemplateList(); }
    }, label))
  );

  // 전체 듣기 상태
  const nowLabel = h('div', { class: 'muted small' });
  const nowText = h('div', { class: 'en', style: 'font-weight:700;margin-top:4px' });
  const nowBox = h('div', { class: 'card', style: 'display:none;margin:4px 0 8px' }, nowLabel, nowText);
  let playingAll = false;
  let playToken = 0;
  const cardMap = {};
  const listenTitle = h('span', { style: 'display:block' }, '템플릿 전체 듣기');
  const listenTile = h('button', { class: 'tile', onclick: () => { toggleAllListen(); } },
    h('span', { class: 'ico' }, '🎧'),
    listenTitle,
    h('span', { class: 'd' }, '연속 재생')
  );
  const viewTile = h('button', { class: 'tile', onclick: () => go('#templates/all/' + level + '-' + part) },
    h('span', { class: 'ico' }, '📂'),
    h('span', { style: 'display:block' }, '템플릿 전체 보기'),
    h('span', { class: 'd' }, '단어·문장 모아보기')
  );

  function markCard(id) {
    Object.keys(cardMap).forEach(k => {
      cardMap[k].style.boxShadow = (k === id) ? '0 0 0 2.5px var(--accent)' : '';
    });
  }
  function resetAllListenUI() {
    playingAll = false;
    listenTitle.textContent = '템플릿 전체 듣기';
    nowBox.style.display = 'none';
    markCard(null);
  }
  function stopAllPlay() {
    playToken++;
    resetAllListenUI();
    tplStopFn = null;
    try { stopSpeak(); } catch (e) {}
  }
  async function toggleAllListen() {
    if (playingAll) { stopAllPlay(); return; }
    const queue = [];
    listSets.forEach(({ s, label }) => {
      (s.lines || []).forEach((l, i) => queue.push({ label, idx: i, total: (s.lines || []).length, en: l.en, setId: s.id }));
    });
    if (!queue.length) { toast('재생할 문장이 없어요'); return; }
    try { snd.unlock(); } catch (e) {}
    playingAll = true;
    listenTitle.textContent = '■ 정지';
    nowBox.style.display = 'block';
    const my = ++playToken;
    tplStopFn = () => {
      if (my === playToken) playToken++;
      playingAll = false;
      listenTitle.textContent = '템플릿 전체 듣기';
      nowBox.style.display = 'none';
      markCard(null);
    };
    for (let qi = 0; qi < queue.length; qi++) {
      if (my !== playToken) break;
      const q = queue[qi];
      nowLabel.textContent = q.label + ' · ' + (q.idx + 1) + '/' + q.total;
      nowText.textContent = q.en;
      markCard(q.setId);
      await speak(q.en);
      if (my !== playToken) break;
      await sleep(1500);
    }
    if (my === playToken) {
      resetAllListenUI();
      tplStopFn = null;
    }
  }

  // 세트 카드
  const setCards = listSets.map(({ s, label }) => {
    const card = h('div', { class: 'card', style: 'margin:10px 0' },
      h('div', { class: 'row', style: 'gap:8px;align-items:flex-start' },
        h('span', { class: 'pill navy', style: 'flex:none' }, label),
        h('div', { style: 'font-weight:700;flex:1' }, s.title_ko || '')
      ),
      h('div', { style: 'display:flex;gap:6px;margin-top:10px' },
        tplModeBtn(s, 'listen', '🎧 리스닝', prog),
        tplModeBtn(s, 'shadow', '👁 쉐도잉', prog),
        tplModeBtn(s, 'test', '✏️ 테스트', prog)
      )
    );
    cardMap[s.id] = card;
    return card;
  });

  // AI 세트 만들기
  const aiStatus = h('div', { class: 'muted small', style: 'margin-top:8px' });
  const aiLv = h('select', null, TPL_LEVELS.map(x => h('option', { value: x, selected: x === level }, x)));
  const aiPart = h('select', null, TPL_PARTS.map(([p, l]) => h('option', { value: String(p), selected: p === part }, l)));
  const aiGo = h('button', { class: 'btn', style: 'margin-top:10px' }, '✨ 세트 만들기');
  aiGo.addEventListener('click', async () => {
    if (typeof S === 'undefined' || !S.apiKey) {
      toast('AI 키가 필요해요. 설정에서 키를 넣어 주세요', 3500);
      go('#settings');
      return;
    }
    const lv = aiLv.value;
    const p = Number(aiPart.value);
    aiGo.disabled = true;
    aiGo.textContent = 'AI가 만드는 중…';
    aiStatus.textContent = '';
    try {
      const raw = await gemini([{ text: tplAiPrompt(lv, p) }], { onStatus: t => { aiStatus.textContent = t; } });
      const set = tplNormalizeAiSet(raw, lv, p);
      const arr = tplCustomSets().slice();
      arr.push(set);
      const ok = store.set('custom_tpl', arr);
      if (!ok) throw new Error('저장 공간이 부족해요');
      store.set('tpl_level', lv);
      store.set('tpl_part', p);
      toast('AI 세트를 추가했어요');
      viewTemplateList();
    } catch (e) {
      const msg = (e && e.message === 'NO_KEY') ? 'AI 키가 필요해요. 설정에서 키를 넣어 주세요' : ((e && e.message) || String(e));
      aiStatus.textContent = '실패: ' + msg;
      toast('실패: ' + msg, 4000);
      aiGo.disabled = false;
      aiGo.textContent = '✨ 세트 만들기';
    }
  });
  const aiPanel = h('div', { class: 'card', style: 'display:none' },
    h('h3', null, '🤖 AI로 새 세트 만들기'),
    h('label', null, '등급'), aiLv,
    h('label', null, '파트'), aiPart,
    h('p', { class: 'muted small' }, '지금 AI 키로 새 연습 세트 1개를 만들어 목록 끝에 추가해요. 파트 2는 사진 없이 상황 설명으로 만들어져요.'),
    aiGo, aiStatus
  );
  const aiToggle = h('button', {
    class: 'btn ghost',
    onclick: () => {
      const open = aiPanel.style.display === 'none';
      aiPanel.style.display = open ? 'block' : 'none';
      if (open) aiPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, '🤖 AI로 새 세트 만들기');

  const empty = !listSets.length
    ? h('div', { class: 'card' }, h('p', { class: 'muted' }, '이 등급·파트에는 아직 세트가 없어요. 아래에서 AI로 새 세트를 만들어 보세요.'))
    : null;

  mount(
    topbar('템플릿', false),
    levelTabs,
    partChips,
    h('div', { class: 'grid2', style: 'margin:2px 0 6px' }, viewTile, listenTile),
    nowBox,
    empty,
    setCards,
    aiToggle,
    aiPanel
  );
}

/* ---------- AI 세트 생성 ---------- */
function tplAiPrompt(lv, p) {
  const diff = lv === 'IM'
    ? 'IM: short, simple sentences with easy everyday vocabulary.'
    : lv === 'IH'
      ? 'IH: connected sentences with natural linking words and clear transitions.'
      : 'AL: rich vocabulary, varied structures, and specific examples.';
  const partRule = p === 1
    ? 'Part 1: lines are 4~6 sentences of an announcement, advertisement, or news item. Total 45~60 English words. Each line is one sentence. question is a short description of the situation.'
    : p === 2
      ? 'Part 2: there is NO image. question is one English sentence describing the scene. lines are 7~9 sentences describing the scene in order: place, the most noticeable person, left/center/right, background, feeling. Do not include an "img" field.'
      : p === 3
        ? 'Part 3: question is one English sentence describing a phone survey situation. lines has 6 items alternating role "Q" and role "A": Q5 (15-second answer), Q6 (15-second answer), Q7 (30-second answer, needs reasons or examples).'
        : p === 4
          ? 'Part 4: question is one English line of schedule/fact information containing times, places, and at least one change (for example "changed from ..."). lines has 6 items alternating role "Q" and role "A" for 3 questions: one asks time or place, one is answered by correcting information starting with "Actually, ...", and one combines two items.'
          : 'Part 5: question is one English opinion question. lines are 7~10 sentences: state your position, give reason 1 with an example, give reason 2, then conclude.';
  return 'You are an English speaking coach for a Korean learner preparing for TOEIC Speaking.\n' +
    'Create ONE new, original practice set for level ' + lv + ', Part ' + p + '. Use a fresh everyday topic. Do not copy any textbook, app, or existing template.\n' +
    'Return ONLY a JSON object with these fields:\n' +
    '{"title_ko":"short Korean title","question":"...","lines":[{"en":"...","ko":"..."}],"vocab":[{"en":"...","ko":"..."}]}\n' +
    'Rules:\n' +
    '- ' + partRule + '\n' +
    '- For Parts 3 and 4, each lines item must include "role":"Q" or "role":"A".\n' +
    '- Please make sure every lines item has "en" (English) and "ko" (natural Korean translation).\n' +
    '- vocab: 4~8 useful words or short phrases from the set, each with English "en" and Korean "ko".\n' +
    '- Difficulty: ' + diff + '\n' +
    'All English must be natural, original, and correct.';
}
function tplNormalizeAiSet(raw, lv, p) {
  if (!raw || typeof raw !== 'object') throw new Error('AI 세트 형식이 맞지 않아요');
  const rawLines = Array.isArray(raw.lines) ? raw.lines : [];
  const lines = [];
  rawLines.forEach((l, i) => {
    if (!l || typeof l !== 'object') return;
    const en = String(l.en == null ? '' : l.en).trim();
    if (!en) return;
    const item = { en, ko: String(l.ko == null ? '' : l.ko).trim() };
    if (p === 3 || p === 4) {
      item.role = l.role === 'Q' ? 'Q' : (l.role === 'A' ? 'A' : (i % 2 === 0 ? 'Q' : 'A'));
    }
    lines.push(item);
  });
  if (lines.length < 4) throw new Error('AI 세트의 문장이 부족해요');
  if (p === 3 || p === 4) {
    if (!lines.some(l => l.role === 'Q')) lines[0].role = 'Q';
  }
  const rawVocab = Array.isArray(raw.vocab) ? raw.vocab : [];
  const vocab = [];
  rawVocab.forEach(v => {
    if (!v || typeof v !== 'object') return;
    const en = String(v.en == null ? '' : v.en).trim();
    if (!en) return;
    vocab.push({ en, ko: String(v.ko == null ? '' : v.ko).trim() });
  });
  if (vocab.length < 4) throw new Error('AI 세트의 단어가 부족해요');
  const titleKo = String(raw.title_ko == null ? '' : raw.title_ko).trim() || (lv + ' Part ' + p + ' AI 세트');
  const fallbackQ = p === 3 ? 'You are answering a phone survey. Answer the three questions.'
    : p === 4 ? 'Information schedule'
      : p === 5 ? 'What do you think about this topic?'
        : 'Practice set';
  const question = String(raw.question == null ? '' : raw.question).trim() || fallbackQ;
  return {
    id: 'AI-' + lv + '-P' + p + '-' + Date.now().toString(36),
    level: lv, part: p, no: 0,
    title_ko: titleKo,
    question,
    lines,
    vocab: vocab.slice(0, 8)
  };
}

/* ---------- 리스닝 ---------- */
function viewTemplateListen(id) {
  tplStopAll();
  const set = tplFindSet(id);
  if (!set) {
    mount(topbar('리스닝', () => go('#templates')),
      h('div', { class: 'card' }, h('p', null, '세트를 찾을 수 없어요.')));
    return;
  }
  const lines = Array.isArray(set.lines) ? set.lines : [];
  const rows = [];
  let tok = 0;
  let playing = false;
  const heard = new Set();

  function setCurrent(i) {
    rows.forEach((r, j) => { r.style.background = (j === i) ? 'var(--accent-soft)' : ''; });
  }
  function markHeard(i) {
    heard.add(i);
    if (lines.length && heard.size >= lines.length) tplMark(set.id, 'listen');
  }
  const playAllBtn = h('button', { class: 'btn', onclick: () => playAll() }, '▶ 전체 재생');

  function stopPlay() {
    tok++;
    playing = false;
    try { stopSpeak(); } catch (e) {}
    playAllBtn.textContent = '▶ 전체 재생';
    setCurrent(-1);
  }
  async function playOne(i) {
    if (playing) stopPlay();
    const my = ++tok;
    setCurrent(i);
    await speak(lines[i].en);
    if (my === tok) { setCurrent(-1); markHeard(i); }
  }
  async function playAll() {
    if (playing) { stopPlay(); return; }
    if (!lines.length) return;
    const my = ++tok;
    playing = true;
    playAllBtn.textContent = '■ 정지';
    for (let i = 0; i < lines.length; i++) {
      if (my !== tok) break;
      setCurrent(i);
      await speak(lines[i].en);
      if (my !== tok) break;
      markHeard(i);
      await sleep(300);
    }
    if (my === tok) {
      playing = false;
      playAllBtn.textContent = '▶ 전체 재생';
      setCurrent(-1);
    }
  }

  lines.forEach((l, i) => {
    const row = h('div', {
      style: 'padding:10px 8px;border-top:1px solid var(--line);display:flex;gap:10px;align-items:flex-start;border-radius:10px'
    },
      h('button', { class: 'btn sm ghost', style: 'flex:none;padding:4px 9px', onclick: () => playOne(i) }, '🔊'),
      h('div', { style: 'flex:1' },
        h('div', { class: 'en', style: 'font-weight:' + (l.role === 'Q' ? '800' : '600') }, l.en),
        l.ko ? h('div', { class: 'muted small' }, l.ko) : null
      )
    );
    rows.push(row);
  });
  if (rows.length) rows[0].style.borderTop = '0';

  tplStopFn = () => {
    tok++;
    playing = false;
    playAllBtn.textContent = '▶ 전체 재생';
  };

  mount(
    topbar('[' + set.level + '] Part ' + set.part + ' 리스닝', () => go('#templates')),
    h('div', { class: 'card' }, tplInfoBody(set)),
    playAllBtn,
    lines.length
      ? h('div', { class: 'card', style: 'padding:4px 10px;margin-top:12px' }, rows)
      : h('div', { class: 'card' }, h('p', { class: 'muted' }, '문장이 없어요.')),
    h('p', { class: 'muted small center', style: 'margin-top:10px' }, '문장을 모두 들으면 리스닝 완료 ✓ 로 표시돼요.')
  );
}

/* ---------- 쉐도잉 · 테스트 공통 ---------- */
async function tplNativeAudioPart(text) {
  if (typeof voice === 'undefined' || !voice) return null;
  try { await voice.loadIndex(); } catch (e) {}
  try {
    if (!voice.has(text)) return null;
    const r = await fetch(voice.url(text));
    if (!r || r.ok === false) return null;
    const b = await r.blob();
    return { inline_data: { mime_type: 'audio/mp3', data: await blobToB64(b) } };
  } catch (e) { return null; }
}
// 학습자가 실제로 말한 글(said)과 목표 문장을 단어별로 맞춰서 일치율·점수 상한을 정한다(AI가 후하게 주는 것 막기)
function tplStrictCap(r, text) {
  const norm = w => String(w).toLowerCase().replace(/[^a-z0-9']/g, '');
  const tgt = String(text || '').split(/\s+/).map(norm).filter(Boolean);
  const said = String(r.said || '').split(/\s+/).map(norm).filter(Boolean);
  if (!tgt.length) return;
  let matched = 0, missing = [];
  if (said.length) {
    const n = tgt.length, m = said.length, L = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = tgt[i] === said[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    let i = 0, j = 0; while (i < n && j < m) { if (tgt[i] === said[j]) { matched++; i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) { missing.push(i); i++; } else j++; }
    while (i < n) { missing.push(i); i++; }
  } else missing = tgt.map((_, i) => i);
  const pct = Math.round(matched / tgt.length * 100);
  r.match = typeof r.match === 'number' ? Math.min(r.match, pct) : pct;
  const raw = String(text).split(/\s+/).filter(Boolean);
  const have = new Set((r.words || []).map(x => norm(x.w)));
  r.words = (r.words || []).concat(missing.filter(k => !have.has(tgt[k])).map(k => ({ w: raw[k], ok: false, tip_ko: '이 단어가 다르게 들렸거나 빠졌어요' })));
  const cap = pct >= 95 ? 3 : pct >= 85 ? 2.5 : pct >= 70 ? 2 : pct >= 50 ? 1.5 : 1;
  ['pronunciation', 'fluency'].forEach(k => { if (typeof r[k] === 'number') r[k] = Math.min(r[k], cap); });
  if (typeof r.intonation === 'number') r.intonation = Math.min(r.intonation, cap + 0.5);
}
async function tplTestCheck(text, blob, onStatus) {
  // 1순위: 마이크로소프트 애저 발음 평가(전용 엔진, 1~2초). 키가 없거나 실패하면 제미나이로.
  if (typeof azureOn === 'function' && azureOn()) {
    try {
      if (onStatus) onStatus('발음 채점 중…');
      const w0 = await toWav16k(blob);
      return azureToGrade(await azurePron(text, w0.blob, 12000));
    } catch (e) {
      if (/목소리가 안 들렸/.test(e.message)) throw e;
      toast('애저 채점 실패: ' + e.message + ' — 제미나이로 채점할게요', 3500);
    }
  }
  let part, wv = null;
  try {
    wv = await toWav16k(blob);
    part = { inline_data: { mime_type: 'audio/wav', data: await blobToB64(wv.blob) } };
  } catch (e) {
    part = { inline_data: { mime_type: (blob.type || 'audio/mp4').split(';')[0], data: await blobToB64(blob) } };
  }
  // 말을 거의 안 했으면 AI에 보내지 않고 0점
  if (wv && (wv.voiced < 0.4 || wv.rms < 0.003)) {
    return { pronunciation: 0, intonation: 0, fluency: 0, match: 0, said: '', words: String(text).split(/\s+/).filter(Boolean).map(w => ({ w, ok: false, tip_ko: '안 들렸어요' })), stress_ko: '목소리가 거의 녹음되지 않았어요.', feedback_ko: '폰을 입 가까이 대고 문장을 소리 내어 다시 읽어 주세요.' };
  }
  // 성우 음성과 목표 문장을 AI에게 주면 '맞게 들은 척' 하므로, 내 녹음만 듣고 받아쓰게 한 뒤 앱이 직접 비교한다
  const native = null;
  const prompt = 'You are a STRICT English pronunciation examiner listening to a Korean learner reading ONE English sentence.\n' +
    'You are NOT told the sentence. Step 1: write in "said" EXACTLY the English words you hear, in order. Do not guess the intended sentence, do not fix grammar. Write mispronounced words as they sounded (e.g. "pery" for "very", "rike" for "like"); unclear parts as "(?)". If there is no clear speech, "said" is "".\n' +
    'Step 2: rate strictly 0-3 in 0.5 steps. pronunciation = clarity of sounds (r/l, f/p, v/b, th, vowels, final consonants, no added vowels). intonation = natural stress and rise/fall (flat or word-by-word = 1.0 or lower). fluency = smooth pace without long pauses. Typical Korean learners get 1.0-2.0; 3.0 only if native-like.\n' +
    'For each clearly mispronounced word, add {"w":"the word you think was intended","tip_ko":"짧은 한국어 요령"} to "bad" (up to 6).\n' +
    'Return ONLY compact JSON: {"said":"...","pronunciation":n,"intonation":n,"fluency":n,"bad":[...],"stress_ko":"강세·억양 한 줄","feedback_ko":"고칠 점 위주 한두 문장"}';
  const parts = [{ text: prompt }];
  if (native) parts.push(native);
  parts.push(part);
  const t0 = Date.now();
  const tick = setInterval(() => { if (onStatus) onStatus('AI가 듣는 중… ' + Math.round((Date.now() - t0) / 1000) + '초'); }, 500);
  try {
    const r = await gemini(parts, { onStatus, timeout: 15000, tries: 2, fast: true, maxOut: 400 });
    if (r && Array.isArray(r.bad) && !Array.isArray(r.words)) r.words = r.bad.map(x => ({ w: x && x.w, ok: false, tip_ko: x && x.tip_ko }));
    if (r) tplStrictCap(r, text);
    return r;
  } finally { clearInterval(tick); }
}

function viewTemplatePractice(id, mode) {
  tplStopAll();
  const set = tplFindSet(id);
  if (!set) {
    mount(topbar(mode === 'shadow' ? '쉐도잉' : '테스트', () => go('#templates')),
      h('div', { class: 'card' }, h('p', null, '세트를 찾을 수 없어요.')));
    return;
  }
  const lines = Array.isArray(set.lines) ? set.lines : [];
  if (!lines.length) {
    mount(topbar('템플릿', () => go('#templates')),
      h('div', { class: 'card' }, h('p', null, '문장이 없어요.')));
    return;
  }
  const isShadow = mode === 'shadow';
  const title = '[' + set.level + '] Part ' + set.part + ' ' + (isShadow ? '쉐도잉' : '테스트');

  let idx = 0;
  let speakToken = 0;
  let speakingNow = false;
  let autoTimer = null;
  let recording = false;
  let recBusy = false;
  let hintsUsed = 0;
  let answered = false;
  const lineBest = {};
  const lineReds = {};
  const redMap = new Map();
  let lastRecUrl = '';

  // 접기 가능한 정보 카드
  const infoBody = tplInfoBody(set);
  const collapseBtn = h('button', {
    class: 'btn sm ghost',
    style: 'padding:3px 10px;font-size:12.5px',
    onclick: () => {
      const hide = infoBody.style.display !== 'none';
      infoBody.style.display = hide ? 'none' : '';
      collapseBtn.textContent = hide ? '펼치기' : '접기';
    }
  }, '접기');
  const infoCard = h('div', { class: 'card' },
    h('div', { class: 'row between', style: 'margin-bottom:4px' },
      h('span', { class: 'muted small' }, (set.part === 2 && set.img) ? '사진' : '질문'),
      collapseBtn
    ),
    infoBody
  );

  // 문장 카드 상단 줄
  const counterEl = h('span', { class: 'muted small', style: 'font-weight:800' });
  const pronBadge = h('span', { class: 'pill navy' }, '발음 ?/3.0');
  const intonBadge = h('span', { class: 'pill navy' }, '억양 ?/3.0');
  const bookmarkBtn = h('button', {
    style: 'border:0;background:transparent;font-size:19px;cursor:pointer;padding:2px 5px;border-radius:8px;line-height:1',
    'aria-label': '북마크'
  }, '🔖');
  const playBtn = h('button', {
    class: 'btn sm ghost',
    style: 'flex:none;padding:3px 11px;font-size:15px',
    'aria-label': '문장 다시 듣기',
    onclick: () => togglePlay()
  }, '▶');

  const topRow = h('div', { class: 'row', style: 'gap:6px;flex-wrap:wrap;align-items:center' },
    isShadow ? playBtn : null,
    counterEl,
    h('div', { style: 'flex:1' }),
    pronBadge,
    intonBadge,
    bookmarkBtn
  );

  const enBox = h('div', { class: 'en', style: 'font-size:21px;font-weight:700;line-height:1.5;margin:16px 0 8px;text-align:center' });
  const koBox = h('div', { class: 'muted', style: 'text-align:center;font-size:15px' });
  const revealBox = h('div', { class: 'box en', style: 'display:none;margin-top:10px;text-align:center;font-weight:700' });
  const hintBtn = isShadow ? null : h('button', {
    class: 'btn sm ghost',
    style: 'margin-top:8px',
    onclick: () => useHint()
  }, '💡 힌트 보기 (3/3)');
  const card = h('div', { class: 'card', style: 'text-align:center' },
    topRow, enBox, koBox, revealBox,
    hintBtn ? h('div', { class: 'center', style: 'margin-top:8px' }, hintBtn) : null
  );

  const resultBox = h('div', { class: 'card', style: 'display:none' });
  const recStatus = h('div', { class: 'muted small center', style: 'margin-top:8px;min-height:20px' });
  const recBtn = h('button', {
    style: 'width:82px;height:82px;border-radius:50%;border:0;background:var(--accent);color:#fff;font-size:28px;font-weight:800;' +
      'box-shadow:var(--shadow);cursor:pointer;display:block;margin:0 auto;transition:transform .12s'
  }, '🎙️');

  function maskWord(word, level) {
    if (level >= 3) return word;
    const letters = word.match(/[A-Za-z0-9]/g) || [];
    if (!letters.length) return word;
    if (level <= 0) return word.replace(/[A-Za-z0-9]/g, '_');
    const keep = level === 1 ? 1 : Math.ceil(letters.length / 2);
    let n = 0;
    return word.replace(/[A-Za-z0-9]/g, ch => (++n <= keep ? ch : '_'));
  }
  function renderBlanks() {
    if (isShadow) return;
    const line = lines[idx];
    const words = String(line.en || '').split(/\s+/).filter(Boolean);
    enBox.textContent = '';
    enBox.style.display = 'flex';
    enBox.style.flexWrap = 'wrap';
    enBox.style.gap = '2px 8px';
    enBox.style.justifyContent = 'center';
    words.forEach(w => {
      enBox.appendChild(h('span', { style: 'display:inline-block;letter-spacing:1px' }, maskWord(w, hintsUsed)));
    });
  }
  function updateHintBtn() {
    if (!hintBtn) return;
    hintBtn.textContent = '💡 힌트 보기 (' + (3 - hintsUsed) + '/3)';
    hintBtn.disabled = hintsUsed >= 3;
  }
  function useHint() {
    if (hintsUsed >= 3) return;
    hintsUsed++;
    renderBlanks();
    updateHintBtn();
  }

  function isBookmarked() {
    return getTemplateBookmarks().some(b => b.id === set.id && b.index === idx);
  }
  function updateBookmark() {
    const on = isBookmarked();
    bookmarkBtn.style.background = on ? 'var(--accent-soft)' : 'transparent';
    bookmarkBtn.title = on ? '북마크 해제' : '북마크';
  }
  bookmarkBtn.addEventListener('click', () => {
    const arr = getTemplateBookmarks().slice();
    const exist = arr.findIndex(b => b.id === set.id && b.index === idx);
    if (exist >= 0) {
      arr.splice(exist, 1);
      toast('북마크를 해제했어요');
    } else {
      const line = lines[idx];
      arr.push({ id: set.id, index: idx, en: line.en, ko: line.ko || '', title: set.title_ko || '' });
      toast('🔖 북마크했어요');
    }
    store.set('tpl_bookmarks', arr);
    updateBookmark();
  });

  function setPlayUI(on) {
    speakingNow = on;
    if (isShadow) playBtn.textContent = on ? '⏸' : '▶';
  }
  async function playCurrent() {
    if (!isShadow) return;
    const line = lines[idx];
    if (!line) return;
    const my = ++speakToken;
    try { stopSpeak(); } catch (e) {}
    setPlayUI(true);
    await speak(line.en);
    if (my === speakToken) setPlayUI(false);
  }
  function togglePlay() {
    if (!isShadow) return;
    if (speakingNow) {
      speakToken++;
      try { stopSpeak(); } catch (e) {}
      setPlayUI(false);
    } else {
      playCurrent();
    }
  }

  function setScoreBadges(pron, into) {
    const p = tplScoreNum(pron), i = tplScoreNum(into);
    if (isFinite(p)) {
      pronBadge.textContent = '발음 ' + tplFmt3(p) + '/3.0';
      pronBadge.className = tplPillClass(p);
    } else {
      pronBadge.textContent = '발음 ?/3.0';
      pronBadge.className = 'pill navy';
    }
    if (isFinite(i)) {
      intonBadge.textContent = '억양 ' + tplFmt3(i) + '/3.0';
      intonBadge.className = tplPillClass(i);
    } else {
      intonBadge.textContent = '억양 ?/3.0';
      intonBadge.className = 'pill navy';
    }
  }

  function renderGradedSentence(text, r) {
    const words = tplNormWords(text, r && r.words);
    enBox.style.display = 'flex';
    enBox.style.flexWrap = 'wrap';
    enBox.style.gap = '2px 8px';
    enBox.style.justifyContent = 'center';
    enBox.style.textAlign = 'center';
    enBox.textContent = '';
    words.forEach(item => {
      if (item.ok) {
        enBox.appendChild(h('span', { style: 'display:inline-block' }, item.w));
      } else {
        enBox.appendChild(h('button', {
          style: 'display:inline-block;border:0;background:none;padding:0;font:inherit;color:var(--bad);' +
            'text-decoration:underline;text-decoration-color:var(--bad);text-decoration-thickness:2px;text-underline-offset:3px;cursor:pointer',
          title: item.tip_ko || '다시 듣기',
          onclick: () => {
            toast(item.tip_ko || ('\'' + item.w + '\' 발음을 다시 들어 보세요'));
            speak(item.w);
          }
        }, item.w));
      }
    });
  }

  function collectRedWords(r, line, atIdx) {
    if (!line) return;
    const bad = tplNormWords(line.en, r && r.words).filter(x => !x.ok);
    lineReds[atIdx] = bad.map(x => ({ w: x.w, tip_ko: x.tip_ko || '' }));
    redMap.clear();
    Object.keys(lineReds).forEach(k => {
      (lineReds[k] || []).forEach(x => {
        const key = x.w.toLowerCase();
        const old = redMap.get(key);
        if (!old) redMap.set(key, { w: x.w, tip_ko: x.tip_ko || '' });
        else if (!old.tip_ko && x.tip_ko) old.tip_ko = x.tip_ko;
      });
    });
  }

  function playMyRecording(blob) {
    if (!blob) { toast('녹음이 없어요'); return; }
    try { stopSpeak(); } catch (e) {}
    try { if (lastRecUrl) URL.revokeObjectURL(lastRecUrl); } catch (e) {}
    try {
      lastRecUrl = URL.createObjectURL(blob);
      const a = player.get();
      clearTimeout(player.idleT);
      a.loop = false;
      a.playbackRate = 1; a.defaultPlaybackRate = 1;
      try { a.pause(); } catch (e) {}
      a.src = lastRecUrl;
      const p = a.play();
      if (p && p.catch) p.catch(() => toast('녹음을 재생하지 못했어요', 2500));
    } catch (e) { toast('녹음을 재생하지 못했어요', 2500); }
  }

  function resetLineUI() {
    hintsUsed = 0;
    answered = false;
    recording = false;
    recBusy = false;
    const saved = tplSavedScore(set.id, idx);
    if (saved) setScoreBadges(saved.pron, saved.into);
    else setScoreBadges(null, null);
    resultBox.textContent = '';
    resultBox.style.display = 'none';
    revealBox.textContent = '';
    revealBox.style.display = 'none';
    recBtn.disabled = false;
    recBtn.style.opacity = '1';
    recBtn.style.transform = '';
    recBtn.textContent = '🎙️';
    recStatus.textContent = isShadow ? '버튼을 눌러 문장을 따라 말해 보세요' : '버튼을 눌러 기억한 문장을 말해 보세요';
    counterEl.textContent = (idx + 1) + '/' + lines.length;
    const line = lines[idx];
    if (isShadow) {
      enBox.style.display = 'block';
      enBox.style.justifyContent = '';
      enBox.style.gap = '';
      enBox.textContent = line.en;
      koBox.textContent = line.ko || '';
    } else {
      enBox.textContent = '';
      koBox.textContent = line.ko || '';
      renderBlanks();
      updateHintBtn();
    }
    updateBookmark();
  }

  function showLine(speakNow) {
    clearTimeout(autoTimer);
    speakToken++;
    try { stopSpeak(); } catch (e) {}
    setPlayUI(false);
    resetLineUI();
    if (isShadow) {
      if (speakNow) playCurrent();
      else autoTimer = setTimeout(() => { playCurrent(); }, 300);
    }
  }

  function retry() {
    speakToken++;
    clearTimeout(autoTimer);
    try { stopSpeak(); } catch (e) {}
    setPlayUI(false);
    resetLineUI();
  }
  function nextLine() {
    if (idx >= lines.length - 1) { showSetSummary(); return; }
    idx++;
    showLine(true);
  }

  function renderGradeResult(r, blob, text) {
    resultBox.textContent = '';
    resultBox.style.display = 'block';
    const pron = tplScoreNum(r && r.pronunciation);
    const into = tplScoreNum(r && r.intonation);
    const flu = tplScoreNum(r && r.fluency);
    const rawMatch = r && r.match;
    const matchN = (rawMatch === null || rawMatch === undefined || rawMatch === '') ? NaN : Number(rawMatch);
    const hasMatch = isFinite(matchN);
    resultBox.appendChild(h('div', { class: 'row between', style: 'flex-wrap:wrap;gap:6px' },
      h('b', null, '채점 결과'),
      isFinite(flu) ? h('span', { class: 'muted small' }, '유창성 ' + tplFmt3(flu) + '/3.0') : null
    ));
    if (hasMatch) {
      const m = Math.max(0, Math.min(100, Math.round(matchN)));
      resultBox.appendChild(h('div', { class: 'center', style: 'font-size:24px;font-weight:800;margin-top:4px' }, '일치율 ' + m + '%'));
      const transcript = r && (r.transcript || r.said) ? String(r.transcript || r.said).trim() : '';
      if (transcript) {
        resultBox.appendChild(h('div', { class: 'muted small', style: 'margin-top:4px;text-align:center' }, 'AI가 들은 문장: ' + transcript));
      }
    }
    const words = tplNormWords(text, r && r.words);
    const bad = words.filter(w => !w.ok);
    if (bad.length) {
      resultBox.appendChild(h('div', { class: 'sec-t' }, '고칠 단어 (' + bad.length + ')'));
      resultBox.appendChild(h('div', { class: 'muted small', style: 'margin-bottom:6px' }, '빨간 단어를 누르면 요령을 보여 주고 그 단어만 읽어 줘요.'));
      resultBox.appendChild(h('div', { class: 'chips' }, bad.map(w => h('button', {
        class: 'pill bad en',
        style: 'border:0;cursor:pointer',
        onclick: () => {
          toast(w.tip_ko || ('\'' + w.w + '\' 발음을 다시 들어 보세요'));
          speak(w.w);
        }
      }, w.w))));
    }
    if (r && r.stress_ko) {
      resultBox.appendChild(h('div', { class: 'box', style: 'margin-top:8px' }, h('b', null, '강세·억양'), ' ', String(r.stress_ko)));
    }
    if (r && r.pause_ko) {
      resultBox.appendChild(h('div', { class: 'box', style: 'margin-top:6px' }, h('b', null, '끊어 읽기'), ' ', String(r.pause_ko)));
    }
    if (r && r.feedback_ko) {
      resultBox.appendChild(h('div', { class: 'box', style: 'margin-top:6px' }, String(r.feedback_ko)));
    }
    resultBox.appendChild(h('div', { class: 'row', style: 'gap:8px;margin-top:12px;flex-wrap:wrap' },
      h('button', { class: 'btn sm ghost', onclick: () => speak(text) }, '🔊 성우 다시 듣기'),
      h('button', { class: 'btn sm ghost', onclick: () => playMyRecording(blob) }, '▶ 내 녹음 듣기')
    ));
    resultBox.appendChild(h('div', { class: 'row', style: 'gap:8px;margin-top:8px;flex-wrap:wrap' },
      h('button', { class: 'btn ghost', style: 'flex:1', onclick: retry }, '↺ 다시 해 보기'),
      h('button', { class: 'btn', style: 'flex:1', onclick: nextLine }, idx >= lines.length - 1 ? '📊 세트 결과 보기' : '다음 문장 ▶')
    ));
  }

  function showSetSummary() {
    clearTimeout(autoTimer);
    speakToken++;
    try { stopSpeak(); } catch (e) {}
    setPlayUI(false);
    const recs = Object.keys(lineBest).map(k => lineBest[k]).filter(Boolean);
    const pArr = recs.map(x => x.pron).filter(v => typeof v === 'number' && isFinite(v));
    const iArr = recs.map(x => x.into).filter(v => typeof v === 'number' && isFinite(v));
    const avgP = pArr.length ? pArr.reduce((a, b) => a + b, 0) / pArr.length : NaN;
    const avgI = iArr.length ? iArr.reduce((a, b) => a + b, 0) / iArr.length : NaN;
    const reds = Array.from(redMap.values());
    const avgPill = (label, v) => h('span', { class: tplPillClass(v), style: 'font-size:14px' }, label + ' ' + (isFinite(v) ? v.toFixed(1) + '/3.0' : '?/3.0'));
    const noteText = () => '발음 주의 단어: ' + reds.map(x => x.w + (x.tip_ko ? ' (' + x.tip_ko + ')' : '')).join(', ');
    const saveBtn = h('button', {
      class: 'btn sm',
      onclick: () => {
        if (!reds.length) { toast('저장할 빨간 단어가 없어요'); return; }
        addMyLine(noteText(), '템플릿 발음 · ' + (set.title_ko || set.id));
      }
    }, '📌 마이노트 저장');
    mount(
      topbar('[' + set.level + '] Part ' + set.part + ' 세트 결과', () => go('#templates')),
      h('div', { class: 'card' },
        h('h3', null, set.title_ko || '세트 결과'),
        h('div', { class: 'row', style: 'gap:8px;flex-wrap:wrap;margin:8px 0' },
          avgPill('평균 발음', avgP),
          avgPill('평균 억양', avgI)
        ),
        h('div', { class: 'muted small' }, '이번에 채점한 문장: ' + recs.length + ' / ' + lines.length)
      ),
      h('div', { class: 'card' },
        h('h3', null, '🔴 빨간 단어 모음'),
        reds.length
          ? h('div', { class: 'chips', style: 'margin-bottom:8px' }, reds.map(x => h('button', {
              class: 'pill bad en',
              style: 'border:0;cursor:pointer',
              onclick: () => { if (x.tip_ko) toast(x.tip_ko); speak(x.w); }
            }, x.w)))
          : h('p', { class: 'muted' }, '빨간 단어가 없어요. 아주 좋아요!'),
        reds.length ? h('div', { class: 'muted small', style: 'margin:6px 0' }, '단어를 누르면 요령을 보여 주고 그 단어만 읽어 줘요.') : null,
        saveBtn
      ),
      h('div', { class: 'row', style: 'gap:8px;margin-top:10px' },
        h('button', { class: 'btn ghost', style: 'flex:1', onclick: () => viewTemplatePractice(id, mode) }, '↺ 세트 다시 하기'),
        h('button', { class: 'btn', style: 'flex:1', onclick: () => go('#templates') }, '템플릿 목록으로')
      )
    );
    tplStopFn = () => { try { stopSpeak(); } catch (e) {} };
  }

  function recFail(e) {
    const msg = (e && e.message === 'NO_KEY') ? 'AI 키가 필요해요. 설정에서 키를 넣어 주세요' : ((e && e.message) || String(e));
    toast('실패: ' + msg, 4000);
    recStatus.textContent = '채점 실패: ' + msg + ' — 녹음 버튼을 다시 눌러 주세요';
    recBusy = false;
    recBtn.disabled = false;
    recBtn.textContent = '🎙️';
    recBtn.style.opacity = '1';
  }

  function applyGradeResult(r, blob, atIdx, line) {
    const pron = tplScoreNum(r && r.pronunciation);
    const into = tplScoreNum(r && r.intonation);
    setScoreBadges(isFinite(pron) ? pron : null, isFinite(into) ? into : null);
    if (isFinite(pron) || isFinite(into)) {
      tplSaveBest(set.id, atIdx, isFinite(pron) ? pron : null, isFinite(into) ? into : null);
      const old = lineBest[atIdx] || {};
      lineBest[atIdx] = {
        pron: isFinite(pron) ? (typeof old.pron === 'number' ? Math.max(old.pron, pron) : pron) : old.pron,
        into: isFinite(into) ? (typeof old.into === 'number' ? Math.max(old.into, into) : into) : old.into
      };
    }
    collectRedWords(r, line, atIdx);
    renderGradedSentence(line.en, r);
    renderGradeResult(r || {}, blob, line.en);
  }

  async function gradeShadow(blob) {
    if (typeof S === 'undefined' || !S.apiKey) { toast('AI 키가 필요해요. 설정에서 키를 넣어 주세요', 3500); recStatus.textContent = 'AI 키를 넣으면 채점할 수 있어요'; recBusy = false; recBtn.disabled = false; recBtn.textContent = '🎙️'; return; }
    const atIdx = idx;
    const line = lines[atIdx];
    recStatus.textContent = 'AI가 듣는 중…';
    try {
      const r = await tplTestCheck(line.en, blob, m => { if (atIdx === idx) recStatus.textContent = m; });
      if (atIdx !== idx) return;
      answered = true;
      recBusy = false;
      recBtn.disabled = true;
      recBtn.textContent = '✓';
      recBtn.style.opacity = '.55';
      recStatus.textContent = '채점을 마쳤어요';
      applyGradeResult(r, blob, atIdx, line);
      if (atIdx === lines.length - 1) tplMark(set.id, 'shadow');
    } catch (e) {
      if (atIdx !== idx) return;
      recFail(e);
    }
  }

  async function gradeTest(blob) {
    if (typeof S === 'undefined' || !S.apiKey) { toast('AI 키가 필요해요. 설정에서 키를 넣어 주세요', 3500); recStatus.textContent = 'AI 키를 넣으면 채점할 수 있어요'; recBusy = false; recBtn.disabled = false; recBtn.textContent = '🎙️'; return; }
    const atIdx = idx;
    const line = lines[atIdx];
    recStatus.textContent = 'AI가 듣는 중…';
    try {
      const r = await tplTestCheck(line.en, blob, m => { if (atIdx === idx) recStatus.textContent = m; });
      if (atIdx !== idx) return;
      revealBox.style.display = 'none';
      answered = true;
      recBusy = false;
      recBtn.disabled = true;
      recBtn.textContent = '✓';
      recBtn.style.opacity = '.55';
      recStatus.textContent = '채점을 마쳤어요';
      applyGradeResult(r, blob, atIdx, line);
      if (atIdx === lines.length - 1) tplMark(set.id, 'test');
    } catch (e) {
      if (atIdx !== idx) return;
      recFail(e);
    }
  }

  recBtn.addEventListener('click', async () => {
    if (recBusy) return;
    if (!recording) {
      try { snd.unlock(); } catch (e) {}
      recBusy = true;
      try {
        await rec.start();
        recording = true;
        recBtn.textContent = '⏹';
        recBtn.style.transform = 'scale(1.06)';
        recStatus.textContent = '녹음 중… 다 말하면 다시 눌러 주세요';
      } catch (e) {
        recBusy = false;
        recStatus.textContent = '마이크를 쓸 수 없어요: ' + ((e && e.message) || (e && e.name) || '');
        toast('마이크를 쓸 수 없어요', 3000);
        return;
      }
      recBusy = false;
      return;
    }
    recording = false;
    recBusy = true;
    recBtn.textContent = '…';
    recBtn.style.transform = '';
    recStatus.textContent = '녹음 확인 중…';
    let blob = null;
    try { blob = await rec.stop(); } catch (e) { blob = null; }
    try { rec.release(); } catch (e) {}
    if (!blob || !blob.size) {
      recBusy = false;
      recBtn.textContent = '🎙️';
      recStatus.textContent = '녹음이 안 됐어요. 유튜브 작은 화면·음악·통화처럼 소리를 쓰는 걸 끄고 다시 눌러 주세요';
      return;
    }
    if (isShadow) await gradeShadow(blob);
    else await gradeTest(blob);
  });

  tplStopFn = () => {
    speakToken++;
    speakingNow = false;
    clearTimeout(autoTimer);
    try { if (lastRecUrl) URL.revokeObjectURL(lastRecUrl); } catch (e) {}
    if (recording) {
      recording = false;
      try { rec.stop().then(() => rec.release()).catch(() => {}); } catch (e) {}
    }
  };

  showLine(false);
  mount(
    topbar(title, () => go('#templates')),
    infoCard,
    card,
    h('div', { style: 'margin:14px 0 4px' }, recBtn, recStatus),
    resultBox,
    h('div', { class: 'row', style: 'justify-content:space-between;margin-top:10px;gap:8px' },
      h('button', { class: 'btn sm ghost', style: 'flex:1', onclick: () => { if (recording || recBusy) return; if (idx > 0) { idx--; recBusy = false; showLine(true); } } }, '◀ 이전 문장'),
      h('button', { class: 'btn sm ghost', style: 'flex:1', onclick: () => { if (recording) return; recBusy = false; nextLine(); } }, '건너뛰기 ▶')),
    isShadow
      ? h('p', { class: 'muted small center', style: 'margin-top:8px' }, '가운데 문장을 듣고 녹음 버튼을 눌러 따라 말해 보세요.')
      : h('p', { class: 'muted small center', style: 'margin-top:8px' }, '영어를 보지 않고 기억해서 말해 보세요. 힌트는 3번까지 볼 수 있어요.')
  );
}

/* ---------- 모아보기 ---------- */
function viewTemplateAll(code) {
  tplStopAll();
  const m = /^(IM|IH|AL)-([1-5])$/.exec(String(code || ''));
  if (!m) {
    mount(topbar('템플릿 모아보기', () => go('#templates')),
      h('div', { class: 'card' }, h('p', null, '잘못된 주소예요.')));
    return;
  }
  const level = m[1];
  const part = Number(m[2]);
  const base = ((typeof TEMPLATE_SETS !== 'undefined' && Array.isArray(TEMPLATE_SETS)) ? TEMPLATE_SETS : [])
    .filter(s => s.level === level && s.part === part)
    .map(s => ({ s, label: tplLabelFor(s) }));
  const custom = tplCustomSets()
    .map((s, i) => ({ s, label: 'AI SET ' + (i + 1), i }))
    .filter(x => x.s && x.s.level === level && x.s.part === part);
  const listSets = base.concat(custom);

  const cards = listSets.map(({ s, label }) => {
    const vocab = Array.isArray(s.vocab) ? s.vocab : [];
    const lines = Array.isArray(s.lines) ? s.lines : [];
    return h('div', { class: 'card' },
      h('div', { class: 'row', style: 'gap:8px;align-items:flex-start;margin-bottom:4px' },
        h('span', { class: 'pill navy', style: 'flex:none' }, label),
        h('div', { style: 'font-weight:700;flex:1' }, s.title_ko || '')
      ),
      vocab.length ? h('div', { class: 'sec-t' }, '📚 단어') : null,
      vocab.map(v => h('div', { class: 'row', style: 'padding:4px 0;gap:8px;align-items:flex-start' },
        h('button', { class: 'btn sm ghost', style: 'flex:none;padding:2px 8px', onclick: () => speak(v.en) }, '🔊'),
        h('div', { style: 'flex:1' },
          h('b', { class: 'en' }, v.en),
          v.ko ? h('span', { class: 'muted small' }, ' ' + v.ko) : null
        )
      )),
      lines.length ? h('div', { class: 'sec-t', style: 'margin-top:10px' }, '🗣 문장') : null,
      lines.map((l, i) => h('div', {
        style: 'padding:7px 0;gap:8px;display:flex;align-items:flex-start;' + (i ? 'border-top:1px solid var(--line)' : '')
      },
        h('button', { class: 'btn sm ghost', style: 'flex:none;padding:2px 8px', onclick: () => speak(l.en) }, '🔊'),
        h('div', { style: 'flex:1' },
          h('div', { class: 'en', style: 'font-weight:' + (l.role === 'Q' ? '800' : '600') }, l.en),
          l.ko ? h('div', { class: 'muted small' }, l.ko) : null
        )
      ))
    );
  });

  mount(
    topbar('[' + level + '] Part ' + part + ' 템플릿 모아보기', () => go('#templates')),
    cards.length ? cards : h('div', { class: 'card' }, h('p', { class: 'muted' }, '이 등급·파트에는 아직 세트가 없어요.'))
  );
}

/* ---------- 라우트 등록 ---------- */
registerRoute('templates', (b, c) => {
  tplStopAll();
  if (b === 'listen') return viewTemplateListen(c);
  if (b === 'shadow') return viewTemplatePractice(c, 'shadow');
  if (b === 'test') return viewTemplatePractice(c, 'test');
  if (b === 'all') return viewTemplateAll(c);
  return viewTemplateList();
});

// 템플릿 화면을 벗어나면 재생·녹음을 멈춘다.
window.addEventListener('hashchange', () => {
  if (!String(location.hash || '').startsWith('#templates')) tplStopAll();
});
