// 말문 서비스워커: 새 버전 먼저(네트워크), 안 되면 저장본. 성우 음성(audio/*.mp3)은 내용이 안 바뀌니 저장본 먼저.
const CACHE = 'malmun-v12';
const AUDIO = 'malmun-audio-v1';
const CORE = ['./', './index.html', './app.js?v=12', './practice-data.js?v=12', './questions.js?v=12', './templates-data.js?v=12', './templates.js?v=12', './practice.js?v=12', './manifest.webmanifest', './icons/icon-192.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).catch(() => {})); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== AUDIO).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; // 채점(구글) 요청은 건드리지 않음
  if (/\/audio\/[0-9a-f]{16}\.mp3$/.test(u.pathname)) {
    e.respondWith(caches.open(AUDIO).then(ca => ca.match(e.request).then(m => m || fetch(e.request).then(r => { if (r.ok) ca.put(e.request, r.clone()); return r; }))));
    return;
  }
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(ca => ca.put(e.request, c)); return r; }).catch(() => caches.match(e.request).then(m => m || caches.match('./index.html'))));
});
