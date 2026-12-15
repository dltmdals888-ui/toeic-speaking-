// 고정 문장(시험 문제·템플릿)을 모아 tools/tts_list.json 을 만든다. 음성 파일은 .github/workflows/tts.yml 이 만든다.
// 키 계산(vkey)은 app.js 와 똑같아야 한다.
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = path.join(__dirname, '..');
function vnorm(t) { return String(t || '').trim().replace(/\s+/g, ' '); }
function vkey(t) {
  t = vnorm(t); let a = 2166136261, b = 5381;
  for (let i = 0; i < t.length; i++) { const c = t.charCodeAt(i); a = Math.imul(a ^ c, 16777619) >>> 0; b = (Math.imul(b, 33) + c) >>> 0; }
  return ('0000000' + a.toString(16)).slice(-8) + ('0000000' + b.toString(16)).slice(-8);
}
const ctx = { window: {}, console };
vm.createContext(ctx);
const load = f => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8') + '\n;this.__x = {RAW_TESTS: typeof RAW_TESTS!=="undefined"?RAW_TESTS:undefined, TEMPLATES: typeof TEMPLATES!=="undefined"?TEMPLATES:undefined, TEMPLATE_SETS: typeof TEMPLATE_SETS!=="undefined"?TEMPLATE_SETS:undefined};', ctx);
load('practice-data.js'); const PD = vm.runInContext('typeof PRACTICE_DATA!=="undefined"?PRACTICE_DATA:null', ctx);
load('questions.js'); const Q = ctx.__x;
load('templates-data.js'); const T = ctx.__x;
const app = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
const dm = app.match(/const DIRECTIONS = (\{[\s\S]*?\n\});/);
const DIRECTIONS = vm.runInNewContext('(' + dm[1] + ')');
const out = new Map();
function add(text, voice, speed) {
  const t = vnorm(text); if (!t || !/[A-Za-z]/.test(t)) return;
  const k = vkey(t); if (!out.has(k)) out.set(k, { k, t, v: voice, s: speed || 1 });
}
const ROT = ['af_heart', 'am_michael', 'bf_emma', 'am_fenrir', 'af_bella', 'bm_george', 'af_nicole', 'am_puck'];
Object.values(DIRECTIONS).forEach(d => add(d.en, 'af_bella'));
add('This is a sound check. Can you hear me clearly?', 'af_heart');
add('Begin preparing now.', 'af_bella');
add('Begin speaking now.', 'af_bella');
add('This is a sample question. How often do you go to a coffee shop?', 'af_heart');
Q.RAW_TESTS.forEach((r, i) => {
  r.read.forEach(t => add(t, i % 2 ? 'bf_emma' : 'af_heart', 0.95));
  const vr = ROT[i % ROT.length], vi = ROT[(i + 3) % ROT.length], vo = ROT[(i + 5) % ROT.length];
  add(r.respond.scenario, vr); r.respond.qs.forEach(q => add(q, vr));
  if (r.info.intro) add(r.info.intro, vi); r.info.qs.forEach(q => add(q, vi));
  add(r.opinion, vo);
});
if (PD) {
  (PD.read || []).forEach((t, i) => add(t, i % 2 ? 'bf_emma' : 'af_heart', 0.95));
  (PD.respond || []).forEach((r, i) => { const v = ROT[(i + 1) % ROT.length]; add(r.scenario, v); (r.qs || []).forEach(q => add(q, v)); });
  (PD.info || []).forEach((r, i) => { const v = ROT[(i + 4) % ROT.length]; if (r.intro) add(r.intro, v); (r.qs || []).forEach(q => add(q, v)); });
  (PD.opinion || []).forEach((q, i) => add(q, ROT[(i + 6) % ROT.length]));
}
(Q.TEMPLATES || []).forEach(t => (t.lines || []).forEach(l => add(typeof l === 'string' ? l : l.en, 'af_heart', 0.95)));
(T.TEMPLATE_SETS || []).forEach(s => {
  if (s.question && /[A-Za-z]/.test(s.question)) add(s.question, 'af_heart', 0.95);
  (s.lines || []).forEach(l => add(l.en, 'af_heart', 0.95));
  (s.vocab || []).forEach(v => add(v.en, 'af_heart', 0.9));
});
const list = [...out.values()];
fs.writeFileSync(path.join(root, 'tools', 'tts_list.json'), JSON.stringify(list, null, 0).replace(/\},\{/g, '},\n{'));
const chars = list.reduce((a, x) => a + x.t.length, 0);
console.log('texts', list.length, 'chars', chars, 'approx min', Math.round(chars / 15 / 60));
