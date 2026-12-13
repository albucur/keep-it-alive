/* Keep It Alive · deck.js · LIFE CODE card renderer, LITE/DEEP CODE, symbol explainers, visual math tools (ƒ) */
(function () {
  'use strict';
  var D = window.KIA_DECK_DATA || { cards: [] };
  var byId = {}; D.cards.forEach(function (c) { byId[c.id] = c; });
  var GLYPHS = '01#%&*+=<>/\\|{}[]ΔΣπλμ∂∇≈≠±';
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function scramble(n, seed) { var s = '', x = seed || 7; for (var i = 0; i < n; i++) { x = (x * 1103515245 + 12345) & 0x7fffffff; s += (i % 7 === 6) ? ' ' : GLYPHS[x % GLYPHS.length]; } return s; }
  function hashStr(s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h) + 1; }
  function scmode() { return window.KIA ? window.KIA.scmode() : 'lite'; }
  function tex(s, d) { return window.KIA_MATH ? window.KIA_MATH.tex(s, d) : esc(s); }
  function root() { return window.KIA ? window.KIA.root() : ''; }
  function lessonLabel(c) { return c.code; }
  function renderCard(c, o) {
    o = o || {};
    var mode = o.mode || scmode();
    var art = document.createElement('article');
    art.className = 'lc-card kind-' + c.kind + (o.locked ? ' locked' : '');
    art.id = (o.idPrefix || 'card-') + c.id; art.setAttribute('data-card', c.id);
    if (o.locked) {
      var seed = hashStr(c.id);
      art.innerHTML = '<div class="lc-top"><span class="chip">' + esc(c.kind === 'DEPRECATED' ? 'DEPRECATED' : 'ENCRYPTED') + '</span><span class="chip">' + lessonLabel(c) + '</span></div>' +
        '<h3 class="lc-title" aria-label="Encrypted card">' + scramble(18 + (seed % 10), seed) + '</h3><p class="lc-plain" aria-hidden="true">' + scramble(90, seed + 3) + '</p>' +
        '<div class="lock-note">' + (window.KIA_ICONS ? KIA_ICONS.get('lock') : '') + 'ENCRYPTED · finish the ' + c.code + ' Toy to decrypt</div>';
      return art;
    }
    var h = '<div class="lc-top"><span class="chip ' + (c.kind === 'LAW' ? 'amber' : c.kind === 'DEPRECATED' ? 'coral' : 'teal') + '">' + esc(c.kind) + '</span><span class="chip">' + lessonLabel(c) + '</span></div>' +
      '<h3 class="lc-title">' + c.title + '</h3><p class="lc-plain">' + c.plain + '</p>' +
      '<div class="lc-eq">' + tex(c.eq, true) + '</div><div class="lc-eqp">' + c.eqp + '</div>';
    if (c.sym && c.sym.length) {
      h += '<div class="lc-syms" role="group" aria-label="Symbols: tap to explain">';
      c.sym.forEach(function (s, i) { h += '<button type="button" class="sym-btn" data-sym="' + i + '" aria-expanded="false">' + esc(s.s) + '</button>'; });
      h += '</div><div class="sym-pop" hidden></div>';
    }
    h += '<dl class="lc-meta"><dt>WHO</dt><dd>' + c.who + '</dd><dt>WHEN</dt><dd>' + c.when + '</dd><dt>LIMITS</dt><dd>' + c.limits + '</dd><dt>STACK LINK</dt><dd>' + c.stack + '</dd></dl>';
    if (c.bonus) h += '<p class="lc-bonus">' + c.bonus + '</p>';
    if (mode === 'deep' && c.deep) h += '<div class="lc-deep"><span class="deep-tag">DEEP CODE</span>' + c.deep + '</div>';
    h += '<div class="lc-foot"></div>';
    art.innerHTML = '<div class="lc-body">' + h + '</div>';
    var pop = art.querySelector('.sym-pop');
    art.querySelectorAll('.sym-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        var s = c.sym[+b.getAttribute('data-sym')], open = b.getAttribute('aria-expanded') === 'true';
        art.querySelectorAll('.sym-btn').forEach(function (x) { x.setAttribute('aria-expanded', 'false'); });
        if (open) { pop.hidden = true; return; }
        b.setAttribute('aria-expanded', 'true');
        pop.innerHTML = '<b>' + esc(s.s) + '</b> · ' + s.m + (s.u && s.u !== '—' ? ' · unit: <span class="mono">' + esc(s.u) + '</span>' : '');
        pop.hidden = false;
      });
    });
    return art;
  }
  function visibleCard() { var cards = [].slice.call(document.querySelectorAll('.lc-card')); for (var i = 0; i < cards.length; i++) { var r = cards[i].getBoundingClientRect(); if (r.bottom > 0 && r.top < window.innerHeight) return cards[i]; } return null; }
  function modeToggle(onChange) {
    var w = document.createElement('div'); w.className = 'seg'; w.setAttribute('role', 'group'); w.setAttribute('aria-label', 'Card depth');
    [['lite', 'LITE'], ['deep', 'DEEP CODE']].forEach(function (m) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = m[1]; b.setAttribute('data-mode', m[0]);
      b.setAttribute('aria-pressed', scmode() === m[0] ? 'true' : 'false');
      b.onclick = function () { var keepEl = visibleCard(); var keepTop = keepEl ? keepEl.getBoundingClientRect().top : null; window.KIA.scmode(m[0]); w.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); if (onChange) onChange(m[0]); try { window.dispatchEvent(new CustomEvent('kia:scmode')); } catch (e) { }
        /* v1.2: keep the card being read where it was when LITE/DEEP changes card heights */
        if (keepEl && keepTop != null && document.contains(keepEl)) { var nowTop = keepEl.getBoundingClientRect().top; if (Math.abs(nowTop - keepTop) > 1) window.scrollBy(0, nowTop - keepTop); } };
      w.appendChild(b);
    });
    return w;
  }
  /* ---------------- visual math tools ---------------- */
  var drawer = null, current = 'exp', cv = null, ctx = null, read = null, cap = null, st = { exp: 0.7, log: 7, pow: 4, diff: 2 };
  var TOOLS = {
    exp: { label: 'e / ln', cap: 'Drag along the curve. Retention in the Toy is 0.5^(t/t½) = e^(−t·ln2/t½): every exponential is e with a stretched x.' },
    log: { label: 'log / pH', cap: 'Drag the marker. Each step left is ten times more acid; pH just counts the zeros.' },
    pow: { label: 'r² vs r³', cap: 'Log-log axes turn power laws into straight lines: area climbs with slope 2, volume with slope 3. Drag r.' },
    diff: { label: '√ diffusion', cap: 'Diffusion time grows with distance squared: t = x²/(2D), D ≈ 10⁻⁹ m²/s for a small molecule in water. Drag x.' }
  };
  function fmt(v, d) { if (!isFinite(v)) return '∞'; var a = Math.abs(v); if (a !== 0 && (a < 1e-3 || a >= 1e5)) { var e = Math.floor(Math.log10(a)); return (v / Math.pow(10, e)).toFixed(d == null ? 2 : d) + '×10^' + e; } return v.toFixed(d == null ? 3 : d); }
  function human(t) { if (t < 1e-3) return fmt(t * 1e6, 2) + ' µs'; if (t < 1) return fmt(t * 1e3, 2) + ' ms'; if (t < 120) return fmt(t, 2) + ' s'; if (t < 7200) return fmt(t / 60, 1) + ' min'; if (t < 172800) return fmt(t / 3600, 1) + ' h'; return fmt(t / 86400, 1) + ' days'; }
  function sizeCanvas() { var w = cv.clientWidth || 360, h = Math.round(w * 0.56), dpr = window.devicePixelRatio || 1; cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); return { w: w, h: h }; }
  function draw() {
    if (!cv) return; var S = sizeCanvas(), w = S.w, h = S.h, pad = 30; ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(pad, h - pad); ctx.lineTo(w - 8, h - pad); ctx.moveTo(pad, 8); ctx.lineTo(pad, h - pad); ctx.stroke();
    ctx.font = '11px ui-monospace, monospace'; ctx.fillStyle = '#9fc7c0';
    var X, Y, hx, hy, k = current;
    if (k === 'exp') {
      X = function (x) { return pad + (x + 3) / 6 * (w - pad - 10); }; Y = function (y) { return h - pad - y / 20 * (h - pad - 10); };
      ctx.strokeStyle = '#5EEAD4'; ctx.lineWidth = 2.5; ctx.beginPath(); for (var x = -3; x <= 3.001; x += 0.05) { var yy = Math.min(Math.exp(x), 21); x === -3 ? ctx.moveTo(X(x), Y(yy)) : ctx.lineTo(X(x), Y(yy)); } ctx.stroke();
      ctx.fillText('y = eˣ', w - 60, 20); hx = X(st.exp); hy = Y(Math.min(Math.exp(st.exp), 20));
      read.innerHTML = tex('x = ' + st.exp.toFixed(2) + ',\\quad e^{x} = ' + Math.exp(st.exp).toFixed(3) + ',\\quad \\ln(' + Math.exp(st.exp).toFixed(3) + ') = ' + st.exp.toFixed(2));
    } else if (k === 'log') {
      X = function (p) { return pad + p / 14 * (w - pad - 10); };
      var grd = ctx.createLinearGradient(pad, 0, w - 10, 0); grd.addColorStop(0, '#E8735A'); grd.addColorStop(0.5, '#10B981'); grd.addColorStop(1, '#3b82f6');
      ctx.fillStyle = grd; ctx.fillRect(pad, h / 2 - 12, w - pad - 10, 24); ctx.fillStyle = '#9fc7c0';
      for (var p = 0; p <= 14; p += 2) ctx.fillText(String(p), X(p) - 4, h / 2 + 30);
      ctx.fillText('pH', pad, h / 2 + 46); hx = X(st.log); hy = h / 2;
      read.innerHTML = tex('[\\mathrm{H^+}] = 10^{-' + st.log.toFixed(1) + '}\\,\\text{mol/L},\\quad \\mathrm{pH} = -\\log_{10}[\\mathrm{H^+}] = ' + st.log.toFixed(1));
    } else if (k === 'pow') {
      X = function (lr) { return pad + (lr + 1) / 3 * (w - pad - 10); }; Y = function (ly) { return h - pad - (ly + 1) / 8 * (h - pad - 10); };
      [[2, '#5EEAD4', 'A = 4πr²'], [3, '#FBBF24', 'V = 4/3·πr³']].forEach(function (L) {
        ctx.strokeStyle = L[1]; ctx.lineWidth = 2.5; ctx.beginPath();
        for (var lr = -1; lr <= 2.001; lr += 0.05) { var r = Math.pow(10, lr), val = L[0] === 2 ? 4 * Math.PI * r * r : 4 / 3 * Math.PI * r * r * r; var ly = Math.log10(val); lr === -1 ? ctx.moveTo(X(lr), Y(ly)) : ctx.lineTo(X(lr), Y(ly)); }
        ctx.stroke(); ctx.fillStyle = L[1]; ctx.fillText(L[2] + ' (slope ' + L[0] + ')', pad + 6, L[0] === 2 ? 18 : 32);
      });
      var lrH = Math.log10(st.pow); hx = X(lrH); hy = Y(Math.log10(4 / 3 * Math.PI * Math.pow(st.pow, 3)));
      ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(hx, 8); ctx.lineTo(hx, h - pad); ctx.stroke(); ctx.setLineDash([]);
      var A = 4 * Math.PI * st.pow * st.pow, V = A * st.pow / 3;
      read.innerHTML = tex('r = ' + fmt(st.pow, 2) + '\\,\\mu m:\\; A = ' + fmt(A, 1) + '\\,\\mu m^2,\\; V = ' + fmt(V, 1) + '\\,\\mu m^3,\\; A/V = 3/r = ' + fmt(3 / st.pow, 3) + '\\,\\mu m^{-1}');
    } else {
      X = function (lx) { return pad + (lx + 6) / 4 * (w - pad - 10); }; Y = function (lt) { return h - pad - (lt + 4) / 10 * (h - pad - 10); };
      ctx.strokeStyle = '#5EEAD4'; ctx.lineWidth = 2.5; ctx.beginPath();
      for (var lx = -6; lx <= -1.999; lx += 0.05) { var xm = Math.pow(10, lx), t = xm * xm / 2e-9; lx === -6 ? ctx.moveTo(X(lx), Y(Math.log10(t))) : ctx.lineTo(X(lx), Y(Math.log10(t))); }
      ctx.stroke(); ctx.fillStyle = '#9fc7c0'; ctx.fillText('1 µm', X(-6), h - 12); ctx.fillText('1 mm', X(-3) - 12, h - 12); ctx.fillText('1 cm', X(-2) - 30, h - 12);
      var xmH = st.diff * 1e-6, tH = xmH * xmH / 2e-9; hx = X(Math.log10(xmH)); hy = Y(Math.log10(tH));
      read.innerHTML = tex('x = ' + fmt(st.diff, 1) + '\\,\\mu m \\Rightarrow t = \\frac{x^2}{2D} \\approx \\text{' + human(tH) + '};\\quad x = \\sqrt{2Dt}');
    }
    ctx.fillStyle = '#D97706'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(hx, hy, 11, 0, 7); ctx.fill(); ctx.stroke();
    cap.textContent = TOOLS[k].cap;
    cv._map = { pad: pad, w: w, h: h };
  }
  function setFromX(px) {
    var m = cv._map, f = Math.max(0, Math.min(1, (px - m.pad) / (m.w - m.pad - 10)));
    if (current === 'exp') st.exp = Math.round((f * 6 - 3) * 100) / 100;
    else if (current === 'log') st.log = Math.round(f * 140) / 10;
    else if (current === 'pow') st.pow = Math.pow(10, f * 3 - 1);
    else st.diff = Math.pow(10, f * 4);
    draw();
  }
  function build() {
    drawer = document.createElement('div'); drawer.className = 'fx-drawer'; drawer.setAttribute('role', 'dialog'); drawer.setAttribute('aria-label', 'Visual math tools');
    drawer.innerHTML = '<div class="fx-bar" data-drag><b>ƒ · MATH TOOLS</b><button type="button" aria-label="Close math tools" data-x>✕</button></div><div class="fx-tabs"></div><div class="fx-body"><canvas width="360" height="200" aria-label="Interactive graph: drag the orange handle"></canvas><div class="fx-read"></div><div class="fx-cap"></div></div>';
    document.body.appendChild(drawer);
    var tabs = drawer.querySelector('.fx-tabs');
    Object.keys(TOOLS).forEach(function (k) { var b = document.createElement('button'); b.type = 'button'; b.textContent = TOOLS[k].label; b.setAttribute('data-tool', k); b.onclick = function () { select(k); }; tabs.appendChild(b); });
    cv = drawer.querySelector('canvas'); ctx = cv.getContext('2d'); read = drawer.querySelector('.fx-read'); cap = drawer.querySelector('.fx-cap');
    drawer.querySelector('[data-x]').onclick = close;
    var dragging = false;
    cv.addEventListener('pointerdown', function (e) { dragging = true; cv.setPointerCapture(e.pointerId); setFromX(e.offsetX); });
    cv.addEventListener('pointermove', function (e) { if (dragging) setFromX(e.offsetX); });
    cv.addEventListener('pointerup', function () { dragging = false; });
    cv.addEventListener('pointercancel', function () { dragging = false; });
    var bar = drawer.querySelector('.fx-bar'), sx = 0, sy = 0, ox = 0, oy = 0, moving = false;
    bar.addEventListener('pointerdown', function (e) { if (e.target.closest('button')) return; moving = true; bar.setPointerCapture(e.pointerId); var r = drawer.getBoundingClientRect(); sx = e.clientX; sy = e.clientY; ox = r.left; oy = r.top; });
    bar.addEventListener('pointermove', function (e) {
      if (!moving) return; var nx = ox + e.clientX - sx, ny = oy + e.clientY - sy, r = drawer.getBoundingClientRect();
      nx = Math.max(0, Math.min(window.innerWidth - r.width, nx)); ny = Math.max(0, Math.min(window.innerHeight - 60, ny));
      drawer.style.left = nx + 'px'; drawer.style.top = ny + 'px'; drawer.style.right = 'auto';
    });
    bar.addEventListener('pointerup', function () { moving = false; });
    window.addEventListener('resize', function () { if (drawer && !drawer.hidden) draw(); });
  }
  function select(k) { current = k; drawer.querySelectorAll('.fx-tabs button').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-tool') === k ? 'true' : 'false'); }); draw(); }
  function open(k) { if (!drawer) build(); drawer.hidden = false; select(k || current); }
  function close() { if (drawer) drawer.hidden = true; }
  function toggle(k) { if (drawer && !drawer.hidden && (!k || k === current)) close(); else open(k); }
  function fxButton(k) { var b = document.createElement('button'); b.type = 'button'; b.className = 'fx-btn'; b.textContent = 'ƒ'; b.title = 'Math tools'; b.setAttribute('aria-label', 'Open math tools'); b.onclick = function () { toggle(k); }; return b; }
  window.KIA_DECK = { cards: D.cards, byId: byId, renderCard: renderCard, modeToggle: modeToggle, esc: esc, scramble: scramble,
    tools: { open: open, close: close, toggle: toggle, button: fxButton, state: function () { return { open: !!(drawer && !drawer.hidden), tool: current, values: st }; }, set: function (k, v) { st[k] = v; if (drawer && !drawer.hidden) draw(); } } };
})();
