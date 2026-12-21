/* Річка грошей — веб-версія: вхід (Supabase Auth), шифрування на пристрої, синхронізація.
   Сервер бачить лише зашифрований блок. Ключ шифрування виводиться з пароля шифрування
   (PBKDF2-SHA256) і ніколи не покидає пристрій. */
(() => {
'use strict';
const SUPA_URL = 'https://sijthorvdbwubhxkxsbg.supabase.co';
const SUPA_KEY = 'sb_publishable_dTqpSK32457EeprQ-J8v4A_8NZrbwmH';
const ITER = 310000;
const AUTH_LS = 'rw-auth';
const $ = s => document.querySelector(s);
const enc = new TextEncoder(), dec = new TextDecoder();
const b64 = u8 => { let s = ''; const a = new Uint8Array(u8); for(let i=0;i<a.length;i+=0x8000) s += String.fromCharCode.apply(null, a.subarray(i, i+0x8000)); return btoa(s); };
const unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));

/* ---------- IndexedDB: кеш зашифрованих даних і (за бажанням) ключ ---------- */
function idb(){ return new Promise((res, rej) => { const r = indexedDB.open('river-web', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }); }
async function iget(k){ try{ const db = await idb(); return await new Promise(res => { const q = db.transaction('kv').objectStore('kv').get(k); q.onsuccess = () => res(q.result); q.onerror = () => res(undefined); }); }catch(e){ return undefined; } }
async function iset(k, v){ try{ const db = await idb(); await new Promise(res => { const t = db.transaction('kv','readwrite'); t.objectStore('kv').put(v, k); t.oncomplete = res; t.onerror = res; }); }catch(e){} }
async function idel(k){ try{ const db = await idb(); await new Promise(res => { const t = db.transaction('kv','readwrite'); t.objectStore('kv').delete(k); t.oncomplete = res; t.onerror = res; }); }catch(e){} }

/* ---------- шифрування ---------- */
async function deriveKey(pass, salt){
  const base = await crypto.subtle.importKey('raw', enc.encode(pass), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({name:'PBKDF2', salt, iterations:ITER, hash:'SHA-256'}, base, {name:'AES-GCM', length:256}, false, ['encrypt','decrypt']);
}
async function gz(u8, mode){
  if(typeof CompressionStream === 'undefined') return u8;
  const s = new Blob([u8]).stream().pipeThrough(mode==='c' ? new CompressionStream('gzip') : new DecompressionStream('gzip'));
  return new Uint8Array(await new Response(s).arrayBuffer());
}
async function seal(obj, key, salt){
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const zipped = typeof CompressionStream !== 'undefined';
  const plain = zipped ? await gz(enc.encode(JSON.stringify(obj)), 'c') : enc.encode(JSON.stringify(obj));
  const ct = await crypto.subtle.encrypt({name:'AES-GCM', iv}, key, plain);
  return JSON.stringify({v:1, kdf:'PBKDF2-SHA256', it:ITER, salt:b64(salt), iv:b64(iv), z:zipped?'gzip':'', ct:b64(ct)});
}
async function open_(env, key){
  const e = JSON.parse(env);
  const pt = new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM', iv:unb64(e.iv)}, key, unb64(e.ct)));
  return JSON.parse(dec.decode(e.z==='gzip' ? await gz(pt, 'd') : pt));
}
const saltOf = env => unb64(JSON.parse(env).salt);

/* ---------- Supabase: вхід і таблиця vault ---------- */
let SESSION = null;
function saveAuth(s){ SESSION = s; try{ if(s) localStorage.setItem(AUTH_LS, JSON.stringify({rt:s.refresh_token, email:s.user && s.user.email})); else localStorage.removeItem(AUTH_LS); }catch(e){} }
async function authCall(grant, body){
  const r = await fetch(SUPA_URL + '/auth/v1/token?grant_type=' + grant, {method:'POST', headers:{apikey:SUPA_KEY, 'Content-Type':'application/json'}, body:JSON.stringify(body)});
  const j = await r.json().catch(()=>({}));
  if(!r.ok) throw new Error(j.error_description || j.msg || j.error || ('HTTP ' + r.status));
  j.exp = Date.now() + (j.expires_in||3600)*1000 - 60000;
  saveAuth(j); return j;
}
async function token(){
  if(SESSION && SESSION.exp > Date.now()) return SESSION.access_token;
  const saved = JSON.parse(localStorage.getItem(AUTH_LS) || 'null');
  const rt = (SESSION && SESSION.refresh_token) || (saved && saved.rt);
  if(!rt) throw new Error('auth');
  await authCall('refresh_token', {refresh_token: rt});
  return SESSION.access_token;
}
async function api(method, q, body, prefer){
  const h = {apikey:SUPA_KEY, Authorization:'Bearer ' + await token(), 'Content-Type':'application/json'};
  if(prefer) h.Prefer = prefer;
  const r = await fetch(SUPA_URL + '/rest/v1/vault' + q, {method, headers:h, body: body ? JSON.stringify(body) : undefined});
  if(!r.ok){
    const txt = (await r.text()).slice(0,300);
    if(/42501|permission denied/i.test(txt)) throw new Error('perm: ' + txt);      // немає прав на таблицю (GRANT)
    if(r.status===401){ SESSION && (SESSION.exp = 0); throw new Error('auth'); }
    throw new Error('HTTP ' + r.status + ' ' + txt);
  }
  return r.status===204 ? null : r.json();
}
const remoteGet = async () => (await api('GET', '?select=data,version,updated_at'))[0] || null;
const remoteVer = async () => (await api('GET', '?select=version,updated_at'))[0] || null;

/* ---------- стан ---------- */
let V = null, KEYC = null, SALT = null, VER = 0, PENDING = false, timer = 0, busy = false, status = 'ok';
const UI = {
  set(s, msg){ status = s; const el = $('#rwSync'); if(!el) return;
    const t = {ok:'☁ збережено', save:'⏳ зберігаю…', off:'📴 офлайн — збережу пізніше', err:'⚠ не вдалося зберегти', conflict:'⚠ дані змінено на іншому пристрої'}[s] || s;
    el.textContent = msg || t; el.className = 'rw-sync ' + s; }
};
// заміна localStorage для застосунку: усе йде в зашифроване сховище
window.VS = {
  getItem(k){ return V && Object.prototype.hasOwnProperty.call(V.kv, k) ? V.kv[k] : null; },
  setItem(k, v){ if(!V) return; v = String(v); if(V.kv[k] === v) return; V.kv[k] = v; schedule(); },
  removeItem(k){ if(V && k in V.kv){ delete V.kv[k]; schedule(); } }
};
function schedule(){ PENDING = true; clearTimeout(timer); timer = setTimeout(flush, 3000); UI.set('save'); }
async function flush(force){
  if(!V || !KEYC || busy || (!PENDING && !force)) return;
  busy = true; clearTimeout(timer);
  try{
    const env = await seal(V, KEYC, SALT);
    await iset('cache', {env, ver:VER, pending:true});
    const rows = await api('PATCH', '?version=eq.' + VER, {data:env, version:VER+1, updated_at:new Date().toISOString()}, 'return=representation');
    if(rows && rows.length){ VER = rows[0].version; PENDING = false; await iset('cache', {env, ver:VER, pending:false}); UI.set('ok'); }
    else { UI.set('conflict'); showConflict(); }
  }catch(e){ UI.set(navigator.onLine ? (String(e.message)==='auth' ? 'err' : 'err') : 'off'); }
  busy = false;
  if(PENDING && status!=='conflict') { clearTimeout(timer); timer = setTimeout(flush, 15000); }
}
window.addEventListener('online', () => PENDING && flush());
document.addEventListener('visibilitychange', async () => {
  if(document.visibilityState === 'hidden'){ if(PENDING) flush(); return; }
  if(!V || PENDING) return;
  try{ const r = await remoteVer(); if(r && r.version > VER) showNewer(); }catch(e){}
});

function bar(html){ let b = $('#rwBar'); if(!b){ b = document.createElement('div'); b.id = 'rwBar'; document.body.appendChild(b); } b.innerHTML = html; b.hidden = !html; return b; }
function showNewer(){
  const b = bar('На іншому пристрої є новіші дані. <button id="rwReload">Оновити</button>');
  b.querySelector('#rwReload').onclick = () => location.reload();
}
function showConflict(){
  const b = bar('Дані змінено на іншому пристрої, поки ти редагував тут. <button id="rwTheirs">Взяти звідти</button> <button id="rwMine">Залишити мої</button>');
  b.querySelector('#rwTheirs').onclick = async () => { await idel('cache'); location.reload(); };
  b.querySelector('#rwMine').onclick = async () => { try{ const r = await remoteVer(); VER = r ? r.version : VER; bar(''); PENDING = true; status = 'save'; flush(true); }catch(e){} };
}

/* ---------- екрани входу ---------- */
function gate(html){ const g = $('#rwGate'); g.hidden = false; g.querySelector('.rw-card').innerHTML = html; return g; }
const err = (msg) => { const e = $('#rwErr'); if(e){ e.textContent = msg; e.hidden = !msg; } };
function loginScreen(email){
  gate(`<h1>💧 Річка грошей</h1><p class="rw-sub">Увійди у свій акаунт</p>
    <form id="rwLogin"><label>Пошта<input type="email" id="rwEmail" autocomplete="username" required value="${email||''}"></label>
    <label>Пароль входу<input type="password" id="rwPass" autocomplete="current-password" required></label>
    <div class="rw-err" id="rwErr" hidden></div><button type="submit">Увійти</button></form>`);
  $('#rwLogin').onsubmit = async ev => { ev.preventDefault(); err(''); const btn = ev.target.querySelector('button'); btn.disabled = true;
    try{ await authCall('password', {email:$('#rwEmail').value.trim(), password:$('#rwPass').value}); await afterAuth(); }
    catch(e){ err(/invalid/i.test(e.message) ? 'Неправильна пошта або пароль.' : 'Не вдалося увійти: ' + e.message); btn.disabled = false; } };
}
function unlockScreen(env, ver){
  gate(`<h1>🔐 Розблокувати дані</h1><p class="rw-sub">Введи <b>пароль шифрування</b> (не пароль входу).</p>
    <form id="rwUnlock"><label>Пароль шифрування<input type="password" id="rwKey" autocomplete="off" required></label>
    <label class="rw-chk"><input type="checkbox" id="rwRemember" checked> запам'ятати на цьому пристрої</label>
    <div class="rw-err" id="rwErr" hidden></div><button type="submit">Відкрити</button></form>
    <p class="rw-foot"><a href="#" id="rwOut">Вийти з акаунта</a></p>`);
  $('#rwOut').onclick = e => { e.preventDefault(); logout(); };
  $('#rwUnlock').onsubmit = async ev => { ev.preventDefault(); err(''); const btn = ev.target.querySelector('button'); btn.disabled = true; btn.textContent = 'Розшифровую…';
    try{ const salt = saltOf(env), key = await deriveKey($('#rwKey').value, salt); const v = await open_(env, key);
      if($('#rwRemember').checked) await iset('key', {key, salt:b64(salt)}); start(v, key, salt, ver); }
    catch(e){ err('Пароль шифрування не підходить.'); btn.disabled = false; btn.textContent = 'Відкрити'; } };
}
function createScreen(){
  gate(`<h1>✨ Перше налаштування</h1><p class="rw-sub">Сховище ще порожнє. Вибери файл з даними <b>river-initial.json</b> (я поклав його в папку з виписками) і придумай <b>пароль шифрування</b>.</p>
    <form id="rwCreate"><label>Файл з даними<input type="file" id="rwFile" accept=".json,application/json" required></label>
    <label>Пароль шифрування<input type="password" id="rwK1" minlength="10" autocomplete="new-password" required></label>
    <label>Ще раз<input type="password" id="rwK2" minlength="10" autocomplete="new-password" required></label>
    <p class="rw-warn">⚠ Запиши цей пароль у надійне місце. Якщо забудеш — дані з хмари не відновити (ні я, ні Supabase їх не бачимо).</p>
    <label class="rw-chk"><input type="checkbox" id="rwRemember" checked> запам'ятати на цьому пристрої</label>
    <div class="rw-err" id="rwErr" hidden></div><button type="submit">Зашифрувати і зберегти</button></form>
    <p class="rw-foot"><a href="#" id="rwOut">Вийти з акаунта</a></p>`);
  $('#rwOut').onclick = e => { e.preventDefault(); logout(); };
  $('#rwCreate').onsubmit = async ev => { ev.preventDefault(); err('');
    if($('#rwK1').value !== $('#rwK2').value) return err('Паролі не збігаються.');
    const btn = ev.target.querySelector('button'); btn.disabled = true; btn.textContent = 'Шифрую…';
    try{
      const raw = JSON.parse(await $('#rwFile').files[0].text());
      if(!raw || !raw.base || !Array.isArray(raw.base.tx)) throw new Error('Це не той файл (немає транзакцій).');
      const v = {v:1, kv: raw.kv || {}, base: raw.base, pcfg: raw.pcfg || {}};
      const salt = crypto.getRandomValues(new Uint8Array(16)), key = await deriveKey($('#rwK1').value, salt);
      const env = await seal(v, key, salt);
      const rows = await api('POST', '', {data:env, version:1}, 'return=representation');
      if($('#rwRemember').checked) await iset('key', {key, salt:b64(salt)});
      await iset('cache', {env, ver:1, pending:false});
      start(v, key, salt, rows && rows[0] ? rows[0].version : 1);
    }catch(e){ err(e.message); btn.disabled = false; btn.textContent = 'Зашифрувати і зберегти'; }
  };
}
async function logout(){
  try{ await fetch(SUPA_URL + '/auth/v1/logout', {method:'POST', headers:{apikey:SUPA_KEY, Authorization:'Bearer ' + (SESSION && SESSION.access_token)}}); }catch(e){}
  saveAuth(null); await idel('key'); await idel('cache'); location.reload();
}
async function lock(){ if(PENDING) await flush(); await idel('key'); location.reload(); }

/* ---------- запуск ---------- */
async function afterAuth(){
  gate('<h1>💧 Річка грошей</h1><p class="rw-sub">Завантажую дані…</p>');
  let env = null, ver = 0, cache = await iget('cache');
  try{
    const r = await remoteGet();
    if(r){ env = r.data; ver = r.version;
      // є незбережені зміни з офлайну на цьому пристрої — беремо їх, якщо на сервері нічого нового
      if(cache && cache.pending && cache.ver === r.version){ env = cache.env; PENDING = true; } }
  }catch(e){
    const m = String(e.message);
    if(m==='auth'){ saveAuth(null); return loginScreen(); }
    if(m.startsWith('perm:')) return gate('<h1>⚠ Немає доступу до таблиці</h1><p class="rw-sub">Вхід вдався, але в Supabase таблиці <b>vault</b> не видано права. Виконай у Supabase → SQL Editor:<br><code>grant select, insert, update, delete on table public.vault to authenticated;</code></p><button onclick="location.reload()">Спробувати ще</button>');
    if(cache){ env = cache.env; ver = cache.ver; PENDING = !!cache.pending; }
    else if(!navigator.onLine){ return gate('<h1>📴 Немає зв\'язку</h1><p class="rw-sub">Потрібен інтернет для першого входу.</p><button onclick="location.reload()">Спробувати ще</button>'); }
    else { return gate('<h1>⚠ Помилка сервера</h1><p class="rw-sub">' + m.replace(/[<>&]/g,'').slice(0,300) + '</p><button onclick="location.reload()">Спробувати ще</button>'); }
  }
  if(!env) return createScreen();
  const saved = await iget('key');
  if(saved && saved.key && saved.salt === JSON.parse(env).salt){
    try{ const v = await open_(env, saved.key); return start(v, saved.key, saltOf(env), ver); }catch(e){ await idel('key'); }
  }
  unlockScreen(env, ver);
}
function start(v, key, salt, ver){
  V = v; KEYC = key; SALT = salt; VER = ver;
  if(!V.kv) V.kv = {};
  window.RIVER_PCFG = V.pcfg || {};
  window.RIVER_BASE = V.base || {tx:[], bal:{}};
  $('#rwGate').hidden = true; $('#rwApp').hidden = false;
  const pill = document.createElement('div'); pill.className = 'rw-pill';
  pill.innerHTML = '<span id="rwSync" class="rw-sync ok">☁ збережено</span><button id="rwLock" title="Заблокувати">🔒</button>';
  document.body.appendChild(pill);
  $('#rwLock').onclick = lock;
  if(PENDING){ UI.set('save'); flush(true); }
  const s = document.createElement('script'); s.src = 'app.js?v=' + (window.RW_BUILD||''); document.body.appendChild(s);
}
window.addEventListener('DOMContentLoaded', () => {
  if(!window.crypto || !crypto.subtle) return gate('<h1>⚠</h1><p class="rw-sub">Відкрий сторінку через https.</p>');
  const saved = JSON.parse(localStorage.getItem(AUTH_LS) || 'null');
  if(saved && saved.rt) afterAuth(); else loginScreen(saved && saved.email);
});
if('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
