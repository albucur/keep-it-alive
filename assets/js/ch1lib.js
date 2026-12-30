/* Keep It Alive · ch1lib.js · Chapter I lesson framework: tabs + deep links, story viewer, Toy / Field Trial shells, MUTATION LOG, win flow */
(function () {
  'use strict';
  var C = window.KIA_LESSON, K = window.KIA, A = window.KIA_ADMIN;
  var TABS = ['story', 'toy', 'code', 'field', 'notes', 'log'];
  function $(s, r) { return (r || document).querySelector(s); }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function stars(n, max) { max = max || 3; var s = '<span class="stars" aria-label="' + n + ' of ' + max + ' stars">'; for (var i = 0; i < max; i++) s += i < n ? '★' : '<span class="off">★</span>'; return s + '</span>'; }
  function toast(msg, ms) { var t = el('div', 'toast', msg); t.setAttribute('role', 'status'); document.body.appendChild(t); setTimeout(function () { t.remove(); }, ms || 3500); }
  function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  /* ---------- canvas helper: fixed logical size, CSS-scaled, DPR-sharp ---------- */
  function canvas(host, W, H, label) {
    var cv = el('canvas'); cv._kw = W; cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', label || 'Simulation'); host.appendChild(cv);
    var ctx = cv.getContext('2d');
    function fit() { var dpr = Math.min(2, window.devicePixelRatio || 1); cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    fit();
    return { cv: cv, ctx: ctx, W: W, H: H, fit: fit, pt: function (e) { var r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height }; } };
  }
  /* ---------- pointer drag-and-drop (touch-friendly, no HTML5 DnD) ---------- */
  function dragDrop(item, zones, onDrop) {
    item.classList.add('draggable-item'); item.setAttribute('data-drag', '1');
    var sx, sy, active = false;
    item.addEventListener('pointerdown', function (e) { active = true; sx = e.clientX; sy = e.clientY; item.setPointerCapture(e.pointerId); item.classList.add('dragging'); });
    item.addEventListener('pointermove', function (e) {
      if (!active) return; var k = window.__kiaScale || 1; item.style.transform = 'translate(' + (e.clientX - sx) / k + 'px,' + (e.clientY - sy) / k + 'px)';
      var z = hit(e); zones().forEach(function (zz) { zz.classList.toggle('over', zz === z); });
    });
    function hit(e) { var zs = zones(); for (var i = 0; i < zs.length; i++) { var r = zs[i].getBoundingClientRect(); if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) return zs[i]; } return null; }
    function end(e) { if (!active) return; active = false; item.classList.remove('dragging'); item.style.transform = ''; var z = hit(e); zones().forEach(function (zz) { zz.classList.remove('over'); }); if (z) onDrop(z, item); else if (Math.abs(e.clientX - sx) + Math.abs(e.clientY - sy) < 8) onDrop(null, item); }
    item.addEventListener('pointerup', end); item.addEventListener('pointercancel', function () { active = false; item.classList.remove('dragging'); item.style.transform = ''; });
  }
  /* ---------- tabs ---------- */
  var current = 'story';
  function show(tab, keepScroll) {
    if (TABS.indexOf(tab) < 0) tab = 'story';
    current = tab;
    TABS.forEach(function (t) { var s = document.getElementById(t), a = document.getElementById('tab-' + t); if (s) s.hidden = t !== tab; if (a) a.setAttribute('aria-selected', t === tab ? 'true' : 'false'); });
    if (!keepScroll && window.KIASH) KIASH.top();
    if (window.KIASH) KIASH.refresh();
    try { window.dispatchEvent(new CustomEvent('kia:tab', { detail: tab })); } catch (e) { }
  }
  function boot() {
    document.querySelectorAll('.ltabs a').forEach(function (a) {
      a.addEventListener('click', function (e) { e.preventDefault(); var t = a.getAttribute('data-tab'); history.replaceState(history.state, '', location.pathname + location.search + '#' + t); show(t); });
    });
    window.addEventListener('hashchange', function () { show(location.hash.slice(1)); });
    var rl = A.returnLink();
    /* v2.2: no in-workspace return row; the top bar's ◂ BACK / ◂ THE TANK handle it (shell.js honours ?from=). */
    if (!K.lessonOpen(C.id)) {
      var chN = C.ch || 1;
      var lkMsg = chN === 5 && !C.prev ? 'Finish Chapter IV first (all four Shifts). The Organism needs its light-catching supply before copying its recipe.' : chN === 4 && !C.prev ? 'Finish Chapter III first (all four Shifts). The Organism needs its power plant online before catching light.' : chN === 3 && !C.prev ? 'Finish Chapter II first (all four Shifts). The Organism needs water, bricks, enzymes and doors before it can run a power plant.' : chN === 2 && !C.prev ? 'Finish Chapter I first (all three Shifts). The Organism goes in order: wall, size, water, then chemistry.' : 'Finish the Shift before this one (Wet Lab) first. ' + (chN === 5 ? 'The Organism goes in order: DNA carrier, then double helix, then codon reading, then gene switches.' : chN === 4 ? 'The Organism goes in order: carbon from air, then splitting water, then building sugar, then plumbing.' : chN === 3 ? 'The Organism goes in order: slow fire, then ATP, then the proton dam, then backup power.' : chN === 2 ? 'The Organism goes in order: water, then bricks, then enzymes, then doors.' : 'The Organism goes in order: wall, then size, then water.');
      var lk = el('div', 'panel', '<h2>' + C.code + ' is still sealed</h2><p class="muted">' + lkMsg + '</p><a class="btn" href="../index.html">← CHAPTER ' + (chN === 5 ? 'V' : chN === 4 ? 'IV' : chN === 3 ? 'III' : chN === 2 ? 'II' : 'I') + '</a>');
      $('#main').insertBefore(lk, $('#story'));
    }
    var saved = A.restore((C.ch === 14 ? 'fin' : C.ch === 13 ? 'ch13' : C.ch === 12 ? 'ch12' : C.ch === 11 ? 'ch11' : C.ch === 10 ? 'ch10' : C.ch === 9 ? 'ch9' : C.ch === 8 ? 'ch8' : C.ch === 7 ? 'ch7' : C.ch === 6 ? 'ch6' : C.ch === 5 ? 'ch5' : C.ch === 4 ? 'ch4' : C.ch === 3 ? 'ch3' : C.ch === 2 ? 'ch2' : 'ch1') + C.id);
    var start = (location.hash || '').slice(1) || (saved && saved.tab ? saved.tab.slice(1) : 'story');
    show(start, true);
    KIA_DECKTAB.mount(C.id, $('#code-root'), C.cards);
    KIASH.scroller($('#code-root')); KIASH.scroller($('#log-root'));
    renderLog();
    window.addEventListener('kia:lessondone', function (e) { if (e.detail === C.id) renderLog(); });
    renderNotes();
    KIASH.scroller($('#notes-root'));
    window.addEventListener('kia:lessondone', function (e) { if (e.detail === C.id) renderNotes(); });
    document.addEventListener('keydown', function (e) { if (current === 'story' && !e.target.closest('input,textarea,select')) { if (e.key === 'ArrowRight') storyGo(1); if (e.key === 'ArrowLeft') storyGo(-1); } });
  }
  /* ---------- story ---------- */
  var SP = null, si = 0;
  function storyGo(d) { if (!SP) return; storyAt(Math.max(0, Math.min(SP.length - 1, si + d))); }
  function storyAt(i) {
    si = i; var p = SP[i], root = $('#story-root');
    var fig = $('.story-fig', root), cap = $('.story-cap', root);
    var im = $('.story-img', fig); if (!im) { fig.insertAdjacentHTML('afterbegin', '<img class="story-img" alt="" width="1024" height="768" decoding="async"><span class="chip set-tag"></span>'); im = $('.story-img', fig); }
    im.src = p.img; im.alt = p.alt; var tg = $('.set-tag', fig); tg.className = 'chip set-tag ' + (p.set === 'LAB' ? 'teal' : 'amber'); tg.textContent = p.id + ' · ' + p.set;
    var h = '';
    p.lines.forEach(function (l) {
      if (l.w === 'n') h += '<div class="cap-n">' + l.t + '</div>';
      else h += '<div class="cap-s ' + l.w + '"><b>' + l.who + (l.x ? ' · ' + l.x : '') + '</b>' + l.t + '</div>';
    });
    if (p.overlay) h = '<div class="panel story-overlay" style="margin-bottom:.65rem;padding:.6rem .75rem">' + p.overlay + '</div>' + h;
    if (i === SP.length - 1) h += '<div class="panel"><p><b>Story read.</b> Now make it happen.</p><a class="btn teal" href="#toy" data-go="toy">OPEN THE WET LAB →</a></div>';
    cap.innerHTML = h;
    var go = cap.querySelector('[data-go]'); if (go) go.onclick = function (e) { e.preventDefault(); history.replaceState(history.state, '', '#toy'); show('toy'); };
    root.querySelectorAll('.dots button').forEach(function (b, k) { b.setAttribute('aria-current', k === i ? 'true' : 'false'); if (k <= Math.max(i, K.les(C.id).story)) b.classList.add('seen'); });
    [['[data-prev]', i === 0], ['[data-next]', i === SP.length - 1]].forEach(function (q) { var b = $(q[0], root); if (!b) return; b.disabled = q[1]; b.classList.toggle('dim', q[1]); b.setAttribute('aria-disabled', q[1] ? 'true' : 'false'); });
    $('.pg', root).textContent = (i + 1) + ' / ' + SP.length;
    K.storyAt(C.id, i, SP.length);
    var cr = $('.story-crisis', root); if (cr) cr.hidden = i !== 0;
    $('.story-scroll', root).scrollTop = 0; KIASH.refresh();
    if (window.KIA_MATH) KIA_MATH.render(cap);
  }
  function mountStory(panels) {
    SP = panels; var root = $('#story-root');
    var crisis = '<div class="panel story-crisis"><span class="chip teal">' + C.code + ' · ' + C.anchor + '</span><p style="margin:.5rem 0 0"><b>Crisis:</b> ' + C.crisis + '</p></div>';
    root.innerHTML = '<div class="story"><div class="story-figcol"><figure class="story-fig"></figure><div class="story-nav"><div class="dots" role="group" aria-label="Panels"></div></div><div class="center muted pg mono"></div></div><div class="story-side"><div class="story-scroll">' + crisis + '<div class="story-cap" aria-live="polite"></div></div></div></div>';
    KIASH.scroller($('.story-scroll', root));
    var dots = $('.dots', root);
    panels.forEach(function (p, k) { var b = el('button'); b.type = 'button'; b.setAttribute('aria-label', 'Panel ' + (k + 1)); b.onclick = function () { storyAt(k); }; dots.appendChild(b); });
    var fig = $('.story-fig', root);
    fig.insertAdjacentHTML('beforeend', '<button type="button" class="sg-chev sg-prev" data-prev aria-label="Previous panel"><span aria-hidden="true">‹</span></button><button type="button" class="sg-chev sg-next" data-next aria-label="Next panel"><span aria-hidden="true">›</span></button>');
    $('[data-prev]', fig).onclick = function () { storyGo(-1); }; $('[data-next]', fig).onclick = function () { storyGo(1); };
    var x0 = null, y0 = null, pid = null;
    fig.style.touchAction = 'pan-y';
    fig.addEventListener('pointerdown', function (e) { if (e.target.closest('.sg-chev')) { x0 = null; return; } x0 = e.clientX; y0 = e.clientY; pid = e.pointerId;  });
    fig.addEventListener('pointerup', function (e) {
      if (x0 == null || e.pointerId !== pid) return;
      var dx = e.clientX - x0, dy = e.clientY - y0; x0 = null; pid = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) { storyGo(dx < 0 ? 1 : -1); }
    });
    fig.addEventListener('pointercancel', function () { x0 = null; pid = null; });
    fig.addEventListener('dragstart', function (e) { e.preventDefault(); });
    storyAt(0);
  }
  function fitStory() { }
  /* ---------- Toy shell (v2.2 layout) ----------
     Right column: lab header (title + ? BRIEFING popover) and the live controls only, actions docked at the bottom.
     Left column: live canvas, a slim mission bar (pills + crisp one-line goal), the one-line console.
     The briefing opens in a popover; the long "what if it fails" explanation lives inside the briefing. */
  function shortGoal(g) {
    var t = String(g || '');
    t = t.replace(/\s*(Expected discovery:|Pass:|Mira:|Par:|Copy:|Video-game framing)[\s\S]*$/, '');
    t = t.replace(/\s*Pumps needed[\s\S]*$/, '').replace(/\s*Π\s*=[\s\S]*$/, '');
    return t.trim();
  }
  function toyShell(o) {
    var T = C.toy, root = $('#toy-root');
    root.innerHTML = '';
    root.classList.add('wetlab');
    var two = el('div', 'two'), left = el('div', 'col-l'), right = el('div', 'col-r'), side = el('div', 'side'); two.appendChild(left); two.appendChild(right); right.appendChild(side); root.appendChild(two);
    var stage = el('div', 'toy-stage'); left.appendChild(stage);
    var ctrl = el('div', 'toy-ctrl'); side.appendChild(ctrl);
    KIASH.scroller(side);
    var ms = el('div', 'mission-bar');
    ms.innerHTML = '<div class="missions" role="group" aria-label="Missions"></div><button type="button" class="btn ghost wl-info" aria-haspopup="dialog" aria-label="Show this mission\'s goal">i GOAL</button><span class="wl-sr m-title"></span><span class="wl-sr goal m-goal"></span>';
    left.appendChild(ms);
    var bb = el('button', 'btn ghost wl-brief', '? BRIEFING'); bb.type = 'button'; bb.setAttribute('aria-haspopup', 'dialog');
    bb.onclick = function () {
      KIASH.popup({ kicker: 'WET LAB · ' + C.code, title: T.name, html: '<p><b>Goal.</b> ' + T.goal + '</p><p><b>Fail.</b> ' + T.fail + '</p><p><b>Controls.</b> ' + T.controls + '</p><p><b>Rules.</b> ' + T.constraints + '</p><p><b>Stars.</b> ' + T.par + '</p><p><b>What if it fails? ' + T.breakrule.name + '.</b> ' + T.breakrule.what + '</p>' });
    };
    ms.appendChild(bb);
    var mb = $('.missions', ms), refs = { root: root, stage: stage, ctrl: ctrl, missionBtns: {} };
    T.missions.forEach(function (m) {
      var b = el('button', '', m.label); b.type = 'button'; b.setAttribute('data-mission', m.id);
      if (K.les(C.id).toy.m[m.id]) b.classList.add('passed');
      b.onclick = function () { var again = refs.mission === m.id; pick(m.id); if (again) showGoal(); }; mb.appendChild(b); refs.missionBtns[m.id] = b;
    });
    var controls = el('div', 'panel wl-controls'); ctrl.appendChild(controls); refs.controls = controls;
    var cons = el('div', 'console', '&gt; ready.'); cons.setAttribute('aria-live', 'polite'); left.appendChild(cons);
    var sw = el('label', 'switch wl-break', '<input type="checkbox" data-break> <span>WHAT IF IT FAILS? ' + T.breakrule.name + '</span>');
    ctrl.appendChild(sw);
    var win = el('div', 'wl-win'); win.hidden = true; refs.win = win; stage.appendChild(win); /* win card floats over the canvas: no layout shift */
    stage.appendChild(KIA_DECK.tools.button(o.fx || 'pow'));
    refs.console = function (msg, cls) { cons.innerHTML = '<span class="' + (cls || '') + '">&gt; ' + msg + '</span>'; };
    refs.breakInput = $('[data-break]', sw);
    refs.breakInput.addEventListener('change', function () { if (o.onBreak) o.onBreak(refs.breakInput.checked); });
    function showGoal() {
      KIASH.popup({ kicker: 'MISSION · ' + C.code, title: refs.missionTitle || '', html: '<p>' + (refs.missionGoal || '') + '</p><p class="muted">Tap the lit mission pill again to reopen this goal.</p>' });
    }
    function pick(id) {
      Object.keys(refs.missionBtns).forEach(function (k) { refs.missionBtns[k].setAttribute('aria-pressed', k === id ? 'true' : 'false'); });
      var m = T.missions.filter(function (x) { return x.id === id; })[0];
      $('.m-title', ms).textContent = m.label.replace(' · APEX', '') + ' · ' + m.title; $('.m-goal', ms).innerHTML = shortGoal(m.goal);
      refs.missionTitle = m.label.replace(' · APEX', '') + ' · ' + m.title; refs.missionGoal = shortGoal(m.goal);
      refs.mission = id; if (o.onMission) o.onMission(id);
      if (window.KIA_MATH) KIA_MATH.render(ms);
      setTimeout(dockActions, 0);
    }
    refs.pick = pick;
    refs.pass = function (id) { refs.missionBtns[id].classList.add('passed'); K.toyMission(C.id, id, true); };
    refs.passed = function (id) { return !!K.les(C.id).toy.m[id]; };
    $('.wl-info', ms).onclick = showGoal;
    window.addEventListener('pagehide', function () { refs.breakInput.checked = false; });
    return refs;
  }
  /* Wet Lab actions (v2.2): each mission's action row (RUN / CLEAR TRAY, LOCK IN, WATCH ...) is docked
     at the bottom of the right-hand control column, and hidden together with its mission block. */
  function dockActions() {
    var col = $('#toy-root .col-r'), side = $('#toy-root .side'); if (!col || !side) return;
    var bar = col.querySelector(':scope > .wl-actions');
    if (!bar) { bar = el('div', 'wl-actions'); col.appendChild(bar); }
    var btns = [].filter.call(side.querySelectorAll('[data-run],[data-run2],[data-run3],[data-lock],[data-lock2],[data-lock4],[data-watch]'), function (b) { return !bar.contains(b); });
    btns.forEach(function (b) {
      var row = b.closest('.ctrl-row'); if (!row || row.classList.contains('dock-bar')) return;
      row.classList.add('dock-bar'); row._host = row.parentNode;
      bar.appendChild(row);
    });
    [].forEach.call(bar.querySelectorAll('.ctrl-row'), function (r) {
      var h = r._host, hid = false; while (h && h !== side) { if (h.hidden) { hid = true; break; } h = h.parentNode; }
      if (!hid) { var kids = [].filter.call(r.children, function (k) { return k.getClientRects().length || !k.hidden; }); hid = kids.length > 0 && kids.every(function (k) { return k.hidden; }); }
      r.hidden = hid;
    });
    bar.hidden = ![].some.call(bar.querySelectorAll('.ctrl-row'), function (r) { return !r.hidden; });
    if (window.KIASH && KIASH.refresh) KIASH.refresh();
  }
  /* ---------- win flow ---------- */
  function win(n, refs, note) {
    n = Math.max(1, Math.min(3, n | 0));
    K.toyStars(C.id, n);
    var first = K.markDone(C.id);
    if (refs && refs.win) {
      refs.win.hidden = false; refs.win.className = 'win-card'; refs.win.style.marginTop = '1rem';
      refs.win.innerHTML = '<h2>' + (n === 3 ? 'APEX HOLD' : 'IT HOLDS') + '</h2>' + stars(n) + '<p style="margin:.5rem 0">' + (note || '') + '</p><div class="row gap" style="justify-content:center"><a class="btn teal" href="#code" data-go="code">LIFE CODE →</a><a class="btn ghost" style="color:#eaf4f4;border-color:#eaf4f4" href="#field" data-go="field">FIELD TRIAL →</a></div>';
      refs.win.querySelectorAll('[data-go]').forEach(function (a) { a.onclick = function (e) { e.preventDefault(); history.replaceState(history.state, '', '#' + a.getAttribute('data-go')); show(a.getAttribute('data-go')); }; });
    }
    if (first || K.readOnly) { try { window.dispatchEvent(new CustomEvent('kia:lessondone', { detail: C.id })); } catch (e) { } }
    if (first) toast(C.code + ' complete · LIFE CODE decoded · ' + C.log.online.card.replace(/<[^>]+>/g, ''));
    return n;
  }
  /* ---------- Field Trial shell ---------- */
  function fieldShell(o) {
    var F = C.field, root = $('#field-root'); root.innerHTML = '';
    var two = el('div', 'two'), left = el('div', 'col-l'), right = el('div', 'col-r'), side = el('div', 'side'); two.appendChild(left); two.appendChild(right); right.appendChild(side); root.appendChild(two);
    var res = el('div', ''); res.hidden = true; side.appendChild(res);
    side.appendChild(el('div', 'lc-head', '<h2 class="ico-h">' + KIA_ICONS.get('field') + 'FIELD TRIAL · ' + F.name + '</h2><span class="chip teal">' + F.time + '</span>'));
    var intro = el('div', 'panel'); 
    intro.innerHTML = '<p>' + F.setting + '</p><p><b>Goal.</b> ' + F.goal + '</p><p class="muted"><b>Controls.</b> ' + F.controls + '</p><p class="muted"><b>Stars.</b> ' + F.scoring + '</p><p><i>' + F.lines + '</i></p><p class="muted" style="font-size: max(var(--fs-min,16px), .8rem)">Optional for finishing the Shift; needed for all the stars. Best: <span data-best>' + stars(K.les(C.id).field.stars) + '</span></p>';
    side.appendChild(intro);
    var stage = el('div', 'toy-stage'); left.appendChild(stage);
    var ctrl = el('div', 'toy-ctrl'); side.appendChild(ctrl);
    KIASH.scroller(side);
    stage.appendChild(KIA_DECK.tools.button(o && o.fx || 'pow'));
    return { root: root, stage: stage, ctrl: ctrl, res: res, intro: intro };
  }
  function fieldDone(n, refs, summary, simp) {
    K.fieldStars(C.id, n);
    refs.res.hidden = false; refs.res.className = 'win-card'; refs.res.style.marginTop = '1rem';
    refs.res.innerHTML = '<h2>' + (n ? 'TRIAL RESULT' : 'TRIAL FAILED') + '</h2>' + stars(n) + '<p style="margin:.5rem 0">' + summary + '</p><p class="simp-note" style="color:#cfe9ea">' + simp + '</p>';
    var best = refs.intro.querySelector('[data-best]'); if (best) best.innerHTML = stars(K.les(C.id).field.stars);
    if (window.KIA_MATH) KIA_MATH.render(refs.res);
    return n;
  }
  /* ---------- MARGIN NOTES (Discovery Stories + Margin Notes) ---------- */
  function renderNotes() {
    var root = $('#notes-root'), D = (window.KIA_NOTES || {})[C.id];
    if (!root || !D) return;
    var done = K.lessonDone(C.id) || K.preview();
    var h = '<div class="notes-tab"><div class="lc-head"><h2 class="ico-h">' + (window.KIA_ICONS ? KIA_ICONS.get('notes') : '') + 'MARGIN NOTES · ' + C.code + ' · ' + C.title + '</h2></div>';
    h += '<h3 class="notes-h">Discovery Stories</h3><div class="ds-list">' + D.stories.map(function (d, i) {
      return '<article class="panel ds-card"><span class="chip amber">DISCOVERY STORY ' + (i + 1) + ' / ' + D.stories.length + '</span><h4>' + d.when + ' · ' + d.who + '</h4><p>' + d.t + '</p></article>';
    }).join('') + '</div>';
    h += '<h3 class="notes-h">Margin Notes' + (done ? '' : ' · locked') + '</h3>';
    if (done) h += '<div class="mn-list">' + D.notes.map(function (n) { return '<article class="panel mn-card"><h4>' + n.title + '</h4><p>' + n.t + '</p></article>'; }).join('') + '</div>';
    else h += '<div class="panel mn-locked"><p style="margin:0">The Margin Notes unlock when this Shift is <span class="stable">✓ STABLE</span>. Pass the Wet Lab first.</p></div>';
    h += '</div>';
    root.innerHTML = h;
  }
  /* ---------- MUTATION LOG ---------- */
  function renderLog() {
    var L = C.log, root = $('#log-root'), done = K.lessonDone(C.id) || K.preview();
    var h = '<div class="panel mlog"><div class="mlog-head"><span class="mlog-ver">' + L.version + '</span><h2 style="margin:0">' + L.title + '</h2></div>';
    L.entries.forEach(function (e) { var cls = 'tag-' + e.tag.split(/[ \/]/)[0]; h += '<div class="mlog-row"><span class="mlog-tag ' + cls + '">' + e.tag + '</span><span>' + e.t + '</span></div>'; });
    h += '</div>';
    var O = L.online;
    h += '<div class="online-card' + (done ? '' : ' off') + '" data-online="' + (done ? '1' : '0') + '"><h3>' + (done ? O.card : O.card.replace(/ONLINE/, 'OFFLINE')) + '</h3>' +
      (done ? '<dl><dt>ONLINE</dt><dd>' + O.on + '</dd><dt>STILL OFF</dt><dd>' + O.off + '</dd><dt>NEXT</dt><dd>' + O.next + '</dd></dl>' : '<p style="margin:.4rem 0 0">Pass the Wet Lab (★) to bring this system online.</p>') + '</div>';
    h += '<div class="row gap" style="margin-top:1rem">' + (C.prev ? '<a class="btn ghost" href="' + C.prev + '">← PREVIOUS SHIFT</a>' : '') + '<a class="btn" href="' + C.next + '">' + C.nextLabel + ' →</a></div>';
    root.innerHTML = h;
  }
  window.KIACH = { cfg: C, el: el, $: $, stars: stars, toast: toast, rng: mulberry32, canvas: canvas, dragDrop: dragDrop, show: show, current: function () { return current; },
    mountStory: mountStory, fitStory: function () { fitStory(); }, storyAt: function (i) { storyAt(i); }, toyShell: toyShell, win: win, fieldShell: fieldShell, fieldDone: fieldDone, renderLog: renderLog };
  boot();
})();

