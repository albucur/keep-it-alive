/* Keep It Alive · admin.js · Professor Mode / Demo Mode, banner + --banner-h, ribbon tools, ?demo= magic link, ?from= return links.
   Passcodes are compared as SHA-256 hashes only. */
(function () {
  'use strict';
  var ADMIN_HASH = '04efaf080f5a3e74e1c29d1ca6a48569382cbbcd324e8d59d2b83ef21c039f00';
  var DEMO_HASH = '04efaf080f5a3e74e1c29d1ca6a48569382cbbcd324e8d59d2b83ef21c039f00';
  var LOCK = 'kia.lock';
  function sha256(str) {
    var s = unescape(encodeURIComponent(String(str)));
    function rr(v, a) { return (v >>> a) | (v << (32 - a)); }
    var mp = Math.pow, maxWord = mp(2, 32), i, j, result = '';
    var words = [], bitLen = s.length * 8, hash = [], k = [], pc = 0, isC = {};
    for (var c = 2; pc < 64; c++) { if (!isC[c]) { for (i = 0; i < 313; i += c) isC[i] = c; hash[pc] = (mp(c, 0.5) * maxWord) | 0; k[pc++] = (mp(c, 1 / 3) * maxWord) | 0; } }
    hash = hash.slice(0, 8);
    s += '\x80'; while (s.length % 64 - 56) s += '\x00';
    for (i = 0; i < s.length; i++) { j = s.charCodeAt(i); words[i >> 2] |= j << ((3 - i) % 4) * 8; }
    words[words.length] = ((bitLen / maxWord) | 0); words[words.length] = bitLen;
    for (j = 0; j < words.length;) {
      var w = words.slice(j, j += 16), old = hash; hash = hash.slice(0, 8);
      for (i = 0; i < 64; i++) {
        var w15 = w[i - 15], w2 = w[i - 2], a = hash[0], e = hash[4];
        var t1 = hash[7] + (rr(e, 6) ^ rr(e, 11) ^ rr(e, 25)) + ((e & hash[5]) ^ ((~e) & hash[6])) + k[i] +
          (w[i] = (i < 16) ? w[i] : (w[i - 16] + (rr(w15, 7) ^ rr(w15, 18) ^ (w15 >>> 3)) + w[i - 7] + (rr(w2, 17) ^ rr(w2, 19) ^ (w2 >>> 10))) | 0);
        var t2 = (rr(a, 2) ^ rr(a, 13) ^ rr(a, 22)) + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
        hash = [(t1 + t2) | 0].concat(hash); hash[4] = (hash[4] + t1) | 0;
      }
      for (i = 0; i < 8; i++) hash[i] = (hash[i] + old[i]) | 0;
    }
    for (i = 0; i < 8; i++) for (j = 3; j + 1; j--) { var b = (hash[i] >> (j * 8)) & 255; result += ((b < 16) ? 0 : '') + b.toString(16); }
    return result;
  }
  function ss(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); if (v === null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v); } catch (e) { return null; } }
  function root() { var r = document.documentElement.getAttribute('data-root'); return r == null ? '' : r; }
  function mode() { return ss('kia.mode') || ''; }
  function setMode(m) {
    if (m) ss('kia.mode', m); else { ss('kia.mode', null); ss('kia.shadow.v1', null); }
    if (window.KIA) window.KIA.setReadOnly(!!m);
  }
  /* ---------- ?demo=<passcode> magic link ---------- */
  (function magic() {
    var u; try { u = new URL(location.href); } catch (e) { return; }
    if (!u.searchParams.has('demo')) return;
    var pass = (u.searchParams.get('demo') || '').trim().toLowerCase();
    u.searchParams.delete('demo');
    try { history.replaceState(history.state, '', u.pathname + (u.searchParams.toString() ? '?' + u.searchParams.toString() : '') + u.hash); } catch (e) { }
    if (sha256(pass) === DEMO_HASH) { setMode('demo'); ss('kia.skipIntro', '1'); }
  })();
  /* ---------- lockout ---------- */
  function lockInfo() { try { return JSON.parse(localStorage.getItem(LOCK)) || { fails: 0, until: 0 }; } catch (e) { return { fails: 0, until: 0 }; } }
  function lockSet(o) { try { localStorage.setItem(LOCK, JSON.stringify(o)); } catch (e) { } }
  function backoff(fails) { return Math.min(30, Math.pow(2, Math.max(1, fails))); }
  /* ---------- top-bar mode controls (v2.1: no banner; DEMO ON / ANSWERS live in the top bar) ---------- */
  var tools = {}, pending = [];
  function setBannerH() { document.documentElement.style.setProperty('--banner-h', '0px'); }
  function ctrl() { return document.querySelector('#stage .sh-ctrl'); }
  function mkBtn(cls) { var b = document.createElement('button'); b.type = 'button'; b.className = 'sh-btn ' + cls; return b; }
  function buildBanner() {
    setBannerH();
    var m = mode(), c = ctrl(); if (!m || !c) return;
    if (m === 'prof' && !c.querySelector('.c-console')) {
      var a = document.createElement('a'); a.className = 'sh-btn c-console'; a.href = root() + 'admin/index.html'; a.textContent = 'CONSOLE';
      c.insertBefore(a, c.querySelector('.c-test'));
    }
    pending.splice(0).forEach(function (id) { place(id); });
    Object.keys(tools).forEach(function (id) { place(id); });
  }
  function place(id) {
    var t = tools[id], c = ctrl(); if (!t) return;
    if (!c) { if (pending.indexOf(id) < 0) pending.push(id); return; }
    var b = c.querySelector('[data-tool="' + id + '"]');
    if (!b) {
      b = mkBtn('c-answers'); b.setAttribute('data-tool', id);
      c.insertBefore(b, c.querySelector('.c-test'));
    }
    b.textContent = 'ANSWERS';
    b.setAttribute('aria-label', t.label);
    b.setAttribute('aria-pressed', /^HIDE/.test(t.label) ? 'true' : 'false');
    b.classList.toggle('on', /^HIDE/.test(t.label));
    b.onclick = t.fn; b.hidden = !t.show;
  }
  function ribbon(id, label, fn, show) { tools[id] = { label: label, fn: fn || (tools[id] && tools[id].fn), show: show !== false }; place(id); }
  /* ---------- passcode prompt ---------- */
  function prompt(kind) {
    kind = kind === 'demo' ? 'demo' : 'prof';
    var ov = document.createElement('div'); ov.className = 'kia-modal'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true');
    ov.innerHTML = '<form class="kia-modal-box pass-box"><button type="button" class="btn-x" aria-label="Close" data-x>✕</button>' +
      '<h2>' + (kind === 'prof' ? 'PROFESSOR MODE' : 'DEMO MODE') + '</h2>' +
      '<p class="muted">' + (kind === 'prof' ? 'For the professor only. Opens every Shift, depth and answer key; nothing is written to the student save.' : 'A read-only tour: everything unlocked, nothing saved.') + '</p>' +
      '<label class="lbl" for="kia-pass">PASSCODE</label><input id="kia-pass" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" class="inp">' +
      '<div class="row gap"><button class="btn" type="submit">ENTER</button><button class="btn ghost" type="button" data-x>CANCEL</button></div><p class="pass-msg" aria-live="polite"></p></form>';
    document.body.appendChild(ov);
    var form = ov.querySelector('form'), inp = ov.querySelector('input'), msg = ov.querySelector('.pass-msg');
    function close() { ov.remove(); }
    ov.addEventListener('click', function (e) { if (e.target === ov || (e.target.hasAttribute && e.target.hasAttribute('data-x'))) close(); });
    ov.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    form.onsubmit = function (e) {
      e.preventDefault();
      var L = lockInfo(), now = Date.now();
      if (L.until > now) { msg.textContent = 'Locked. Try again in ' + Math.ceil((L.until - now) / 1000) + ' s.'; return; }
      var h = sha256(inp.value.trim().toLowerCase()); /* passcodes are case-insensitive; stray spaces ignored */
      inp.value = '';
      var ok = (kind === 'prof' && h === ADMIN_HASH) || (kind === 'demo' && (h === DEMO_HASH || h === ADMIN_HASH));
      if (ok) { lockSet({ fails: 0, until: 0 }); setMode(kind); ss('kia.skipIntro', '1'); close(); location.reload(); return; }
      L.fails = (L.fails || 0) + 1; var wait = backoff(L.fails); L.until = now + wait * 1000; lockSet(L);
      msg.textContent = 'Not that one. Locked for ' + wait + ' s.';
    };
    setTimeout(function () { inp.focus(); }, 30);
  }
  /* ---------- long-press (3 s) ---------- */
  function longPress(el, ms, fn) {
    var t = null;
    function clear() { if (t) { clearTimeout(t); t = null; } el.classList.remove('pressing'); }
    el.addEventListener('pointerdown', function (e) { clear(); el.classList.add('pressing'); t = setTimeout(function () { clear(); fn(); }, ms || 3000); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) { el.addEventListener(ev, clear); });
    el.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  }
  /* ---------- ?from= return links ---------- */
  function remember(key, extra) {
    var o = { tab: location.hash || '', y: window.scrollY || 0 };
    if (extra) for (var k in extra) o[k] = extra[k];
    ss('kia.ret.' + key, JSON.stringify(o));
  }
  function restore(key) { var raw = ss('kia.ret.' + key); if (!raw) return null; ss('kia.ret.' + key, null); try { return JSON.parse(raw); } catch (e) { return null; } }
  function from() { try { return new URL(location.href).searchParams.get('from') || ''; } catch (e) { return ''; } }
  function returnLink(f) {
    f = f || from(); var r = root(), m;
    if (!f) return null;
    if (f === 'toys') return { href: r + 'toys.html', label: '← WET LABS & FIELD TRIALS' };
    if (f === 'checkrides') return { href: r + 'checkrides.html', label: '← MIRA ASKS' };
    if (f === 'deck') return { href: r + 'deck/index.html', label: '← LIFE CODE' };
    if (f === 'archive') return { href: r + 'archive/index.html', label: '← SPECIMEN DRAWER' };
    if (f === 'hub') return { href: r + 'index.html', label: '← THE TANK' };
    if (f === 'ch1') return { href: r + 'chapters/ch1/index.html', label: '← CHAPTER I' };
    if (f === 'ch2') return { href: r + 'chapters/ch2/index.html', label: '← CHAPTER II' };
    if (f === 'ride-ch2') return { href: r + 'chapters/ch2/ride.html?resume=1', label: '← BACK TO MIRA ASKS' };
    if (f === 'ride' || f === 'ride-ch1') return { href: r + 'chapters/ch1/ride.html?resume=1', label: '← BACK TO MIRA ASKS' };
    if ((m = /^ch2g([1-4])$/.exec(f))) {
      var saved2 = null; try { saved2 = JSON.parse(ss('kia.ret.' + f) || 'null'); } catch (e) { }
      return { href: r + 'chapters/ch2/g' + m[1] + '/index.html' + (saved2 && saved2.tab ? saved2.tab : ''), label: '← BACK TO II.' + m[1], key: f };
    }
    if ((m = /^ch1f([1-3])$/.exec(f))) {
      var saved = null; try { saved = JSON.parse(ss('kia.ret.' + f) || 'null'); } catch (e) { }
      return { href: r + 'chapters/ch1/f' + m[1] + '/index.html' + (saved && saved.tab ? saved.tab : ''), label: '← BACK TO I.' + m[1], key: f };
    }
    return null;
  }
  function boot() {
    buildBanner();
    if ('serviceWorker' in navigator && location.protocol !== 'file:') { try { navigator.serviceWorker.register(root() + 'sw.js').catch(function () { }); } catch (e) { } }
    if (mode()) {
      var needs = window.KIA_LESSON || document.documentElement.hasAttribute('data-ride');
      if (needs && !window.KIA_PROF) { var s = document.createElement('script'); s.src = root() + 'assets/js/prof-answers.js'; document.body.appendChild(s); }
    }
  }
  window.KIA_ADMIN = { sha256: sha256, mode: mode, isProf: function () { return mode() === 'prof'; }, isDemo: function () { return mode() === 'demo'; }, setMode: setMode, prompt: prompt, ribbon: ribbon, longPress: longPress, returnLink: returnLink, remember: remember, restore: restore, from: from, root: root, backoff: backoff, setBannerH: setBannerH };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
