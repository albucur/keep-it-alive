/* Keep It Alive · shell.js · fixed 1180×820 stage, top bar, control strip, Lab Board, Measures, player name, back trail */
(function () {
  'use strict';
  var doc = document, html = doc.documentElement, W = window;
  var ROOT = html.getAttribute('data-root') || '';
  var BUILD = 'v2.1';
  function $(s, r) { return (r || doc).querySelector(s); }
  function el(t, c, h) { var e = doc.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function ss(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) { return null; } }

  /* ---------- player name ---------- */
  function cleanName(s) { return String(s || '').replace(/[<>&"{}\\]/g, '').trim().slice(0, 14); }
  function player() { return cleanName(ls('kia.player')) || 'Avi'; }
  function fill(s) { return String(s).indexOf('{P}') < 0 ? s : String(s).split('{P}').join(player()); }

  /* ---------- Measures (units) ---------- */
  var MEASURES = {
    'µm': ['micrometre', 'length', 'One millionth of a metre.', 'A typical animal cell is 10 to 30 µm across.'],
    'µm²': ['square micrometre', 'area', 'A square 1 µm on each side.', 'A cell 10 µm wide has about 300 µm² of skin.'],
    'µm³': ['cubic micrometre', 'volume', 'A cube 1 µm on each side. 1 µm³ = 1 fL.', 'A red blood cell holds about 90 µm³.'],
    'nm': ['nanometre', 'length', 'One billionth of a metre.', 'A lipid wall is about 4 to 5 nm thick.'],
    'nm²': ['square nanometre', 'area', 'A square 1 nm on each side.', 'One lipid head covers roughly 0.5 to 0.9 nm².'],
    'nm³': ['cubic nanometre', 'volume', 'A cube 1 nm on each side.', 'One lipid tail takes up less than half of this.'],
    'mm': ['millimetre', 'length', 'One thousandth of a metre.', 'A grain of sand is about 0.5 mm.'],
    'cm': ['centimetre', 'length', 'One hundredth of a metre.', 'A hockey puck is 7.6 cm across.'],
    'kPa': ['kilopascal', 'pressure', 'A thousand newtons on every thousand square metres.', 'Air at sea level presses with about 101 kPa.'],
    'atm': ['atmosphere', 'pressure', '101,325 Pa: ordinary air pressure.', 'Every 10 m of water adds about one more.'],
    'mOsm/L': ['milliosmoles per litre', 'dissolved particles', 'Thousandths of a mole of particles in each litre.', 'Your blood sits near 300 mOsm/L.'],
    'osmol/L': ['osmoles per litre', 'dissolved particles', 'Moles of dissolved particles in each litre.', 'Seawater is about 1 osmol/L.'],
    'fL': ['femtolitre', 'volume', '10⁻¹⁵ litre, the same as 1 µm³.', 'A red blood cell holds about 90 fL.'],
    '°C': ['degree Celsius', 'temperature', 'Water freezes at 0 and boils at 100 at sea level.', 'Your body runs at about 37 °C.']
  };
  var UNIT_RE = /(\d[\d.,]*(?:\s?×\s?10[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)?[\s\u00a0]?)(µm³|µm²|µm|nm²|nm³|nm|mm|cm|kPa|atm|mOsm\/L|osmol\/L|fL|°C)(?![A-Za-z²³\/])/g;
  var PROSE = '.cap-n,.cap-s,p,li,dd,.lc-plain,.lc-eqp,.q-text,.m-goal';
  var SKIP = 'button,a,summary,label,.katex,select,option,input,textarea,canvas,svg,script,style,.unit,.sh-nom';

  function textPass(root) {
    if (!root) return;
    var w = doc.createTreeWalker(root, NodeFilter.SHOW_TEXT), n, list = [];
    if (root.nodeType === 3) list.push(root); else while ((n = w.nextNode())) list.push(n);
    list.forEach(function (t) {
      var p = t.parentElement; if (!p || /^(SCRIPT|STYLE|TEXTAREA)$/.test(p.tagName)) return;
      if (t.nodeValue.indexOf('{P}') >= 0) t.nodeValue = fill(t.nodeValue);
      if (!p.closest(PROSE) || p.closest(SKIP)) return;
      var s = t.nodeValue; UNIT_RE.lastIndex = 0; if (!UNIT_RE.test(s)) return;
      UNIT_RE.lastIndex = 0; var f = doc.createDocumentFragment(), last = 0, m;
      while ((m = UNIT_RE.exec(s))) {
        var at = m.index + m[1].length;
        f.appendChild(doc.createTextNode(s.slice(last, at)));
        var u = el('span', 'unit'); u.textContent = m[2]; u.setAttribute('role', 'button'); u.tabIndex = 0; u.setAttribute('aria-label', 'Measure: ' + MEASURES[m[2]][0]); f.appendChild(u);
        last = at + m[2].length;
      }
      f.appendChild(doc.createTextNode(s.slice(last))); t.parentNode.replaceChild(f, t);
    });
    var scope = root.nodeType === 1 ? root : root.parentElement; if (!scope) return;
    [scope].concat([].slice.call(scope.querySelectorAll('[alt],[aria-label],[title]'))).forEach(function (e) {
      ['alt', 'aria-label', 'title'].forEach(function (a) { var v = e.getAttribute && e.getAttribute(a); if (v && v.indexOf('{P}') >= 0) e.setAttribute(a, fill(v)); });
    });
  }

  /* ---------- 16 px floor for canvas and SVG lettering (measured in rendered pixels) ---------- */
  var scale = 1;
  W.__kiaCanvasMin = 999;
  (function patchCanvas() {
    var P = W.CanvasRenderingContext2D && CanvasRenderingContext2D.prototype; if (!P) return;
    var d = Object.getOwnPropertyDescriptor(P, 'font');
    Object.defineProperty(P, 'font', { configurable: true, get: d.get, set: function (v) {
      var cv = this.canvas, lw = cv._kw || (parseFloat(cv.getAttribute('width')) || 300), rw = cv.getBoundingClientRect().width;
      var ratio = rw ? rw / lw : scale;
      v = String(v).replace(/ui-monospace, Menlo, monospace|ui-monospace,\s?monospace/g, '"Plex Mono", monospace').replace(/(\d*\.?\d+)px/, function (m, n) {
        var px = Math.max(+n, Math.ceil(16 / ratio * 10) / 10); W.__kiaCanvasMin = Math.min(W.__kiaCanvasMin, px * ratio); return px + 'px';
      });
      d.set.call(this, v);
    } });
    var ft = P.fillText; P.fillText = function (s, x, y, m) {
      s = fill(s);
      try {
        var cv = this.canvas;
        var tr = this.getTransform();
        var scaleX = Math.hypot(tr.a, tr.b) || 1;
        var logicalW = cv.width / scaleX;
        var tw = this.measureText(String(s)).width;
        var align = this.textAlign || 'start';
        var left = x, right = x + tw;
        if (align === 'center') { left = x - tw / 2; right = x + tw / 2; }
        else if (align === 'right' || align === 'end') { left = x - tw; right = x; }
        var logicalRight = (tr.a * right + tr.c * y + tr.e) / scaleX;
        var logicalLeft = (tr.a * left + tr.c * y + tr.e) / scaleX;
        if (tw <= logicalW && (logicalRight > logicalW || logicalLeft < 0)) {
          if (logicalRight > logicalW) x -= (logicalRight - logicalW);
          else if (logicalLeft < 0) x -= logicalLeft;
        }
      } catch (e) { }
      return m === undefined ? ft.call(this, s, x, y) : ft.call(this, s, x, y, m);
    };
  })();
  /* v2.23: story overlay boxes — wrap or refit long lines so nothing is cut at the right edge */

  var NS='http://www.w3.org/2000/svg';
  function bb(e){ try { return e.getBBox(); } catch(x) { return null; } }
  function fitOverlaySvg(svg){
    if (svg.__orig == null) { svg.__orig = svg.innerHTML; svg.__origVB = svg.getAttribute('viewBox'); }
    else { svg.innerHTML = svg.__orig; svg.setAttribute('viewBox', svg.__origVB); }
    svg.style.maxHeight = 'none';
    svgPass(); // re-apply the 16 px floor after restoring the original markup
    var vb = svg.viewBox.baseVal, L = vb.x + 12, R = vb.x + vb.width - 12;
    var kids = [].slice.call(svg.children);
    var texts = kids.filter(function(e){ return e.tagName === 'text'; });
    var shapes = kids.filter(function(e){ return e.tagName !== 'text'; });
    var outer = shapes.filter(function(e){ return e.tagName === 'rect'; }).sort(function(a,b){ return bb(b).width*bb(b).height - bb(a).width*bb(a).height; })[0];
    var inner = shapes.filter(function(e){ return e !== outer; });
    function ext(t){ var b = bb(t); return b ? [b.x, b.x + b.width] : [0,0]; }
    function over(t){ var e = ext(t); return e[0] < L - 0.5 || e[1] > R + 0.5; }
    function shift(e, dx, dy){
      if (e.tagName === 'text') { e.setAttribute('x', parseFloat(e.getAttribute('x') || 0) + dx); e.setAttribute('y', parseFloat(e.getAttribute('y') || 0) + dy);
        [].forEach.call(e.querySelectorAll('tspan[x]'), function(s){ s.setAttribute('x', parseFloat(s.getAttribute('x')) + dx); }); return; }
      var tr = e.getAttribute('transform') || '';
      e.setAttribute('transform', 'translate(' + dx + ' ' + dy + ') ' + tr);
    }
    function rowMates(t){ var b = bb(t); var out = []; kids.forEach(function(o){ if (o === t || o === outer || o.tagName !== 'text') return; var ob = bb(o); if (!ob) return; if (ob.y < b.y + b.height - 2 && ob.y + ob.height > b.y + 2 && ob.x >= b.x + b.width - 1) out.push(o); }); return out; }
    function sideBySide(t){ var b = bb(t); var left = false; kids.forEach(function(o){ if (o === t || o === outer || o.tagName !== 'text') return; var ob = bb(o); if (!ob) return; if (ob.y < b.y + b.height - 2 && ob.y + ob.height > b.y + 2 && ob.x + ob.width <= b.x + 1) left = true; }); return left || rowMates(t).length > 0; }
    function stackRow(t){
      // t is the right-hand text of a side-by-side row: move it (and its marker shape) onto a new row below
      var b = bb(t); var ty = parseFloat(t.getAttribute('y') || 0);
      var rowTexts = texts.filter(function(o){ var ob = bb(o); return ob.y < b.y + b.height - 2 && ob.y + ob.height > b.y + 2; });
      var leftMost = Math.min.apply(null, rowTexts.map(function(o){ return bb(o).x; }));
      var marker = null;
      inner.forEach(function(s){ var sb = bb(s); if (sb.y < b.y + b.height && sb.y + sb.height > b.y && sb.x + sb.width <= b.x + 1 && sb.x + sb.width > b.x - 40) marker = s; });
      var markerLeft = marker ? bb(marker).x : b.x;
      var leftMarker = null;
      inner.forEach(function(s){ var sb = bb(s); if (sb.y < b.y + b.height && sb.y + sb.height > b.y && sb.x + sb.width <= leftMost + 1 && sb.x + sb.width > leftMost - 40) leftMarker = s; });
      var targetLeft = leftMarker ? bb(leftMarker).x : leftMost;
      var dx = targetLeft - markerLeft;
      var lh = Math.max(b.height * 1.15, 24);
      var extra = lh + 6;
      shift(t, dx, extra); if (marker) shift(marker, dx, extra);
      var bottom = b.y + b.height;
      kids.forEach(function(o){ if (o === t || o === marker || o === outer) return;
        if (o.tagName === 'text') { if (parseFloat(o.getAttribute('y') || 0) > ty + 1) shift(o, 0, extra); return; }
        var ob = bb(o); if (ob && ob.y > bottom - 2) shift(o, 0, extra); });
      outer.setAttribute('height', parseFloat(outer.getAttribute('height')) + extra);
      svg.setAttribute('viewBox', vb.x + ' ' + vb.y + ' ' + vb.width + ' ' + (vb.height + extra));
    }
    var guard = 0, changed = true;
    while (changed && guard++ < 60) {
      changed = false;
      // 1) horizontal: move left if the line has room on its left and nothing sits to its left on the same rows
      texts.forEach(function(t){
        if (!over(t)) return;
        var e = ext(t), b = bb(t);
        var dx = 0;
        if (e[1] > R) dx = R - e[1];
        if (e[0] + dx < L) return; // too wide: needs wrap
        var top = b.y, bot = b.y + b.height;
        var blocked = false;
        kids.forEach(function(o){ if (o === t || o === outer) return; var ob = bb(o); if (!ob) return;
          if (ob.y < bot - 2 && ob.y + ob.height > top + 2 && ob.x + ob.width <= e[0] + 1 && ob.x + ob.width > e[0] + dx - 6) blocked = true; });
        if (blocked) return;
        shift(t, dx, 0); changed = true;
      });
      // 1b) side-by-side rows: stack the right-hand item below
      texts.slice().forEach(function(t){ if (over(t) && sideBySide(t) && rowMates(t).length === 0) { stackRow(t); changed = true; texts = [].slice.call(svg.querySelectorAll('text')); kids = [].slice.call(svg.children); inner = kids.filter(function(e){ return e.tagName !== 'text' && e !== outer; }); } });
      // 2) wrap lines that are still too wide
      texts.slice().forEach(function(t){
        if (!over(t)) return;
        if ((t.getAttribute('text-anchor') || 'start') !== 'start') return;
        if (sideBySide(t)) return;
        var b = bb(t), x0 = parseFloat(t.getAttribute('x') || 0);
        var avail = R - x0;
        var words = t.textContent.split(/(\s+)/);
        var lines = [], cur = '';
        function widthOf(s){ var old = t.textContent; t.textContent = s; var w = bb(t).width; t.textContent = old; return w; }
        for (var i = 0; i < words.length; i++) {
          var w = words[i]; if (!w) continue;
          var trial = cur ? cur + (/^\s+$/.test(w) ? w : (/\s$/.test(cur) ? '' : ' ') + w) : w.replace(/^\s+/, '');
          if (/^\s+$/.test(w)) { cur = trial; continue; }
          if (cur && widthOf(trial.replace(/\s+$/, '')) > avail) { lines.push(cur.replace(/\s+$/, '')); cur = w; }
          else cur = trial;
        }
        if (cur.trim()) lines.push(cur.replace(/\s+$/, ''));
        if (lines.length < 2) return;
        var fs = parseFloat(getComputedStyle(t).fontSize) || 16;
        var lh = Math.max(fs * 1.25, b.height * 0.95);
        var extra = lh * (lines.length - 1);
        var y0 = parseFloat(t.getAttribute('y') || 0);
        t.textContent = '';
        lines.forEach(function(ln, k){ var ts = document.createElementNS(NS, 'tspan'); ts.setAttribute('x', x0); ts.setAttribute('dy', k === 0 ? 0 : lh); ts.textContent = ln; t.appendChild(ts); });
        // push down everything below this line
        var ty = parseFloat(t.getAttribute('y') || 0);
        var belowTexts = texts.filter(function(o){ return o !== t && parseFloat(o.getAttribute('y') || 0) > ty + 1; });
        var nextY = Math.min.apply(null, belowTexts.map(function(o){ return parseFloat(o.getAttribute('y')); }).concat([1e9]));
        kids.forEach(function(o){
          if (o === t || o === outer) return;
          if (o.tagName === 'text') { if (parseFloat(o.getAttribute('y') || 0) > ty + 1) shift(o, 0, extra); return; }
          var ob = bb(o); if (!ob) return;
          if (ob.y + ob.height / 2 > ty && ob.y < nextY + 40 && nextY < 1e9) shift(o, 0, extra);
          else if (nextY === 1e9 && ob.y > ty) shift(o, 0, extra);
        });
        var oh = parseFloat(outer.getAttribute('height')); outer.setAttribute('height', oh + extra);
        var H = vb.height + extra; svg.setAttribute('viewBox', vb.x + ' ' + vb.y + ' ' + vb.width + ' ' + H);
        texts = [].slice.call(svg.querySelectorAll('text'));
        kids = [].slice.call(svg.children);
        changed = true;
      });
    }
    svg.setAttribute('data-fit', guard);
  }
  var fitting = false;
  function fitOverlays(){
    if (fitting) return;
    fitting = true;
    try { fitOverlaysNow(); } finally { fitting = false; }
  }
  function fitOverlaysNow(){
    [].forEach.call(doc.querySelectorAll('.story-overlay svg'), function(svg){
      if (svg.hasAttribute('data-nofit')) return; // structured diagrams are hand-laid-out in their source
      var w = svg.getBoundingClientRect().width; if (!w) return;
      var fs = [].map.call(svg.querySelectorAll('text'), function(t){ return t.style.fontSize; }).join(',');
      var sig = Math.round(w) + '|' + fs + '|' + (doc.fonts ? doc.fonts.status : '');
      if (svg.__fitSig === sig && svg.getAttribute('data-fit')) return;
      try { fitOverlaySvg(svg); } catch (e) { W.__fitErr = String(e && e.stack || e); }
      // font boost may change after restore; boost this overlay, then refit once if sizes changed
      svgPass();
      var fs2 = [].map.call(svg.querySelectorAll('text'), function(t){ return t.style.fontSize; }).join(',');
      if (fs2 !== fs) { fitOverlaySvg(svg); svgPass(); fs2 = [].map.call(svg.querySelectorAll('text'), function(t){ return t.style.fontSize; }).join(','); }
      svg.__fitSig = Math.round(svg.getBoundingClientRect().width) + '|' + fs2 + '|' + (doc.fonts ? doc.fonts.status : '');
    });
  }

  function svgPass() {
    [].forEach.call(doc.querySelectorAll('svg text'), function (t) {
      if (t.closest('.katex')) return;
      var m = t.getScreenCTM && t.getScreenCTM(); if (!m) return; var k = Math.hypot(m.a, m.b); if (!k) return;
      if (parseFloat(getComputedStyle(t).fontSize) * k < 15.99) t.style.fontSize = (16.05 / k) + 'px';
    });
    fitOverlays(); // v2.23: after the font boost, wrap/refit story overlay lines that would be cut off
  }

  /* ---------- pop-up standard ---------- */
  function popup(o) {
    var ov = el('div', 'kia-modal sh-pop'); ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', fill(o.title));
    var box = el('div', 'kia-modal-box'); ov.appendChild(box);
    box.innerHTML = '<button type="button" class="sh-close" data-x>✕ CLOSE</button><div class="sh-kicker">' + (o.kicker || '') + '</div><h2>' + o.title + '</h2><div class="sh-pop-body">' + (o.html || '') + '</div>';
    function close() { ov.remove(); doc.removeEventListener('keydown', key); }
    function key(e) { if (e.key === 'Escape') close(); }
    ov.addEventListener('click', function (e) { if (e.target === ov || e.target.closest('[data-x]')) close(); });
    doc.addEventListener('keydown', key); doc.body.appendChild(ov); textPass(ov);
    return { el: ov, body: box.querySelector('.sh-pop-body'), close: close };
  }
  function measure(sym) {
    var m = MEASURES[sym]; if (!m) return;
    popup({ kicker: 'MEASURE · ' + m[1].toUpperCase(), title: '<span class="sh-nom">' + sym + '</span> · ' + m[0], html: '<p class="sh-nom">' + m[2] + '</p><p class="sh-nom sh-muted">Feel for size: ' + m[3] + '</p>' });
  }
  doc.addEventListener('click', function (e) { var u = e.target.closest && e.target.closest('.unit'); if (u) { e.preventDefault(); e.stopPropagation(); measure(u.textContent); } }, true);
  doc.addEventListener('keydown', function (e) {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('unit')) { e.preventDefault(); measure(e.target.textContent); }
    if (e.key === 'Escape') { var x = [].slice.call(doc.querySelectorAll('.kia-modal:not(.sh-pop) [data-x]')).pop(); if (x) x.click(); }
  });
  doc.addEventListener('click', function (e) { if (e.target.classList && e.target.classList.contains('kia-modal') && !e.target.classList.contains('sh-pop')) { var x = e.target.querySelector('[data-x]'); if (x) x.click(); } });

  /* ---------- sound ---------- */
  var ac = null;
  function soundOn() { return ls('kia.sound') !== 'off'; }
  function tick() {
    if (!soundOn()) return;
    try { ac = ac || new (W.AudioContext || W.webkitAudioContext)(); var o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = 660; g.gain.setValueAtTime(0.025, ac.currentTime); g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.06); o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + 0.07); } catch (e) { }
  }
  doc.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('button,.btn,[role=tab]')) tick(); }, true);

  /* ---------- scroll panels with ▲ and ▼ MORE ---------- */
  var scrollers = [];
  function scroller(box) {
    if (!box || box._sc) return; box._sc = true;
    var wrap = el('div', 'sc-wrap'); box.parentNode.insertBefore(wrap, box); wrap.appendChild(box); box.classList.add('sc-box');
    var up = el('button', 'sc-btn sc-up', '▲'), dn = el('button', 'sc-btn sc-dn', '▼ MORE'); up.type = dn.type = 'button'; up.setAttribute('aria-label', 'Scroll up'); wrap.appendChild(up); wrap.appendChild(dn);
    up.onclick = function () { box.scrollBy({ top: -box.clientHeight * 0.7, behavior: 'smooth' }); };
    dn.onclick = function () { box.scrollBy({ top: box.clientHeight * 0.7, behavior: 'smooth' }); };
    box.addEventListener('scroll', arrows); scrollers.push({ box: box, wrap: wrap, up: up, dn: dn }); arrows();
  }
  function arrows() {
    scrollers.forEach(function (s) {
      var more = s.box.scrollHeight - s.box.clientHeight - s.box.scrollTop > 4, less = s.box.scrollTop > 4;
      if (s.up.hidden === less) s.up.hidden = !less; if (s.dn.hidden === more) s.dn.hidden = !more;
      s.wrap.classList.toggle('more', more);
    });
  }
  function top() { [].forEach.call(doc.querySelectorAll('.sc-box'), function (b) { b.scrollTop = 0; }); }

  /* ---------- stage fit ---------- */
  var stage, bannerH = -1;
  function fit() {
    if (!stage) return;
    var vv = W.visualViewport;
    var vw = Math.floor((vv && vv.width) || W.innerWidth), vh = Math.floor((vv && vv.height) || W.innerHeight);
    var ox = vv ? vv.offsetLeft : 0, oy = vv ? vv.offsetTop : 0;
    bannerH = 0;
    var portrait = vh > vw, sw, sh;
    if (portrait) { scale = 1; sw = vw; sh = vh; }
    else { scale = Math.min(vw / 1180, vh / 820); sw = Math.min(1310, Math.max(1180, vw / scale)); sh = Math.min(900, Math.max(820, vh / scale)); }
    stage.classList.toggle('portrait', portrait);
    stage.style.width = sw + 'px'; stage.style.height = sh + 'px';
    stage.style.transform = scale === 1 ? 'none' : 'scale(' + scale + ')';
    var x = ox + Math.max(0, (vw - sw * scale) / 2), y = oy + Math.max(0, (vh - sh * scale) / 2);
    stage.style.left = x + 'px'; stage.style.top = y + 'px';
    html.style.setProperty('--top-h', (y + 64 * scale) + 'px');
    html.style.setProperty('--bot-y', (y + (sh - 64) * scale) + 'px');
    stage.style.setProperty('--tap', Math.max(48, Math.ceil(44.4 / Math.min(1, scale))) + 'px');
    stage.style.setProperty('--fs-min', (Math.ceil(16 / Math.min(1, scale) * 10) / 10) + 'px');
    W.__kiaScale = scale;
    arrows(); svgPass();
  }

  /* ---------- back trail ---------- */
  function hereLabel() {
    var p = location.pathname;
    var m = /ch1\/f(\d)\//.exec(p); if (m) return 'SHIFT ' + m[1];
    var m2 = /ch2\/g(\d)\//.exec(p); if (m2) return 'SHIFT ' + m2[1]; if (/ch2\/(index\.html)?$/.test(p)) return 'CHAPTER II';
    var m3 = /ch3\/h(\d)\//.exec(p); if (m3) return 'SHIFT ' + m3[1]; if (/ch3\/(index\.html)?$/.test(p)) return 'CHAPTER III';
    if (/ride\.html/.test(p)) return 'MIRA ASKS'; if (/ch1\/(index\.html)?$/.test(p)) return 'CHAPTER I';
    if (/deck\//.test(p)) return 'LIFE CODE'; if (/archive\//.test(p)) return 'SPECIMEN DRAWER';
    if (/toys\.html/.test(p)) return 'WET LABS'; if (/checkrides\.html/.test(p)) return 'MIRA ASKS';
    return 'THE TANK';
  }
  function isHub() { return !!(doc.body && doc.body.classList.contains('hub-page')); }
  function trail() {
    var t; try { t = JSON.parse(ss('kia.trail') || '[]'); } catch (e) { t = []; }
    var cur = { p: location.pathname, u: location.pathname + location.search + location.hash, l: hereLabel() };
    if (isHub()) t = [cur];
    else { var i = t.map(function (x) { return x.p; }).lastIndexOf(cur.p); if (i >= 0) t = t.slice(0, i); t.push(cur); }
    ss('kia.trail', JSON.stringify(t.slice(-12)));
    return t;
  }

  /* ---------- shell DOM ---------- */
  var ui = {};
  function build() {
    var body = doc.body, main = $('main'); if (!main) return;
    var tb = $('.topbar .tb-title'), kicker = 'TIDEWELL BIODOME', title = 'THE TANK';
    if (tb) { var sm = $('small', tb); if (sm) { kicker = sm.textContent; sm.remove(); } title = tb.textContent.trim(); }
    var hdr = $('.topbar'), tabs = $('.ltabs'), at = $('.apptabs');
    stage = el('div', 'stage'); stage.id = 'stage';
    var head = el('header', 'sh-top', '<span class="led" aria-hidden="true"></span><div class="sh-titles"><div class="sh-kicker"></div><div class="sh-title"></div></div><div class="sh-steps" aria-live="polite"></div><div class="sh-mira"><span class="led rose" aria-hidden="true"></span>MIRA</div><nav class="sh-ctrl" aria-label="Controls"></nav>');
    $('.sh-kicker', head).textContent = fill(kicker); $('.sh-title', head).textContent = fill(title);
    var mid = el('div', 'sh-body'), bot = el('footer', 'sh-bot', '<button type="button" class="sh-back">◂ BACK</button><div class="board" role="status"><svg class="go" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="none" stroke="#f2b84b" stroke-opacity=".45" stroke-width="2"/><circle cx="20" cy="20" r="13" fill="#f2b84b"/><path d="M16 13.5 27 20 16 26.5Z" fill="#081318"/></svg><span class="board-t"></span></div>');
    stage.appendChild(head); stage.appendChild(mid); stage.appendChild(bot);
    body.insertBefore(stage, body.firstChild);
    if (tabs) mid.appendChild(tabs);
    mid.appendChild(main);
    if (hdr) hdr.remove(); if (at) at.remove();
    body.classList.add('shelled');

    var t = trail(), ctrl = $('.sh-ctrl', head);
    var back = el('button', 'sh-btn c-back', '◂ BACK'); back.type = 'button';
    if (t.length > 1) { var prev = t[t.length - 2]; back.setAttribute('aria-label', 'Back to ' + prev.l); back.title = 'Back to ' + prev.l; back.onclick = function () { location.href = prev.u; }; ctrl.appendChild(back); }
    var tank = el('a', 'sh-btn c-tank', '◂ THE TANK'); tank.href = ROOT + 'index.html'; ctrl.appendChild(tank);
    var snd = el('button', 'sh-btn c-snd'); snd.type = 'button';
    function sndDraw() { snd.textContent = soundOn() ? '♪ ON' : '♪ OFF'; snd.setAttribute('aria-pressed', soundOn()); snd.setAttribute('aria-label', 'Sound ' + (soundOn() ? 'on' : 'off')); }
    snd.onclick = function () { ls('kia.sound', soundOn() ? 'off' : 'on'); sndDraw(); }; sndDraw(); ctrl.appendChild(snd);
    var test = el('button', 'sh-btn c-test'), md = ss('kia.mode');
    if (md) { test.textContent = md === 'prof' ? 'PROF ON' : 'DEMO ON'; test.classList.add('on'); test.setAttribute('aria-pressed', 'true'); }
    else test.textContent = 'TEST';
    test.setAttribute('aria-label', md ? 'Leave ' + (md === 'prof' ? 'professor' : 'demo') + ' mode' : 'Demo / test mode');
    test.onclick = function () { var A = W.KIA_ADMIN; if (!A) return; if (A.mode()) { A.setMode(''); location.reload(); } else A.prompt('demo'); };
    ctrl.appendChild(test);

    ui = { kicker: $('.sh-kicker', head), title: $('.sh-title', head), steps: $('.sh-steps', head), back: $('.sh-back', bot), board: $('.board', bot), bot: bot, text: $('.board-t', bot), main: main, prev: t.length > 1 ? t[t.length - 2] : null };
    W.addEventListener('resize', fit);
    if (W.visualViewport) { W.visualViewport.addEventListener('resize', fit); W.visualViewport.addEventListener('scroll', fit); }
    W.addEventListener('orientationchange', function () { setTimeout(fit, 60); });
    fit();
  }

  /* ---------- Lab Board: what the player should do now ---------- */
  var override = null;
  function visible(s) { var e = $(s); return !!(e && e.getClientRects().length); }
  function click(s) { return function () { var e = $(s); if (e) e.click(); }; }
  function state() {
    var up = ui.prev ? { label: '◂ ' + ui.prev.l, go: function () { location.href = ui.prev.u; } } : null;
    var o = { act: false, text: '', back: up, steps: '' };
    if (isHub()) { var nx = $('.hub-next'); o.act = !!nx; o.text = nx ? nx.getAttribute('data-board') : 'Pick a chapter or open a drawer.'; return o; }
    if (W.KIA_LESSON && W.KIACH) {
      var tab = W.KIACH.current();
      if (tab === 'story') {
        var pg = $('#story-root .pg'), m = pg && /(\d+)\s*\/\s*(\d+)/.exec(pg.textContent);
        if (m) { var i = +m[1], n = +m[2]; o.steps = i + ' OF ' + n; o.dots = [i, n]; o.act = true; o.text = i < n ? 'Read, then tap › or swipe for the next panel.' : 'Story read. Open the Wet Lab.'; if (i > 1) o.back = { label: '◂ BACK', go: click('[data-prev]') }; }
      } else if (tab === 'toy') {
        var won = $('#toy-root .win-card:not([hidden])'), mt = $('#toy-root .m-title');
        o.act = true; o.text = won ? 'It holds. Decode the LIFE CODE, or take the Field Trial.' : 'Wet Lab ' + (mt ? mt.textContent : '') + ': set it up, then run it.';
      } else if (tab === 'field') { o.act = true; o.text = $('#field-root .win-card:not([hidden])') ? 'Trial scored. Adjust and run again, or read the Mutation Log.' : 'Set up your rig, then run the Field Trial.'; }
      else if (tab === 'notes') o.text = 'Margin Notes: Discovery Stories and the notes in the margin.';
      else if (tab === 'code') o.text = 'LIFE CODE: tap a symbol or a Measure to explain it.';
      else o.text = 'Mutation Log: what changed in the Organism.';
      if (tab !== 'story') o.back = { label: '◂ STORY', go: click('#tab-story') };
      return o;
    }
    var rq = $('#ride-root');
    if (rq) {
      var q = $('.run-q', rq);
      if (q) { o.steps = q.textContent; o.act = true; o.text = visible('[data-next-q]') || visible('.q-fb [data-next]') ? 'Read Mira’s note, then tap NEXT.' : 'Answer with units, then LOCK IT IN.'; }
      else if ($('.zone-intro', rq)) { o.act = true; o.text = 'Tap BEGIN ROUNDS when you are ready.'; o.back = { label: '◂ DEPTHS', go: click('[data-zone-back]') }; }
      else if ($('.tier-grid', rq)) { o.act = true; o.text = 'MIRA ASKS: pick a depth for your rounds.'; }
      else o.text = 'Rounds complete.';
      return o;
    }
    var pg2 = doc.body.getAttribute('data-page');
    o.text = { toys: 'Pick a Wet Lab or a Field Trial. Sealed ones open in order.', checkrides: 'Choose a chapter’s rounds.', deck: 'LIFE CODE: cards are decoded as you pass each Wet Lab.', archive: 'Specimen Drawer: open a record.', record: 'Specimen record.', ch1: 'Open a Shift.', ch2: 'Open a Shift.', ch3: 'Open a Shift.', ch4: 'Open a Shift.', ch5: 'Open a Shift.', ch6: 'Open a Shift.', ch7: 'Open a Shift.', ch8: 'Open a Shift.', ch9: 'Open a Shift.', ch10: 'Open a Shift.', ch11: 'Open a Shift.', ch12: 'Open a Shift.', ch13: 'Open a Shift.', fin: 'Open a Finale Part.' }[pg2] || '';
    if (pg2 === 'ch1' || pg2 === 'ch2' || pg2 === 'ch3' || pg2 === 'ch4' || pg2 === 'ch5' || pg2 === 'ch6' || pg2 === 'ch7' || pg2 === 'ch8' || pg2 === 'ch9' || pg2 === 'ch10' || pg2 === 'ch11' || pg2 === 'ch12' || pg2 === 'ch13' || pg2 === 'fin') o.act = true;
    return o;
  }
  function refresh() {
    if (!ui.text) return;
    var o = state(); if (override) o = { act: override.act, text: override.text, back: o.back, steps: o.steps, dots: o.dots };
    var t = fill(o.text); if (ui.text.textContent !== t) ui.text.textContent = t;
    ui.board.classList.toggle('act', !!o.act);
    var h = o.dots ? '<span class="dotrow" aria-hidden="true">' + Array.apply(null, Array(o.dots[1])).map(function (_, k) { return '<i' + (k < o.dots[0] ? ' class="on"' : '') + '></i>'; }).join('') + '</span><span>' + o.steps + '</span>' : '<span>' + o.steps + '</span>';
    if (ui.steps._h !== h) { ui.steps._h = h; ui.steps.innerHTML = h; }
    ui.back.hidden = !o.back;
    if (o.back) { if (ui.back.textContent !== o.back.label) ui.back.textContent = o.back.label; ui.back.onclick = o.back.go; }
  }

  var queued = false;
  function sweep() {
    queued = false;
    [].forEach.call(doc.querySelectorAll('[data-x]:not(.sh-close)'), function (b) { b.classList.add('sh-close'); b.textContent = '✕ CLOSE'; });
    var t = $('body > .toast'); if (t && ui.bot) ui.bot.appendChild(t);
    refresh(); arrows(); svgPass();
  }
  function queue() { if (!queued) { queued = true; requestAnimationFrame(sweep); } }

  W.KIASH = { player: player, fill: fill, setPlayer: function (n) { n = cleanName(n); ls('kia.player', n || 'Avi'); }, popup: popup, scroller: scroller, top: top, refresh: queue, measure: measure, build: BUILD };

  build();
  new MutationObserver(function (list) {
    list.forEach(function (m) {
      if (m.type === 'characterData') { textPass(m.target); return; }
      [].forEach.call(m.addedNodes, function (n) { if (n.nodeType === 1 || n.nodeType === 3) textPass(n); });
    });
    queue();
  }).observe(html, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['hidden', 'aria-selected', 'class'] });
  textPass(doc.body);
  if (document.title.indexOf('{P}') >= 0) document.title = fill(document.title);
  function late() {
    var page = doc.body.getAttribute('data-page');
    if (!W.KIA_LESSON && !isHub() && ui.main) scroller(ui.main);
    textPass(doc.body); fit(); queue();
  }
  function fromBack() {
    var rl = null; try { rl = W.KIA_ADMIN && KIA_ADMIN.returnLink ? KIA_ADMIN.returnLink() : null; } catch (e) { rl = null; }
    var back = $('.sh-ctrl .c-back'); if (!rl || !back) return;
    back.setAttribute('aria-label', 'Back to ' + rl.label.replace(/^←\s*/, '')); back.title = rl.label.replace('←', 'Back to');
    back.onclick = function () { location.href = rl.href; };
    var ctrl = $('.sh-ctrl'); if (back.parentNode !== ctrl) ctrl.insertBefore(back, ctrl.firstChild);
  }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', function () { late(); fromBack(); }); else { late(); fromBack(); }
  W.addEventListener('load', function () { fit(); queue(); });
  if (doc.fonts) doc.fonts.ready.then(function () { fit(); queue(); W.dispatchEvent(new Event('kia:fonts')); });
})();
