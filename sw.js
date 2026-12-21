// офлайн-кеш оболонки застосунку (не даних: дані зашифровані в IndexedDB)
const C = 'river-202612202044';
const FILES = ['./','index.html','style.css','app.js','vault.js','chart.umd.min.js','pdf.min.js','pdf.worker.min.js','manifest.webmanifest','icons/icon192.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if(e.request.method !== 'GET' || u.origin !== location.origin) return;   // Supabase і т.п. — завжди мережа
  e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); return r; })
    .catch(() => caches.match(e.request, {ignoreSearch:true})));
});