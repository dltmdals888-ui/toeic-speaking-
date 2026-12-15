// 실전문제 탭·커리큘럼·마이노트 확장 (일감 03)
// app.js의 전역(h, mount, topbar, toast, go, store, speak, sleep, history, ...)만 사용한다.
(function () {
  'use strict';
  const appEl = () => document.getElementById('app');
  const FASTF = (typeof FAST === 'number' && FAST > 0) ? FAST : 1;
  const PART_LABELS = {
    1: 'Part 1. 지문읽기',
    2: 'Part 2. 사진묘사',
    3: 'Part 3. 질문에 답하기',
    4: 'Part 4. 정보 보고 답하기',
    5: 'Part 5. 의견 말하기'
  };
  const PHASE_NAMES = { 1: '기초 다지기', 2: '실력 향상', 3: '실전 집중' };
  const MODE_KO = { listen: '리스닝', shadow: '쉐도잉', test: '테스트' };

  function pad2(n) { return String(n).padStart(2, '0'); }
  function ymd(d) {
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }
  function parseYmd(s) {
    const a = String(s || '').split('-').map(Number);
    return new Date(a[0] || 1970, (a[1] || 1) - 1, a[2] || 1);
  }
  function mdOf(s) {
    const a = String(s || '').split('-').map(Number);
    return a.length >= 3 ? (a[1] + '/' + a[2]) : String(s || '');
  }
  function sameDay(ts, dateStr) {
    return ymd(new Date(ts)) === dateStr;
  }
  function sameKeys(a, b) {
    if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
    const sa = a.slice().sort().join(',');
    const sb = b.slice().sort().join(',');
    return sa === sb;
  }
  function avg(arr) { return arr.length ? arr.reduce((x, y) => x + y, 0) / arr.length : 0; }

  /* =========================================================
     1. 실전문제 탭
     ========================================================= */
  function practiceSetTitle(part, set, idx) {
    const it0 = set.items[0] || {};
    if (part === 1) {
      const ws = String(it0.text || '').trim().split(/\s+/).filter(Boolean);
      return ws.slice(0, 6).join(' ') + '…';
    }
    if (part === 2) return '사진 묘사 ' + (idx + 1);
    if (part === 3) {
      const m = /about\s+([^.?]+)/i.exec(it0.scenario || '');
      if (m && m[1].trim()) {
        const s = m[1].trim();
        return s.charAt(0).toUpperCase() + s.slice(1);
      }
      return set.label || ('설문 ' + (idx + 1));
    }
    if (part === 4) return (it0.info && it0.info.title) || set.label || ('표 ' + (idx + 1));
    const ws = String(it0.question || '').trim().split(/\s+/).filter(Boolean);
    return ws.slice(0, 8).join(' ') + '…';
  }

  function findPracticeRecord(set) {
    const keys = set.items.map(it => it.key);
    const hs = history();
    for (const r of hs) {
      if (r && r.mode === 'practice' && sameKeys(r.keys, keys)) return r;
    }
    return null;
  }

  function practiceAvgBadge(part, set, rec) {
    const scores = [];
    set.items.forEach(it => {
      const res = rec.results && rec.results[it.key];
      if (res && typeof res.score === 'number') scores.push(res.score);
    });
    if (!scores.length) return null;
    const mx = part === 5 ? 5 : 3;
    return avg(scores).toFixed(1) + '/' + mx.toFixed(1);
  }

  function viewPracticeRoute(b) {
    let part = Number(b);
    if (!(part >= 1 && part <= 5)) part = Number(store.get('pr_part', 1));
    if (!(part >= 1 && part <= 5)) part = 1;
    store.set('pr_part', part);

    const sets = practiceSets(part);
    const chips = h('div', { style: 'display:flex;gap:8px;overflow-x:auto;padding:2px 0 8px;-webkit-overflow-scrolling:touch' },
      [1, 2, 3, 4, 5].map(p => h('button', {
        class: 'btn sm ' + (p === part ? '' : 'ghost'),
        style: 'flex:none;white-space:nowrap',
        onclick: () => { store.set('pr_part', p); go('#practice/' + p); }
      }, PART_LABELS[p])));

    const cards = sets.map((set, i) => {
      const num = pad2(i + 1);
      const rec = findPracticeRecord(set);
      const badge = rec ? practiceAvgBadge(part, set, rec) : null;
      const title = practiceSetTitle(part, set, i);
      const actions = rec
        ? h('div', { class: 'row', style: 'margin-top:8px;flex-wrap:wrap;gap:8px' },
            h('button', { class: 'btn sm ghost', onclick: () => startRun('practice', 'Part ' + part + ' SET ' + num, set.items) }, '🔁 다시풀기'),
            h('button', { class: 'btn sm', onclick: () => go('#result/' + rec.id) }, '🔍 성적확인'))
        : h('div', { class: 'row', style: 'margin-top:8px' },
            h('button', { class: 'btn sm', onclick: () => startRun('practice', 'Part ' + part + ' SET ' + num, set.items) }, '▶ 시작하기'));
      return h('div', { class: 'card' },
        h('div', { class: 'row between', style: 'align-items:flex-start' },
          h('div', { style: 'flex:1' },
            h('div', { class: 'row', style: 'flex-wrap:wrap;gap:6px' },
              h('span', { class: 'pill navy' }, 'SET ' + num),
              badge ? h('span', { class: 'pill ok' }, '평균 ' + badge) : null),
            h('div', { style: 'font-weight:700;margin-top:6px' }, title)),
          rec ? h('span', { class: 'muted small' }, '최근 ' + fmtDate(rec.at)) : null),
        actions);
    });

    mount(
      topbar('실전문제'),
      h('div', { class: 'card', style: 'padding:12px 0 6px;background:transparent;box-shadow:none;margin:0' }, chips),
      h('div', { class: 'card' }, h('p', { class: 'muted small' }, PART_INFO[part].name + ' · ' + PART_INFO[part].tip)),
      cards.length ? cards : h('div', { class: 'card' }, h('p', { class: 'muted' }, '이 파트 문제가 아직 없어요.'))
    );
  }
  registerRoute('practice', (b) => viewPracticeRoute(b));

  /* =========================================================
     2. 나만의 커리큘럼 — 계획 만들기
     ========================================================= */
  function templateSetsAll() {
    try {
      if (typeof allTemplateSets === 'function') {
        const a = allTemplateSets();
        if (Array.isArray(a) && a.length) return a;
      }
    } catch (e) {}
    return [];
  }
  function tplProgressMap() {
    try {
      if (typeof templateProgress === 'function') {
        const p = templateProgress();
        if (p && typeof p === 'object') return p;
      }
    } catch (e) {}
    return {};
  }
  function tplLevelForTarget(target) {
    const lv = levelOf(Number(target) || 0);
    if (lv === 'AL' || lv === 'AM' || lv === 'AH') return 'AL';
    if (lv === 'IH') return 'IH';
    return 'IM';
  }
  function weakPartOrder() {
    const agg = {};
    history().forEach(r => Object.entries(r.results || {}).forEach(([k, res]) => {
      const it = itemByKey(k);
      if (!it || !res || typeof res.score !== 'number') return;
      (agg[it.part] = agg[it.part] || []).push(res.score / maxOf(it));
    }));
    const recorded = Object.keys(agg).map(Number)
      .filter(p => agg[p] && agg[p].length)
      .map(p => [p, avg(agg[p])])
      .sort((a, b) => a[1] - b[1])
      .map(x => x[0]);
    const rest = [3, 4, 5, 1, 2].filter(p => !recorded.includes(p));
    return recorded.concat(rest);
  }
  function mockOrder() {
    const used = new Set();
    history().forEach(r => {
      if (!r || r.mode !== 'mock' || !Array.isArray(r.keys) || !r.keys.length) return;
      TESTS.forEach(t => {
        if (r.keys.every(k => t.items.some(it => it.key === k))) used.add(t.id);
      });
    });
    const a = TESTS.map((t, i) => i).filter(i => !used.has(TESTS[i].id));
    const b = TESTS.map((t, i) => i).filter(i => used.has(TESTS[i].id));
    return a.concat(b);
  }

  function phaseCounts(N) {
    if (N <= 1) return [1, 0, 0];
    if (N === 2) return [1, 1, 0];
    let n1 = Math.max(1, Math.round(N * 0.3));
    let n2 = Math.max(1, Math.round(N * 0.4));
    if (n1 + n2 >= N) {
      n2 = Math.max(0, N - n1 - 1);
      if (n1 + n2 >= N) { n1 = Math.max(1, N - 1); n2 = 0; }
    }
    const n3 = N - n1 - n2;
    return [n1, n2, n3];
  }

  function buildCurriculum(opts) {
    const target = opts.target;
    const N = Math.max(1, opts.days);
    const minutes = opts.minutes;
    const startDate = opts.startDate || new Date();
    const s0 = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate());
    const endDate = new Date(s0.getFullYear(), s0.getMonth(), s0.getDate() + N - 1);
    const [n1, n2] = phaseCounts(N);

    const allTpl = templateSetsAll();
    const lv = tplLevelForTarget(target);
    let tplPool = allTpl.filter(s => s && s.level === lv);
    if (!tplPool.length) tplPool = allTpl.slice();

    const weak = weakPartOrder();
    const mockList = mockOrder();
    const counters = { practice: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }, tpl: 0, mock: 0, weak: 0, p1p2: 0, pWeak: 0, p3: 0 };

    function nextPractice(part) {
      const sets = practiceSets(part);
      if (!sets.length) return null;
      const idx = counters.practice[part] % sets.length;
      counters.practice[part]++;
      return {
        type: 'practice',
        ref: { part: part, idx: idx },
        mode: null,
        label: 'Part ' + part + ' SET ' + pad2(idx + 1),
        minutes: 4
      };
    }
    function nextTemplate(mode) {
      if (!tplPool.length) return null;
      const set = tplPool[counters.tpl % tplPool.length];
      counters.tpl++;
      const no = (typeof set.no === 'number' ? set.no : counters.tpl);
      return {
        type: 'template',
        ref: set.id,
        mode: mode,
        label: '[' + set.level + '] Part ' + set.part + ' SET ' + pad2(no) + ' · ' + (MODE_KO[mode] || mode),
        minutes: 6
      };
    }
    function nextMock() {
      if (!TESTS.length) return null;
      const i = mockList[counters.mock % mockList.length];
      counters.mock++;
      return { type: 'mock', ref: i, mode: null, label: TESTS[i].title, minutes: 20 };
    }
    function nextMini() {
      return { type: 'mini', ref: null, mode: null, label: '미니테스트 (5문항)', minutes: 6 };
    }

    function streamNext(phase) {
      if (phase === 1) {
        const k = counters.p1p2++;
        const useTpl = tplPool.length > 0;
        if (k % 4 === 0) return useTpl ? (nextTemplate('listen') || nextPractice(1)) : nextPractice(1);
        if (k % 4 === 1) return useTpl ? (nextTemplate('shadow') || nextPractice(2)) : nextPractice(2);
        if (k % 4 === 2) return nextPractice(1);
        return nextPractice(2);
      }
      if (phase === 2) {
        const k = counters.weak++;
        if (k % 4 === 0) return nextPractice(weak[counters.pWeak++ % weak.length]);
        if (k % 4 === 1) {
          const tp = tplPool.length ? nextTemplate('test') : null;
          return tp || nextPractice(weak[counters.pWeak++ % weak.length]);
        }
        if (k % 4 === 2) return nextMini();
        return nextPractice(weak[counters.pWeak++ % weak.length]);
      }
      const j = counters.p3++;
      if (j % 2 === 0) return nextMock();
      return nextPractice(weak[0]);
    }

    const days = [];
    for (let i = 0; i < N; i++) {
      const date = new Date(s0.getFullYear(), s0.getMonth(), s0.getDate() + i);
      const phase = i < n1 ? 1 : i < n1 + n2 ? 2 : 3;
      const items = [];
      let total = 0;
      let guard = 0;
      while (total < minutes && guard < 30) {
        guard++;
        const it = streamNext(phase);
        if (!it) break;
        if (total > 0 && total + it.minutes > minutes) break;
        items.push(it);
        total += it.minutes;
      }
      days.push({ date: ymd(date), phase: phase, items: items });
    }

    return {
      target: target,
      start: ymd(s0),
      end: ymd(endDate),
      minutes: minutes,
      days: days
    };
  }

  function defaultTargetScore() {
    const found = LEVELS.find(l => l[1] === S.target);
    let t = found ? found[0] : 140;
    if (t < 110) t = 110;
    if (t > 200) t = 200;
    return Math.round(t / 10) * 10;
  }

  function viewPlanWizard() {
    const existing = store.get('curriculum', null);
    let targetInit = existing && existing.target ? existing.target : defaultTargetScore();
    if (targetInit < 110) targetInit = 110;
    if (targetInit > 200) targetInit = 200;
    let minutesSel = existing && existing.minutes ? existing.minutes : 30;
    if (![15, 30, 45, 60].includes(minutesSel)) minutesSel = 30;
    let weeksSel = existing && existing.days && existing.days.length
      ? Math.max(1, Math.min(4, Math.round(existing.days.length / 7))) : 2;
    let mode = 'weeks';

    const lvPill = h('span', { class: 'pill navy' }, levelOf(Number(targetInit)));
    const targetSel = h('select', {
      onchange: () => { lvPill.textContent = levelOf(Number(targetSel.value)); }
    }, [110, 120, 130, 140, 150, 160, 170, 180, 190, 200].map(v =>
      h('option', { value: v, selected: Number(targetInit) === v }, v + '점')));
    const targetRow = h('div', { class: 'row' }, h('div', { style: 'flex:1' }, targetSel), lvPill);

    const dateInput = h('input', {
      type: 'date',
      onchange: () => {
        if (dateInput.value) { mode = 'date'; refreshWeekBtns(); }
      }
    });
    const weekBtns = [];
    function refreshWeekBtns() {
      weekBtns.forEach(([w, btn]) => {
        btn.className = 'btn sm ' + (mode === 'weeks' && weeksSel === w ? '' : 'ghost');
      });
    }
    [1, 2, 3, 4].forEach(w => {
      const btn = h('button', {
        class: 'btn sm ' + (mode === 'weeks' && weeksSel === w ? '' : 'ghost'),
        onclick: () => {
          mode = 'weeks'; weeksSel = w; dateInput.value = ''; refreshWeekBtns();
        }
      }, w + '주');
      weekBtns.push([w, btn]);
    });

    const minBtns = [];
    function refreshMinBtns() {
      minBtns.forEach(([m, btn]) => {
        btn.className = 'btn sm ' + (minutesSel === m ? '' : 'ghost');
      });
    }
    [15, 30, 45, 60].forEach(m => {
      const btn = h('button', {
        class: 'btn sm ' + (minutesSel === m ? '' : 'ghost'),
        onclick: () => { minutesSel = m; refreshMinBtns(); }
      }, m + '분');
      minBtns.push([m, btn]);
    });

    async function createPlan() {
      const today = new Date();
      const today0 = new Date(today.getFullYear(), today.getMonth(), today.getDate());
      let N;
      if (mode === 'date') {
        if (!dateInput.value) { toast('시험 날짜를 골라 주세요'); return; }
        const ex = parseYmd(dateInput.value);
        const diff = Math.round((ex - today0) / 864e5);
        if (diff < 0) { toast('시험 날짜는 오늘 이후로 골라 주세요'); return; }
        N = Math.min(diff + 1, 60);
      } else {
        N = weeksSel * 7;
      }
      const target = Number(targetSel.value) || 140;
      const minutes = minutesSel;
      const cur = buildCurriculum({ target: target, days: N, minutes: minutes, startDate: today0 });
      mount(
        topbar('나만의 커리큘럼', () => go('#plan')),
        h('div', { class: 'card center', style: 'padding:34px 18px' },
          h('div', { class: 'spin' }),
          h('h3', null, '나만의 커리큘럼을 만들고 있어요'),
          h('p', { class: 'muted' }, '커리큘럼 기간은 마이노트에서 언제든지 바꿀 수 있어요'))
      );
      await sleep(Math.round(1500 * FASTF));
      store.set('curriculum', cur);
      store.set('plan_manual', {});
      go('#plan');
    }

    mount(
      topbar('나만의 커리큘럼'),
      h('div', { class: 'card' },
        h('h3', null, '① 목표 점수'),
        h('p', { class: 'muted small' }, '받고 싶은 토익스피킹 점수를 골라 주세요.'),
        targetRow),
      h('div', { class: 'card' },
        h('h3', null, '② 학습 기간'),
        h('p', { class: 'muted small' }, '시험 날짜를 넣거나, 짧게 몇 주로 정해도 돼요.'),
        h('label', null, '시험 날짜'),
        dateInput,
        h('div', { class: 'row', style: 'flex-wrap:wrap;margin-top:10px;gap:8px' }, weekBtns.map(x => x[1]))),
      h('div', { class: 'card' },
        h('h3', null, '③ 하루 공부 시간'),
        h('p', { class: 'muted small' }, '하루에 쓸 수 있는 시간을 골라 주세요.'),
        h('div', { class: 'row', style: 'flex-wrap:wrap;gap:8px' }, minBtns.map(x => x[1]))),
      h('button', { class: 'btn', onclick: createPlan }, '나만의 커리큘럼 만들기')
    );
  }

  /* =========================================================
     2-B. 나만의 커리큘럼 — 완료 판정 · 메인 화면
     ========================================================= */
  function manualMap() {
    const m = store.get('plan_manual', {});
    return m && typeof m === 'object' ? m : {};
  }
  function manualKey(day, idx) { return day.date + '|' + idx; }

  function autoDone(day, idx) {
    const it = day.items[idx];
    if (!it) return false;
    const hs = history();
    if (it.type === 'mock') {
      const t = TESTS[it.ref];
      if (!t) return false;
      return hs.some(r => r && r.mode === 'mock' && sameDay(r.at, day.date) &&
        Array.isArray(r.keys) && t.items.every(x => r.keys.includes(x.key)));
    }
    if (it.type === 'mini') {
      return hs.some(r => r && r.mode === 'mini' && sameDay(r.at, day.date));
    }
    if (it.type === 'practice') {
      const ref = it.ref || {};
      const sets = practiceSets(ref.part);
      const set = sets[ref.idx];
      if (!set) return false;
      const keys = set.items.map(x => x.key);
      return hs.some(r => r && r.mode === 'practice' && sameDay(r.at, day.date) && sameKeys(r.keys, keys));
    }
    if (it.type === 'template') {
      const prog = tplProgressMap();
      const p = prog[it.ref];
      return !!(p && p[it.mode]);
    }
    return false;
  }
  function isDone(day, idx, manual) {
    const m = manual || manualMap();
    const k = manualKey(day, idx);
    if (Object.prototype.hasOwnProperty.call(m, k)) return !!m[k];
    return autoDone(day, idx);
  }
  function countDone(cur) {
    const manual = manualMap();
    let done = 0, total = 0;
    (cur.days || []).forEach(day => {
      (day.items || []).forEach((_, idx) => {
        total++;
        if (isDone(day, idx, manual)) done++;
      });
    });
    return { done: done, total: total };
  }

  function tplSetById(id) {
    const all = templateSetsAll();
    return all.find(s => s && s.id === id) || null;
  }
  function itemBadges(item) {
    if (item.type === 'practice') {
      const p = item.ref.part;
      return ['Part ' + p, 'SET ' + pad2(item.ref.idx + 1)];
    }
    if (item.type === 'template') {
      const set = tplSetById(item.ref);
      if (set) return ['Part ' + set.part, 'SET ' + pad2(typeof set.no === 'number' ? set.no : 1)];
      return ['템플릿'];
    }
    if (item.type === 'mock') return ['모의고사'];
    if (item.type === 'mini') return ['미니테스트'];
    return [];
  }

  function startPlanItem(item) {
    if (!item) return;
    if (item.type === 'mock') {
      const t = TESTS[item.ref];
      if (!t) return toast('모의고사를 찾지 못했어요');
      startRun('mock', t.title, t.items);
    } else if (item.type === 'mini') {
      if (typeof startMini === 'function') startMini();
      else {
        const m = miniTest(typeof nextMiniSeed === 'function' ? nextMiniSeed() : history().length);
        startRun('mini', m.title, m.items);
      }
    } else if (item.type === 'practice') {
      const p = item.ref.part, idx = item.ref.idx;
      const sets = practiceSets(p);
      const set = sets[idx];
      if (!set) return toast('문제를 찾지 못했어요');
      startRun('practice', 'Part ' + p + ' SET ' + pad2(idx + 1), set.items);
    } else if (item.type === 'template') {
      if (typeof startTemplate === 'function') startTemplate(item.ref, item.mode);
      else go('#templates');
    }
  }

  function viewCurriculum() {
    const cur = store.get('curriculum', null);
    if (!cur || !Array.isArray(cur.days) || !cur.days.length) return viewPlanWizard();
    const days = cur.days;
    const weeks = Math.max(1, Math.ceil(days.length / 7));

    const phaseRange = {};
    days.forEach((d, i) => {
      if (!phaseRange[d.phase]) phaseRange[d.phase] = { a: i + 1, b: i + 1 };
      else phaseRange[d.phase].b = i + 1;
    });

    const today = ymd(new Date());
    const todayIdx = days.findIndex(d => d.date === today);
    let currentPhase;
    if (todayIdx >= 0) currentPhase = days[todayIdx].phase;
    else if (today < cur.start) currentPhase = 1;
    else currentPhase = 3;

    const phaseLine = h('div', { class: 'row', style: 'align-items:flex-start;justify-content:space-between;gap:4px;margin-top:12px' },
      [1, 2, 3].map(p => {
        const rng = phaseRange[p];
        const on = p === currentPhase;
        return h('div', { style: 'flex:1;text-align:center' },
          h('div', {
            style: 'width:34px;height:34px;line-height:34px;border-radius:50%;margin:0 auto;font-weight:800;' +
              (on ? 'background:var(--navy);color:#fff' : 'background:#e7ebf5;color:var(--sub)')
          }, String(p)),
          h('div', { style: 'margin-top:6px;font-size:13px;font-weight:' + (on ? '800' : '600') + ';color:' + (on ? 'var(--ink)' : 'var(--sub)') }, PHASE_NAMES[p]),
          h('div', { class: 'muted small' }, rng ? ('Day ' + rng.a + '–' + rng.b + (rng.a === rng.b ? '' : '')) : '—'));
      }));

    const counts = { mock: 0, practice: 0, template: 0, mini: 0 };
    days.forEach(d => (d.items || []).forEach(it => { if (counts[it.type] !== undefined) counts[it.type]++; }));

    let expanded = false;
    const summaryWrap = h('div');
    function renderSummary() {
      summaryWrap.innerHTML = '';
      const rows = [
        ['목표 점수', cur.target + '점 · ' + levelOf(cur.target)],
        ['학습 기간', mdOf(cur.start) + ' ~ ' + mdOf(cur.end) + ' (' + days.length + '일)'],
        ['모의고사', counts.mock + '회'],
        ['실전문제', (counts.practice) + '세트'],
        ['템플릿', counts.template + '세트']
      ];
      const table = h('div', { style: 'margin-top:10px' },
        rows.map(([k, v]) => h('div', { class: 'row between', style: 'padding:6px 0;border-bottom:1px solid var(--line)' },
          h('span', { class: 'muted' }, k), h('b', null, v))));
      summaryWrap.appendChild(table);
      if (expanded) {
        const manual = manualMap();
        const list = days.map((day, i) => {
          const done = day.items.map((_, idx) => isDone(day, idx, manual));
          const dc = done.filter(Boolean).length;
          const all = dc === day.items.length && day.items.length > 0;
          return h('div', { style: 'padding:10px 0;border-bottom:1px solid var(--line)' },
            h('div', { class: 'row between' },
              h('b', null, 'Day ' + (i + 1) + ' · ' + mdOf(day.date)),
              h('span', { class: 'pill ' + (all ? 'ok' : 'navy') }, PHASE_NAMES[day.phase] + ' · ' + (all ? '완료 ✓' : dc + '/' + day.items.length))),
            h('div', { class: 'muted small', style: 'margin-top:4px' },
              day.items.map((it, idx) => (done[idx] ? '✓ ' : '· ') + it.label).join('  /  ') || '항목 없음'));
        });
        summaryWrap.appendChild(h('div', { style: 'margin-top:6px' }, list));
      }
    }
    const toggleBtn = h('button', { class: 'btn sm ghost', onclick: () => {
      expanded = !expanded;
      toggleBtn.textContent = expanded ? '접기' : '전체 보기';
      renderSummary();
    } }, '전체 보기');
    renderSummary();

    // 오늘의 학습
    const todayWrap = h('div');
    if (todayIdx >= 0) {
      const day = days[todayIdx];
      const mins = day.items.reduce((s, it) => s + (it.minutes || 0), 0);
      const itemRows = day.items.map((it, idx) => {
        const done = isDone(day, idx);
        const badges = itemBadges(it);
        const checkBtn = h('button', {
          class: 'btn sm ' + (done ? 'teal' : 'ghost'),
          onclick: () => {
            const m = manualMap();
            m[manualKey(day, idx)] = !done;
            store.set('plan_manual', m);
            viewCurriculum();
          }
        }, done ? '✓ 완료' : '완료 ✓');
        return h('div', { class: 'item', style: done ? 'opacity:.72' : '' },
          h('div', { style: 'flex:1' },
            h('div', { class: 'row', style: 'flex-wrap:wrap;gap:6px' },
              badges.map(b => h('span', { class: 'pill navy' }, b)),
              h('span', { class: 'muted small' }, '약 ' + (it.minutes || 0) + '분')),
            h('div', { style: 'font-weight:700;margin-top:4px' }, it.label)),
          h('button', { class: 'btn sm', onclick: () => startPlanItem(it) }, '시작'),
          checkBtn);
      });
      const allDone = day.items.every((_, idx) => isDone(day, idx));
      todayWrap.appendChild(h('div', { class: 'card' },
        h('h3', null, '오늘의 학습 · 약 ' + mins + '분'),
        h('div', { class: 'list' }, itemRows.length ? itemRows : [h('p', { class: 'muted' }, '오늘 할 항목이 없어요.')])));
      if (allDone && day.items.length) {
        todayWrap.appendChild(h('div', { class: 'card center' }, h('div', { style: 'font-weight:800;font-size:17px' }, '오늘 학습 완료! 🎉')));
      } else if (day.items.length) {
        let first = -1;
        for (let i = 0; i < day.items.length; i++) { if (!isDone(day, i)) { first = i; break; } }
        if (first < 0) first = 0;
        todayWrap.appendChild(h('button', {
          class: 'btn',
          onclick: () => startPlanItem(day.items[first])
        }, 'Day ' + (todayIdx + 1) + ' 학습 시작하기'));
      }
    } else {
      todayWrap.appendChild(h('div', { class: 'card' },
        h('h3', null, '오늘의 학습'),
        h('p', { class: 'muted' }, '오늘은 계획 기간 밖이에요. 학습 기간을 새로 정해 볼까요?')));
    }

    mount(
      topbar('학습 플랜'),
      h('div', { class: 'hero' },
        h('div', { class: 'muted small' }, '나만의 커리큘럼'),
        h('h2', { style: 'margin-top:4px' }, '내 학습 계획에 맞춘 ' + weeks + '주 커리큘럼'),
        phaseLine),
      h('div', { class: 'card' },
        h('div', { class: 'row between' }, h('h3', null, '계획 요약'), toggleBtn),
        summaryWrap),
      todayWrap,
      h('div', { class: 'card' },
        h('button', { class: 'btn ghost', onclick: () => go('#plan/new') }, '계획 다시 만들기'))
    );
  }

  registerRoute('plan', (b) => {
    if (b === 'new') return viewPlanWizard();
    const cur = store.get('curriculum', null);
    if (!cur) return viewPlanWizard();
    return viewCurriculum();
  });

  /* =========================================================
     3. 마이노트 확장
     ========================================================= */
  function svgEl(tag, attrs, text) {
    const NS = 'http://www.w3.org/2000/svg';
    const el = document.createElementNS(NS, tag);
    if (attrs) for (const [k, v] of Object.entries(attrs)) {
      if (v != null && v !== false) el.setAttribute(k, String(v));
    }
    if (text != null) el.textContent = String(text);
    return el;
  }

  function buildTrendCard() {
    const data = history()
      .filter(r => r && (r.mode === 'mock' || r.mode === 'mini') && typeof r.total === 'number' && r.total > 0)
      .slice()
      .sort((a, b) => a.at - b.at);

    const best = data.reduce((m, r) => {
      const lv = r.level || levelOf(r.total);
      return (!m || LEVEL_ORDER.indexOf(lv) > LEVEL_ORDER.indexOf(m)) ? lv : m;
    }, null);

    const card = h('div', { class: 'card' },
      h('h3', null, '내 실력 추이'));
    if (!data.length) {
      card.appendChild(h('p', { class: 'muted' }, '모의고사나 미니테스트를 풀면 점수 변화가 여기에 그려져요.'));
      return card;
    }
    card.appendChild(h('div', { class: 'row', style: 'gap:8px;margin:6px 0 8px;flex-wrap:wrap' },
      h('span', { class: 'pill navy' }, '응시 ' + data.length + '회'),
      h('span', { class: 'pill ok' }, '최고 ' + (best || '—'))));

    const W = 340, H = 196, padL = 34, padR = 18, padT = 22, padB = 30;
    const plotW = W - padL - padR, plotH = H - padT - padB;
    const xOf = (i) => data.length === 1 ? padL + plotW / 2 : padL + plotW * i / (data.length - 1);
    const yOf = (s) => padT + plotH * (1 - Math.max(0, Math.min(200, s)) / 200);

    const svg = svgEl('svg', { viewBox: '0 0 ' + W + ' ' + H, width: '100%', role: 'img', 'aria-label': '내 실력 추이' });
    [0, 100, 200].forEach(v => {
      const y = yOf(v);
      svg.appendChild(svgEl('line', { x1: padL, y1: y, x2: W - padR, y2: y, stroke: '#efe7dc', 'stroke-width': 1 }));
      svg.appendChild(svgEl('text', { x: padL - 6, y: y + 4, 'text-anchor': 'end', 'font-size': 10, fill: '#6b7286' }, String(v)));
    });

    const pts = data.map((r, i) => [xOf(i), yOf(r.total)]);
    if (pts.length > 1) {
      svg.appendChild(svgEl('polyline', {
        points: pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' '),
        fill: 'none', stroke: '#ff6b5b', 'stroke-width': 2.5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round'
      }));
    }
    data.forEach((r, i) => {
      const [x, y] = pts[i];
      svg.appendChild(svgEl('circle', { cx: x, cy: y, r: 4.5, fill: '#ff6b5b', stroke: '#fff', 'stroke-width': 2 }));
      const lv = r.level || levelOf(r.total);
      svg.appendChild(svgEl('text', { x: x, y: Math.max(12, y - 9), 'text-anchor': 'middle', 'font-size': 10.5, 'font-weight': 700, fill: '#1f2a44' }, lv));
    });
    if (data.length) {
      const firstLbl = mdOf(ymd(new Date(data[0].at)));
      const lastLbl = mdOf(ymd(new Date(data[data.length - 1].at)));
      svg.appendChild(svgEl('text', { x: padL, y: H - 8, 'text-anchor': 'start', 'font-size': 10, fill: '#6b7286' }, firstLbl));
      if (data.length > 1) {
        svg.appendChild(svgEl('text', { x: W - padR, y: H - 8, 'text-anchor': 'end', 'font-size': 10, fill: '#6b7286' }, lastLbl));
      }
    }
    card.appendChild(h('div', { style: 'margin-top:4px' }, svg));
    return card;
  }

  function buildPeriodCard() {
    const cur = store.get('curriculum', null);
    const card = h('div', { class: 'card' });
    if (cur && Array.isArray(cur.days) && cur.days.length) {
      const c = countDone(cur);
      const pct = c.total ? Math.round(c.done / c.total * 100) : 0;
      card.appendChild(h('div', { class: 'row between' },
        h('h3', null, '📅 학습 기간'),
        h('span', { class: 'pill navy' }, mdOf(cur.start) + ' ~ ' + mdOf(cur.end))));
      card.appendChild(h('div', { class: 'muted small', style: 'margin-top:6px' },
        '진행률 ' + c.done + ' / ' + c.total + '개 항목 (' + pct + '%)'));
      card.appendChild(h('div', { class: 'bar', style: 'margin-top:8px' },
        h('i', { style: 'width:' + pct + '%' })));
    } else {
      card.appendChild(h('h3', null, '📅 학습 기간'));
      card.appendChild(h('p', { class: 'muted small' }, '아직 만든 커리큘럼이 없어요. 나에게 맞는 계획을 만들어 보세요.'));
    }
    card.appendChild(h('button', {
      class: 'btn ghost', style: 'margin-top:10px',
      onclick: () => go('#plan/new')
    }, '📅 학습 기간 바꾸기'));
    return card;
  }

  function buildBookmarkCard() {
    if (typeof getTemplateBookmarks !== 'function') return null;
    let list = [];
    try { list = getTemplateBookmarks() || []; } catch (e) { list = []; }
    const card = h('div', { class: 'card' },
      h('h3', null, '🔖 북마크한 템플릿 문장'));
    if (!list.length) {
      card.appendChild(h('p', { class: 'muted small' }, '템플릿 쉐도잉에서 🔖를 누르면 문장이 여기에 모여요.'));
      return card;
    }
    list.forEach(bm => {
      if (!bm) return;
      const row = h('div', { style: 'padding:10px 0;border-bottom:1px solid var(--line)' },
        h('div', { class: 'row', style: 'align-items:flex-start' },
          h('button', { class: 'btn sm ghost', style: 'flex:none', onclick: () => speak(bm.en || '') }, '🔊'),
          h('div', { style: 'flex:1;min-width:0' },
            h('div', { class: 'en', style: 'font-weight:600' }, bm.en || ''),
            bm.ko ? h('div', { class: 'muted small' }, bm.ko) : null,
            bm.title ? h('div', { class: 'muted small' }, bm.title) : null),
          h('button', {
            class: 'btn sm ghost', style: 'flex:none',
            onclick: () => {
              if (typeof startTemplate === 'function') startTemplate(bm.id, 'shadow');
              else go('#templates');
            }
          }, '세트로 가기')));
      card.appendChild(row);
    });
    return card;
  }

  function decorateNotes() {
    const root = appEl();
    if (!root) return;
    const trendCard = buildTrendCard();
    const second = root.children[1] || null;
    root.insertBefore(trendCard, second);
    root.appendChild(buildPeriodCard());
    const bmCard = buildBookmarkCard();
    if (bmCard) root.appendChild(bmCard);
  }

  registerRoute('notes', () => {
    viewNotes();
    decorateNotes();
  });
})();
