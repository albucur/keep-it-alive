/* Keep It Alive · ride.js · MIRA ASKS checkride engine (Chapter I). Seeded draws, six formats, 100 fuel, 25 per hint (credit capped at 0.5), unit picker on every numeric part, no scratch pad. */
(function () {
  'use strict';
  var CFG = window.KIA_RIDE_CFG, D = window.KIA_RIDE_DATA, K = window.KIA, A = window.KIA_ADMIN;
  /* ---------------- pure engine (also used by admin console + tests) ---------------- */
  function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function rng(seed) {
    var n = mulberry32(seed >>> 0);
    return { next: n, int: function (a, b) { return a + Math.floor(n() * (b - a + 1)); }, step: function (a, b, s) { var N = Math.round((b - a) / s); return Math.round((a + s * Math.floor(n() * (N + 1))) * 1e6) / 1e6; }, pick: function (arr) { return arr[Math.floor(n() * arr.length)]; },
      shuffle: function (arr) { var c = arr.slice(); for (var i = c.length - 1; i > 0; i--) { var j = Math.floor(n() * (i + 1)); var t = c[i]; c[i] = c[j]; c[j] = t; } return c; } };
  }
  function tierCfg(key) { return CFG.tiers.filter(function (t) { return t.key === key; })[0]; }
  function pool(key) { return D.items.filter(function (it) { return it.tier === key; }); }
  function draw(key, seed, ids) { var p = pool(key); if (ids && ids.length) return ids.map(function (id) { return D.items.filter(function (i) { return i.id === id; })[0]; }).filter(Boolean); return rng(seed).shuffle(p).slice(0, tierCfg(key).draw); }
  function params(it, seed) { return it.gen(rng((seed * 7919 + hash(it.id)) >>> 0)); }
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function stagesFor(it) {
    switch (it.fmt) {
      case 'tools': return ['deck', 'num'].concat(it.follow ? ['follow'] : []);
      case 'mc': return ['mc'].concat(it.follow ? ['follow'] : []);
      case 'commit': return ['predict'].concat(it.ask ? ['num'] : [], it.follow ? ['follow'] : []);
      case 'bug': return ['line', 'why'].concat(it.ask ? ['num'] : []);
      case 'plan': return ['order'].concat(it.ask ? ['num'] : [], it.follow ? ['follow'] : []);
      case 'argue': return ['stance', 'hold'];
    }
    return [];
  }
  function parseNum(s) { s = String(s == null ? '' : s).trim().replace(/[,\s]/g, '').replace(/[×x]10\^?/i, 'e').replace(/−/g, '-'); if (!/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(s)) return NaN; return parseFloat(s); }
  function checkNum(it, p, value, unit) {
    var ask = it.ask, base = ask.val(p), tol = ask.tol || CFG.tolDefault, u = ask.units.filter(function (x) { return x.u === unit; })[0];
    if (!unit) return { ok: false, refuse: 'Units. Mira is watching.' };
    if (!isFinite(value)) return { ok: false, refuse: 'That is not a number.' };
    if (!u || u.k == null) return { ok: false, why: unit + ' is the wrong kind of unit for this.' };
    var want = base * u.k;
    var ok = ask.int ? Math.round(value) === Math.round(want) && Math.abs(value - Math.round(value)) < 1e-9 : Math.abs(value - want) <= tol * Math.abs(want);
    if (ok) return { ok: true };
    var named = null; (ask.wrong ? ask.wrong(p) : []).forEach(function (w) { var wv = w.v * u.k; if (!named && (ask.int ? Math.round(value) === Math.round(wv) : Math.abs(value - wv) <= tol * Math.abs(wv))) named = w.why; });
    return { ok: false, why: named };
  }
  function fmtNum(v, dp) { if (dp != null) return Number(v).toFixed(dp); var a = Math.abs(v); if (a >= 1e5 || (a > 0 && a < 1e-2)) { var e = Math.floor(Math.log10(a)); return (v / Math.pow(10, e)).toFixed(3) + '×10^' + e; } return String(Number(v.toPrecision(4))); }
  function correctFor(it, p, stage) {
    if (stage === 'deck') return it.cards.slice();
    if (stage === 'num') { var u = it.ask.units[0]; return { v: it.ask.int ? Math.round(it.ask.val(p)) : Number(it.ask.val(p).toPrecision(6)), u: u.u }; }
    if (stage === 'mc') return idx(it.opts); if (stage === 'follow') return idx(it.follow.opts); if (stage === 'predict') return idx(it.predict.opts);
    if (stage === 'why') return idx(it.why); if (stage === 'line') return it.bad; if (stage === 'order') return it.steps(p).slice();
    if (stage === 'stance') return idx(it.opts); if (stage === 'hold') return idx(it.hold.opts);
  }
  function idx(opts) { for (var i = 0; i < opts.length; i++) if (opts[i].ok) return i; return -1; }
  function strip(h) { return String(h).replace(/<[^>]+>/g, ''); }
  function keyFor(it, seed) {
    var p = params(it, seed || 1), bits = [];
    stagesFor(it).forEach(function (s) {
      var c = correctFor(it, p, s);
      if (s === 'deck') bits.push('cards: ' + c.join(', '));
      else if (s === 'num') bits.push('<b>' + fmtNum(c.v, it.ask.dp) + ' ' + c.u + '</b>');
      else if (s === 'order') bits.push('plan: ' + c.map(function (x, i) { return (i + 1) + ') ' + x; }).join(' '));
      else if (s === 'line') bits.push('bad line ' + (c + 1));
      else { var o = s === 'mc' || s === 'stance' ? it.opts : s === 'follow' ? it.follow.opts : s === 'predict' ? it.predict.opts : s === 'why' ? it.why : it.hold.opts; bits.push(s + ': ' + o[c].t); }
    });
    if (it.built) bits.push('BUILT STEP: ' + it.built);
    return { id: it.id, html: bits.map(function (b) { return b.replace(/&(?!amp;)/g, '&amp;'); }).join('<br>') };
  }
  window.KIA_RIDE_ENGINE = { rng: rng, draw: draw, params: params, stagesFor: stagesFor, checkNum: checkNum, correctFor: correctFor, keyFor: keyFor, parseNum: parseNum, hash: hash };
  var root = document.getElementById('ride-root');
  /* v2.5: one engine serves every chapter; the page's data-ride names the chapter (ch1 default). */
  if (!root) return;
  var _ra = document.documentElement && document.documentElement.getAttribute('data-ride');
  var CHN = _ra === 'fin' ? 14 : _ra === 'ch13' ? 13 : _ra === 'ch12' ? 12 : _ra === 'ch11' ? 11 : _ra === 'ch10' ? 10 : _ra === 'ch9' ? 9 : _ra === 'ch8' ? 8 : _ra === 'ch7' ? 7 : _ra === 'ch6' ? 6 : _ra === 'ch5' ? 5 : _ra === 'ch4' ? 4 : _ra === 'ch3' ? 3 : _ra === 'ch2' ? 2 : 1;
  var CHL = CHN === 12 ? 'CHAPTER XII' : CHN === 11 ? 'CHAPTER XI' : CHN === 10 ? 'CHAPTER X' : CHN === 9 ? 'CHAPTER IX' : CHN === 8 ? 'CHAPTER VIII' : CHN === 7 ? 'CHAPTER VII' : CHN === 6 ? 'CHAPTER VI' : CHN === 5 ? 'CHAPTER V' : CHN === 4 ? 'CHAPTER IV' : CHN === 3 ? 'CHAPTER III' : CHN === 2 ? 'CHAPTER II' : 'CHAPTER I';
  /* ---------------- page UI ---------------- */
  var R = K.root(), RUN = null;
  function el(t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function portrait(kind) { return '<img class="mira-pic" src="' + R + 'assets/art/cast/' + (kind || 'mira-examiner') + '.jpg" alt="' + (kind === 'pip' ? 'Pip Osmo' : 'Mira, examiner look') + '" width="96" height="96">'; }
  function ribbon() {
    if (!A.mode()) return;
    var inRun = !!(RUN && !RUN.over);
    A.ribbon('skip', 'SKIP QUESTION ▶▶', function () { api.skip(); }, inRun);
  }
  function home() {
    RUN = null; ribbon();
    var st = K.rideOf(CHN);
    var h = '<div class="ride-home"><div class="ride-hero">' + portrait('mira-examiner') + '<div><span class="chip amber">MIRA ASKS · ' + CHL + '</span><h1>Rounds</h1><p class="mira-line">“' + D.homeLine + '”</p></div></div>' +
      '<div class="tier-grid">';
    CFG.tiers.forEach(function (t) {
      var open = K.tierOpen(t.key, CHN), cloaked = t.cloaked && !open, s = st[t.key];
      h += '<button type="button" class="tier-btn' + (open ? '' : ' locked') + (s.cleared ? ' cleared' : '') + '" data-tier="' + t.key + '"' + (open ? '' : ' aria-disabled="true"') + '>' +
        '<span class="tb-name">' + (cloaked ? '? · CLOAKED' : t.name + (t.cloaked ? ' (CLOAKED)' : '')) + '</span><span class="tb-zone">' + (cloaked ? 'Unlocks when you pass Savanna Deck' : t.zone) + '</span>' +
        '<span class="tb-rule">' + (cloaked ? '' : t.draw + ' questions · pass ' + t.pass + ' · ' + t.tests) + '</span><span class="tb-state">' + (s.cleared ? 'CLEARED ✓' + (s.perfect ? ' · PERFECT' : '') : open ? 'OPEN' : 'SEALED · ' + t.unlock) + '</span></button>';
    });
    h += '</div>' + '<div class="panel stem"><b>' + CFG.stem + '</b><ul>' + CFG.checklist.map(function (c) { return '<li>' + c + '</li>'; }).join('') + '</ul><p class="muted">Right answers add depth; wrong ones spike the pressure but the dive goes on. One hint per question costs ' + CFG.hintCost + ' reserves and caps that question at half credit. No timer.</p><p class="muted">' + D.pipLine + '</p></div>' + (K.viableOf(CHN) ? '<p class="viable-stamp">' + (CHN === 2 ? 'CHEMISTRY · STABLE ✓' : 'MEMBRANE · VIABLE ✓') + '</p>' : '') + '</div>';
    root.innerHTML = h;
    root.querySelectorAll('.tier-btn').forEach(function (b) { b.onclick = function () { var k = b.getAttribute('data-tier'); if (!K.tierOpen(k, CHN)) { toast(k === 'tide' ? 'Mira: “Finish the files. Then we\u2019ll see.”' : 'Sealed. ' + tierCfg(k).unlock + '.'); return; } begin(k); }; });
    var _chDone = CHN === 3 ? K.chapter3Done() : CHN === 2 ? K.chapter2Done() : K.chapterDone();
    if (!_chDone && !K.preview()) root.querySelector('.tier-grid').insertAdjacentHTML('beforebegin', '<p class="panel"><i>Mira: “Finish the files. Then we\u2019ll see.”</i> ' + (CHN === 3 ? 'Complete III.1, III.2, III.3 and III.4 to open the Tide Pool.' : CHN === 2 ? 'Complete II.1, II.2, II.3 and II.4 to open the Tide Pool.' : 'Complete I.1, I.2 and I.3 to open the Tide Pool.') + '</p>');
  }
  function toast(m) { var t = el('div', 'toast', m); document.body.appendChild(t); setTimeout(function () { t.remove(); }, 3500); }
  /* one painted 1280x720 (16:9) establishing frame per depth, set as tier.art in ride-config.js.
     Layout: the art fills the stage as large as the 16:9 ratio allows (height-limited), shown with
     object-fit: contain on a #030f14 void, never cropped; the round info sits in a panel beside it
     (below it in portrait). The Canvas splash still plays on top after BEGIN ROUNDS. */
  function zoneIntro(key, cont) {
    var t = tierCfg(key);
    root.innerHTML = '<div class="zone-intro' + (t.art ? ' has-art' : '') + '"><div class="zone-art art-slot" data-art-slot="zone-' + key + '">' + (t.art ? '<img src="' + R + t.art + '" alt="' + t.name + ': establishing view" width="1280" height="720" decoding="async">' : '<span class="zone-ph">' + t.name + '</span>') + '</div>' +
      '<div class="zone-card"><span class="chip amber">MIRA ASKS · ' + CHL + '</span><h2>' + t.name + '</h2><p class="muted zone-meta">' + t.zone + '</p><p>' + t.tests + '.</p><p class="zone-rule"><b>' + t.draw + '</b> questions · pass <b>' + t.pass + '</b>' + (t.certifies ? ' · certifies the chapter' : '') + '</p><p class="muted">' + CFG.stem + '</p><p class="zone-btns"><button type="button" class="btn teal" data-begin>BEGIN ROUNDS</button> <button type="button" class="btn ghost" data-zone-back>OTHER DEPTHS</button></p></div></div>';
    root.querySelector('[data-begin]').onclick = cont;
    root.querySelector('[data-zone-back]').onclick = home;
    KIASH.refresh();
  }
  function begin(key, seed, ids, noSplash) {
    seed = seed || ((Date.now() % 100000) + 1);
    var go = function () { start(key, seed, ids); };
    if (noSplash) go(); else zoneIntro(key, function () { KIA_SPLASH.play(key, go); });
  }
  function start(key, seed, ids) {
    var t = tierCfg(key), its = draw(key, seed, ids);
    RUN = { tier: key, cfg: t, seed: seed, items: its, i: 0, fuel: CFG.fuelStart, credits: [], skipped: 0, over: false };
    question();
  }
  function question() {
    var it = RUN.items[RUN.i], p = params(it, RUN.seed);
    RUN.q = { it: it, p: p, stages: stagesFor(it), si: 0, parts: [], hint: false, done: false, order: [] };
    ribbon(); renderQ();
  }
  function renderQ() {
    var Q = RUN.q, it = Q.it, t = RUN.cfg;
    var depth = RUN.credits.reduce(function (a, b) { return a + b; }, 0);
    root.innerHTML = '<div class="ride-run"><div class="run-bar"><span class="chip amber">' + t.name.toUpperCase() + '</span><span class="mono run-q">Q ' + (RUN.i + 1) + ' / ' + RUN.items.length + '</span>' +
      '<span class="fuel" aria-label="Reserves ' + RUN.fuel + '"><i style="width:' + RUN.fuel + '%"></i></span><span class="mono">RESERVES ' + RUN.fuel + '</span><span class="mono">DEPTH ' + depth + ' / need ' + t.pass + '</span></div>' +
      '<p class="stem-mini">' + CFG.stem + '</p>' +
      '<article class="q-card panel" data-item="' + it.id + '"><div class="q-head">' + portrait(it.fmt === 'bug' ? 'pip' : 'mira-examiner') + '<div><span class="chip">' + fmtName(it.fmt) + '</span><h2>' + esc(it.title) + '</h2><p class="mira-line">Mira: “' + esc(it.mira) + '”</p></div></div>' +
      '<p class="q-text">' + esc(it.text(Q.p)) + '</p><div class="q-side"><div class="q-stage"></div><div class="q-actions"><button type="button" class="btn ghost" data-hint>HINT · −' + CFG.hintCost + ' RESERVES</button></div><div class="q-hint" hidden></div><div class="q-fb" aria-live="polite"></div></div></article></div>';
    var hb = root.querySelector('[data-hint]'); hb.disabled = Q.hint || RUN.fuel < CFG.hintCost;
    hb.onclick = function () { if (Q.hint || RUN.fuel < CFG.hintCost) return; Q.hint = true; RUN.fuel -= CFG.hintCost; var hh = root.querySelector('.q-hint'); hh.hidden = false; hh.innerHTML = '<b>HINT</b> ' + esc(it.hint) + '<br><i>Mira: “' + esc(it.snark) + '”</i>'; hb.disabled = true; root.querySelector('.fuel i').style.width = RUN.fuel + '%'; };
    stage();
    if (window.KIA_MATH) KIA_MATH.render(root);
  }
  function fmtName(f) { return { tools: 'PICK YOUR TOOLS', mc: 'MULTIPLE CHOICE', commit: 'COMMIT, THEN SEE', bug: 'FIND THE BUG · PIP', plan: 'PLAN THE DIVE', argue: 'MIRA ARGUES BACK' }[f]; }
  function stage() {
    var Q = RUN.q, it = Q.it, s = Q.stages[Q.si], box = root.querySelector('.q-stage'); box.innerHTML = ''; box.setAttribute('data-stage', s);
    var lock = el('button', 'btn teal', 'LOCK IT IN'); lock.type = 'button'; lock.setAttribute('data-lock', '');
    var pick = null;
    function opts(list, label, shuffleSeed) {
      box.appendChild(el('p', 'stage-q', label));
      var order = list.map(function (o, i) { return i; }); if (shuffleSeed) order = rng(shuffleSeed).shuffle(order);
      var g = el('div', 'opt-list'); g.setAttribute('role', 'radiogroup');
      order.forEach(function (i) { var b = el('button', 'opt', esc(list[i].t)); b.type = 'button'; b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', 'false'); b.setAttribute('data-i', i); b.onclick = function () { pick = i; g.querySelectorAll('.opt').forEach(function (x) { x.setAttribute('aria-checked', x === b ? 'true' : 'false'); }); }; g.appendChild(b); });
      box.appendChild(g);
    }
    if (s === 'deck') {
      box.appendChild(el('p', 'stage-q', 'Which LIFE CODE cards does this need? Pick from your whole deck.'));
      var g = el('div', 'deck-pick'), chosen = {};
      KIA_DECK.cards.forEach(function (c) { var b = el('button', 'opt small', c.title.replace(/<[^>]+>/g, '')); b.type = 'button'; b.setAttribute('aria-pressed', 'false'); b.setAttribute('data-card', c.id); b.onclick = function () { chosen[c.id] = !chosen[c.id]; b.setAttribute('aria-pressed', chosen[c.id] ? 'true' : 'false'); }; g.appendChild(b); });
      box.appendChild(g); pick = function () { return Object.keys(chosen).filter(function (k) { return chosen[k]; }); };
    } else if (s === 'num') {
      var ask = it.ask; box.appendChild(el('p', 'stage-q', esc(ask.q)));
      var row = el('div', 'num-row'); var units = rng(RUN.seed + hash(it.id)).shuffle(ask.units);
      row.innerHTML = '<input class="inp num-in" inputmode="decimal" autocomplete="off" aria-label="Your answer"><select class="inp unit-in" aria-label="Unit"><option value="">unit…</option>' + units.map(function (u) { return '<option>' + esc(u.u) + '</option>'; }).join('') + '</select>';
      box.appendChild(row); pick = function () { return { v: parseNum(row.querySelector('.num-in').value), u: row.querySelector('.unit-in').value }; };
    } else if (s === 'mc') opts(it.opts, 'Pick the best explanation.', RUN.seed + hash(it.id));
    else if (s === 'follow') opts(it.follow.opts, esc(it.follow.q));
    else if (s === 'predict') opts(it.predict.opts, esc(it.predict.q) + ' Commit before you see it.');
    else if (s === 'why') opts(it.why, 'Why is that line wrong?');
    else if (s === 'stance') opts(it.opts, 'Your stance:', RUN.seed + hash(it.id));
    else if (s === 'hold') { box.appendChild(el('p', 'push', 'Mira: “' + esc(Q.pushLine || 'Sure about that?') + '”')); opts(it.hold.opts, esc(it.hold.q)); }
    else if (s === 'line') {
      box.appendChild(el('p', 'stage-q', 'Tap the line where Pip went wrong.'));
      var ol = el('ol', 'pip-lines'); it.lines(Q.p).forEach(function (ln, i) { var li = el('li'); var b = el('button', 'opt', esc(ln)); b.type = 'button'; b.setAttribute('data-i', i); b.setAttribute('aria-checked', 'false'); b.onclick = function () { pick = i; ol.querySelectorAll('.opt').forEach(function (x) { x.setAttribute('aria-checked', x === b ? 'true' : 'false'); }); }; li.appendChild(b); ol.appendChild(li); }); box.appendChild(ol);
    } else if (s === 'order') {
      box.appendChild(el('p', 'stage-q', 'Tap steps into your plan; drag ⋮⋮ to reorder; ✕ removes. Some steps are traps.'));
      var all = rng(RUN.seed + 11 + hash(it.id)).shuffle(it.steps(Q.p).concat(it.decoys(Q.p)));
      var poolEl = el('div', 'plan-pool'), plan = el('ol', 'plan-list'); box.appendChild(poolEl); box.appendChild(el('p', 'lbl', 'YOUR PLAN')); box.appendChild(plan);
      Q.order = [];
      function draw() {
        poolEl.innerHTML = ''; all.forEach(function (st) { if (Q.order.indexOf(st) >= 0) return; var b = el('button', 'opt small', esc(st)); b.type = 'button'; b.onclick = function () { Q.order.push(st); draw(); }; poolEl.appendChild(b); });
        plan.innerHTML = ''; Q.order.forEach(function (st, i) { var li = el('li', 'plan-item', '<span class="grip" data-drag aria-label="Drag to reorder">⋮⋮</span><span class="pl-t">' + esc(st) + '</span><button type="button" class="btn ghost small" aria-label="Remove step">✕</button>'); li.querySelector('button').onclick = function () { Q.order.splice(i, 1); draw(); }; grip(li.querySelector('.grip'), i); plan.appendChild(li); });
      }
      function grip(h, from) {
        var sy = 0, on = false;
        h.addEventListener('pointerdown', function (e) { on = true; sy = e.clientY; h.setPointerCapture(e.pointerId); h.parentNode.classList.add('dragging'); });
        h.addEventListener('pointermove', function (e) { if (on) h.parentNode.style.transform = 'translateY(' + (e.clientY - sy) + 'px)'; });
        h.addEventListener('pointerup', function (e) {
          if (!on) return; on = false; var items = [].slice.call(plan.children), to = items.length;
          for (var i = 0; i < items.length; i++) { var r = items[i].getBoundingClientRect(); if (e.clientY < r.top + r.height / 2) { to = i; break; } }
          moveStep(from, to); draw();
        });
      }
      draw(); pick = function () { return Q.order.slice(); };
    }
    box.appendChild(lock);
    lock.onclick = function () { var v = typeof pick === 'function' ? pick() : pick; if (v == null || (Array.isArray(v) && !v.length && s !== 'deck')) { toast('Pick something first.'); return; } submit(v); };
    if (s === 'stance' || s === 'hold') { }
  }
  function moveStep(from, to) { var Q = RUN.q, x = Q.order.splice(from, 1)[0]; if (to > from) to--; Q.order.splice(to, 0, x); return Q.order; }
  function submit(v) {
    var Q = RUN.q, it = Q.it, s = Q.stages[Q.si], ok = false, fb = root.querySelector('.q-fb'), msg = '';
    if (s === 'deck') { var need = it.cards; ok = need.every(function (c) { return v.indexOf(c) >= 0; }) && v.length <= need.length + CFG.toolsExtra; msg = ok ? 'Right tools.' : v.length > need.length + CFG.toolsExtra ? 'You emptied the toolbox on the floor.' : 'Missing a card you need.'; }
    else if (s === 'num') { var r = checkNum(it, Q.p, v.v, v.u); if (r.refuse) { toast(r.refuse); return; } ok = r.ok; msg = ok ? 'Number and unit check out.' : (r.why || it.wrong); }
    else if (s === 'order') { var want = it.steps(Q.p); ok = v.length === want.length && v.every(function (x, i) { return x === want[i]; }); msg = ok ? 'Plan holds.' : 'Plan leaks: check the order and the traps.'; }
    else if (s === 'line') { ok = v === it.bad; msg = ok ? 'That\u2019s the line.' : 'That line is fine. Look again.'; }
    else { var list = s === 'mc' || s === 'stance' ? it.opts : s === 'follow' ? it.follow.opts : s === 'predict' ? it.predict.opts : s === 'why' ? it.why : it.hold.opts; ok = !!list[v].ok; msg = list[v].trap && !ok ? list[v].trap : ''; if (s === 'stance') Q.pushLine = list[v].push; }
    Q.parts.push(ok);
    if (!ok) turbulence();
    if (s === 'predict') { sim(it.sim, it.predict.reveal, function () { advance(msg); }); return; }
    advance(msg);
  }
  function advance(msg) {
    var Q = RUN.q, fb = root.querySelector('.q-fb');
    if (msg) fb.innerHTML = '<p class="part-msg ' + (Q.parts[Q.parts.length - 1] ? 'good' : 'bad') + '">' + esc(msg) + '</p>';
    Q.si++;
    if (Q.si < Q.stages.length) { stage(); if (window.KIA_MATH) KIA_MATH.render(root); return; }
    finishQ();
  }
  function creditOf(Q) {
    var c, P = Q.parts;
    if (Q.it.fmt === 'argue') c = P[1] ? 1 : P[0] ? 0.5 : 0;
    else { var right = P.filter(Boolean).length; c = right === P.length ? 1 : (P[0] && right >= P.length / 2 ? 0.5 : 0); }
    if (Q.hint) c = Math.min(c, CFG.hintCredit);
    return c;
  }
  function finishQ(skipped) {
    var Q = RUN.q, it = Q.it, c = skipped ? 0 : creditOf(Q); Q.done = true; RUN.credits.push(c); if (skipped) RUN.skipped++;
    root.querySelector('.q-stage').innerHTML = ''; root.querySelector('[data-hint]').disabled = true;
    var verdict = c === 1 ? 'ON COURSE · DEPTH +1' : c === 0.5 ? 'PARTIAL · DEPTH +0.5' : 'PRESSURE SPIKE · DEPTH +0';
    var fb = root.querySelector('.q-fb');
    fb.innerHTML += '<div class="verdict ' + (c === 1 ? 'good' : c ? 'mid' : 'bad') + '"><h3>' + verdict + '</h3>' + (c < 1 ? '<p>Mira: “' + esc(it.wrong) + '”</p>' : '<p>Mira: “Fine. Next.”</p>') +
      (it.built ? '<p><b>BUILT STEP</b> ' + esc(it.built) + '</p>' : '') + '<ol class="sol">' + it.sol(Q.p).map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ol><p><b>KEY</b> ' + esc(it.insight) + '</p>' +
      '<button type="button" class="btn" data-next>' + (RUN.i < RUN.items.length - 1 ? 'NEXT QUESTION →' : 'SURFACE · RESULTS') + '</button></div>';
    fb.querySelector('[data-next]').onclick = function () { api.next(); };
    if (window.KIA_MATH) KIA_MATH.render(fb);
  }
  function turbulence() { var c = root.querySelector('.q-card'); if (!c) return; c.classList.remove('shake'); void c.offsetWidth; c.classList.add('shake'); var f = el('div', 'flash'); document.body.appendChild(f); setTimeout(function () { f.remove(); }, 260); }
  function sim(name, reveal, cb) {
    var box = root.querySelector('.q-stage'); box.innerHTML = '<div class="sim"><canvas width="560" height="220" aria-hidden="true"></canvas><p class="reveal" aria-live="polite"></p></div>';
    var cv = box.querySelector('canvas'), x = cv.getContext('2d'), t0 = performance.now(), dur = 1600;
    function ball(cx, cy, r, col) { x.fillStyle = col || '#178f86'; x.beginPath(); x.arc(cx, cy, Math.max(1, r), 0, 7); x.fill(); x.strokeStyle = '#D97706'; x.lineWidth = 4; x.stroke(); }
    function fr(now) {
      var f = Math.min(1, (now - t0) / dur); x.fillStyle = '#0c2630'; x.fillRect(0, 0, 560, 220);
      if (name === 'pond') { if (f < 0.8) ball(280, 110, 50 * Math.cbrt(1 + f * 0.08)); else for (var i = 0; i < 20; i++) { x.fillStyle = i % 2 ? '#FBBF24' : '#3fe0cf'; x.beginPath(); x.arc(280 + Math.cos(i) * 90 * (f - 0.6), 110 + Math.sin(i) * 90 * (f - 0.6), 4, 0, 7); x.fill(); } }
      else if (name === 'double') { ball(150, 110, 35, '#178f86'); ball(390, 110, 70, f > 0.4 ? 'rgb(' + Math.round(13 + 140 * f) + ',' + Math.round(148 - 60 * f) + ',136)' : '#178f86'); }
      else if (name === 'depth') { x.fillStyle = 'rgba(255,255,255,' + (0.1 + f * 0.2) + ')'; ball(200, 110, 50); x.fillStyle = 'rgba(255,255,255,.7)'; x.beginPath(); x.arc(400, 110, 40 * Math.cbrt(1 - 0.75 * f), 0, 7); x.fill(); }
      else if (name === 'rain') { ball(170, 120, 40 + f * 4); x.strokeStyle = '#a3e635'; x.lineWidth = 6; x.strokeRect(122, 72, 96, 96); if (f < 0.75) ball(400, 120, 40 * (1 + f * 0.1)); else { x.fillStyle = '#FBBF24'; for (var j = 0; j < 14; j++) { x.beginPath(); x.arc(400 + Math.cos(j) * 70 * f, 120 + Math.sin(j) * 70 * f, 4, 0, 7); x.fill(); } } }
      else { var g1 = 60, g2 = 60 * (1 + 1.09 * f); x.fillStyle = '#3fe0cf'; x.fillRect(150, 200 - g1, 50, g1); x.fillStyle = '#EA580C'; x.fillRect(360, 200 - g2, 50, g2); }
      if (f < 1) requestAnimationFrame(fr); else { box.querySelector('.reveal').textContent = reveal; setTimeout(cb, 500); }
    }
    requestAnimationFrame(fr);
  }
  function results() {
    RUN.over = true; ribbon();
    var t = RUN.cfg, score = RUN.credits.reduce(function (a, b) { return a + b; }, 0), cleared = score >= t.pass, perfect = score === RUN.items.length && RUN.skipped === 0;
    var wasViable = K.viableOf(CHN), wasVent = K.tierOpen('vent', CHN);
    K.rideResult(t.key, score, cleared, perfect, CHN);
    var missed = []; RUN.items.forEach(function (it, i) { if (RUN.credits[i] < 1) it.cards.forEach(function (c) { if (missed.indexOf(c) < 0) missed.push(c); }); });
    var h = '<div class="ride-results panel"><h1>' + (cleared ? 'SURFACED · CLEARED' : 'NOT TODAY') + '</h1><p class="score">' + score + ' / ' + RUN.items.length + ' depth · needed ' + t.pass + ' in the ' + t.name + (RUN.skipped ? ' · ' + RUN.skipped + ' skipped' : '') + '</p>';
    if (cleared && t.certifies) h += '<p class="viable-stamp">' + (CHN === 2 ? 'CHEMISTRY · STABLE ✓' : 'MEMBRANE · VIABLE ✓') + '</p>' + (!wasViable ? '<p class="mira-line">Mira (half-smile): “' + D.certLine + '”</p>' : '');
    if (cleared && t.key === 'savanna' && !wasVent) h += '<p class="mira-line">“' + D.perfectLine + '”</p>';
    if (cleared && t.key === 'vent') h += '<p class="mira-line">“' + D.topLine + '”</p>';
    if (missed.length) h += '<h3>REVIEW THESE LIFE CODE CARDS</h3><div class="row gap">' + missed.map(function (c) { var cd = KIA_DECK.byId[c]; return cd ? '<a class="btn ghost small" href="' + R + 'deck/index.html?from=' + (CHN === 3 ? 'ride-ch3' : CHN === 2 ? 'ride-ch2' : 'ride') + '#' + c + '">' + cd.title.replace(/<[^>]+>/g, '') + '</a>' : ''; }).join('') + '</div>';
    h += '<div class="row gap" style="margin-top:1rem"><button type="button" class="btn" data-home>ALL TIERS</button><button type="button" class="btn teal" data-again>DIVE AGAIN</button></div></div>';
    root.innerHTML = h;
    root.querySelector('[data-home]').onclick = home; root.querySelector('[data-again]').onclick = function () { begin(t.key); };
  }
  var api = {
    start: function (tier, seed, ids, splash) { if (splash) begin(tier, seed, ids); else start(tier, seed || 1, ids); return RUN; },
    home: home,
    state: function () { return RUN ? { tier: RUN.tier, i: RUN.i, n: RUN.items.length, ids: RUN.items.map(function (x) { return x.id; }), credits: RUN.credits.slice(), fuel: RUN.fuel, over: RUN.over, stage: RUN.q ? RUN.q.stages[RUN.q.si] : null, done: RUN.q ? RUN.q.done : false } : null; },
    plug: function () { if (!RUN || RUN.over || RUN.q.done) return false; var Q = RUN.q; while (!Q.done) { var s = Q.stages[Q.si], c = correctFor(Q.it, Q.p, s); if (s === 'predict') { Q.parts.push(true); Q.si++; if (Q.si >= Q.stages.length) finishQ(); continue; } submit(c); } return true; },
    wrong: function () { if (!RUN || RUN.over || RUN.q.done) return false; var Q = RUN.q; while (!Q.done) { var s = Q.stages[Q.si], it = Q.it; if (s === 'predict') { Q.parts.push(false); Q.si++; if (Q.si >= Q.stages.length) finishQ(); continue; } var c = correctFor(it, Q.p, s), w;
        if (s === 'deck') w = []; else if (s === 'num') w = { v: c.v * 3.7 + 1, u: c.u }; else if (s === 'order') w = it.decoys(Q.p).slice(); else if (s === 'line') w = (c + 1) % it.lines(Q.p).length; else w = c === 0 ? 1 : 0;
        if (s === 'deck') { Q.parts.push(false); Q.si++; if (Q.si >= Q.stages.length) finishQ(); else stage(); continue; } submit(w); } return true; },
    hint: function () { var b = root.querySelector('[data-hint]'); if (b) b.click(); },
    next: function () { if (!RUN) return; if (!RUN.q.done) return; if (RUN.i < RUN.items.length - 1) { RUN.i++; question(); KIASH.top(); } else results(); },
    skip: function () { if (!RUN || RUN.over) return; if (!RUN.q.done) finishQ(true); api.next(); },
    key: function () { return RUN && !RUN.over ? keyFor(RUN.q.it, RUN.seed) : null; },
    moveStep: moveStep, splash: function (k, cb) { return KIA_SPLASH.play(k, cb || function () { }); }
  };
  window.KIA_RIDE = api;
  home();
})();