/* ---------- BUBBLE BUILDER shared drawing kit (one engine look across I.1–I.3 and the Field Trials) ---------- */
(function () {
  'use strict';
  var TAU = Math.PI * 2;
  function water(ctx, W, H, t, dark) {
    var g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, dark ? '#0b2532' : '#1b6f7d'); g.addColorStop(0.65, dark ? '#0c2630' : '#13505f'); g.addColorStop(1, '#0c2630');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.globalAlpha = 0.07; ctx.fillStyle = '#eaf4f4';
    for (var i = 0; i < 7; i++) { var x = (i * 97 + t * 12) % (W + 120) - 60; ctx.beginPath(); ctx.ellipse(x, 30 + (i % 3) * 22, 70, 9, 0, 0, TAU); ctx.fill(); }
    ctx.globalAlpha = 1;
    var s = ctx.createLinearGradient(0, H - 46, 0, H); s.addColorStop(0, '#c9b48a'); s.addColorStop(1, '#a88f63');
    ctx.fillStyle = s; ctx.beginPath(); ctx.moveTo(0, H - 30); for (var x2 = 0; x2 <= W; x2 += 40) ctx.lineTo(x2, H - 30 - 6 * Math.sin(x2 / 70)); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.fill();
  }
  /* I.1 Bubble Builder: outward solute diffusion. A soft concentration plume of escaped cargo builds up
     outside the assembly, with diffusion arrows pointing down the gradient. s grows with the fraction lost.
     Replaces the old cartoon droplet character (no faces anywhere in the Wet Lab canvas). */
  function leak(ctx, x, y, s, t, lost) {
    lost = Math.max(0, Math.min(1, lost || 0));
    ctx.save();
    var R = 58 + 46 * lost;
    var g = ctx.createRadialGradient(x, y, 4, x, y, R);
    g.addColorStop(0, 'rgba(232,115,90,' + (0.10 + 0.42 * lost).toFixed(3) + ')');
    g.addColorStop(0.45, 'rgba(242,184,75,' + (0.06 + 0.26 * lost).toFixed(3) + ')');
    g.addColorStop(1, 'rgba(242,184,75,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, R, 0, TAU); ctx.fill();
    // dissolved solute drifting in the outside water: denser when more has escaped
    var n = 10 + Math.round(26 * lost);
    for (var i = 0; i < n; i++) {
      var a = i * 2.39996 + t * 0.15, rr = R * 0.92 * Math.sqrt((i + 0.5) / n);
      var px = x + Math.cos(a) * rr + Math.sin(t * 1.3 + i) * 2.5, py = y + Math.sin(a) * rr * 1.25 + Math.cos(t * 1.1 + i * 0.7) * 2.5;
      ctx.globalAlpha = (0.35 + 0.55 * lost) * (1 - 0.6 * rr / R);
      ctx.fillStyle = i % 3 === 0 ? '#E8735A' : i % 3 === 1 ? '#3fe0cf' : '#FBBF24';
      ctx.beginPath(); ctx.arc(px, py, 3, 0, TAU); ctx.fill();
    }
    ctx.globalAlpha = 1;
    // diffusion arrows: solute moves from high concentration (inside) to low (outside)
    ctx.strokeStyle = 'rgba(242,184,75,' + (0.7 + 0.3 * lost).toFixed(3) + ')'; ctx.fillStyle = ctx.strokeStyle; ctx.lineWidth = 3;
    var arrows = [[-64, -62, -14, -34], [-72, 0, -16, 0], [-64, 62, -14, 34]];
    arrows.forEach(function (q) {
      var x0 = x + q[0] - 14, y0 = y + q[1], x1 = x + q[2], y1 = y + q[3];
      var an = Math.atan2(y1 - y0, x1 - x0);
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 - 13 * Math.cos(an - 0.42), y1 - 13 * Math.sin(an - 0.42)); ctx.lineTo(x1 - 13 * Math.cos(an + 0.42), y1 - 13 * Math.sin(an + 0.42)); ctx.closePath(); ctx.fill();
    });
    ctx.restore(); ctx.globalAlpha = 1;
  }
  function organism(ctx, x, y, r, o) {
    o = o || {};
    ctx.save();
    var g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.35, r * 0.1, x, y, r);
    g.addColorStop(0, o.grey ? '#9aa9ae' : '#7ff0dd'); g.addColorStop(0.7, o.grey ? '#5e6d72' : (o.core || '#178f86')); g.addColorStop(1, o.grey ? '#3f4b4f' : '#0b5f58');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
    if (o.wall !== false) { ctx.lineWidth = Math.max(3, r * 0.07); ctx.strokeStyle = o.wallColor || (o.grey ? '#8a7a5a' : '#D97706'); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke(); }
    if (o.specks !== false) {
      var n = o.n || 14; for (var i = 0; i < n; i++) { var a = i * 2.39996, rr = r * 0.65 * Math.sqrt((i + 0.5) / n); ctx.fillStyle = i % 3 === 0 ? '#E8735A' : (i % 3 === 1 ? '#FBBF24' : '#a7f3d0'); ctx.beginPath(); ctx.arc(x + Math.cos(a + (o.t || 0) * 0.3) * rr, y + Math.sin(a + (o.t || 0) * 0.3) * rr, Math.max(1.5, r * 0.05), 0, TAU); ctx.fill(); }
    }
    ctx.globalAlpha = 0.35; ctx.fillStyle = '#eaf4f4'; ctx.beginPath(); ctx.ellipse(x - r * 0.35, y - r * 0.45, r * 0.25, r * 0.12, -0.6, 0, TAU); ctx.fill();
    ctx.restore();
  }
  function lipid(ctx, x, y, ang, len, tails, head, broken) {
    var dx = Math.cos(ang), dy = Math.sin(ang);
    ctx.strokeStyle = broken ? 'rgba(251,191,36,.5)' : '#FBBF24'; ctx.lineWidth = 1.6;
    for (var k = 0; k < tails; k++) { var off = (tails === 2 ? (k ? 1.6 : -1.6) : 0); ctx.beginPath(); ctx.moveTo(x - dy * off, y + dx * off); ctx.lineTo(x + dx * len - dy * off, y + dy * len + dx * off); ctx.stroke(); }
    ctx.fillStyle = '#D97706'; ctx.beginPath(); ctx.arc(x, y, head, 0, TAU); ctx.fill();
  }
  function label(ctx, txt, x, y, color, align) { ctx.font = '700 13px ui-monospace, Menlo, monospace'; ctx.textAlign = align || 'left'; ctx.fillStyle = color || '#eaf4f4'; ctx.fillText(txt, x, y); ctx.textAlign = 'left'; }
  function bar(ctx, x, y, w, h, frac, color, mark) {
    ctx.fillStyle = 'rgba(255,255,255,.14)'; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = color; ctx.fillRect(x, y, w * Math.max(0, Math.min(1, frac)), h);
    if (mark != null) { ctx.fillStyle = '#eaf4f4'; ctx.fillRect(x + w * mark - 1, y - 3, 2, h + 6); }
  }
  window.KIA_DRAW = { water: water, leak: leak, organism: organism, lipid: lipid, label: label, bar: bar, TAU: TAU };
})();
