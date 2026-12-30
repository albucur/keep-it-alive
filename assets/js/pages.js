/* Keep It Alive · pages.js · shortcut pages: WET LABS & FIELD TRIALS, ALL MIRA ASKS, Chapter I picker, SPECIMEN DRAWER list + record */
(function () {
  'use strict';
  var K = window.KIA, A = window.KIA_ADMIN, R = K.root();
  var LES = [
    { id: 'f1', code: 'I.1', title: 'Oil and Water', anchor: 'Robert Hooke (1665)', toy: 'BUBBLE BUILDER · SELF-ASSEMBLY', field: 'DETERGENT DRIFT', blurb: 'Grease, water and a wall that builds itself.' },
    { id: 'f2', code: 'I.2', title: 'Bigger Is Not Better', anchor: 'Antonie van Leeuwenhoek (1674–1676)', toy: 'BUBBLE BUILDER · SIZE LIMIT', field: 'THE PLANKTON GRANT', blurb: 'Skin grows as r², hunger as r³. Somebody starves.' },
    { id: 'f3', code: 'I.3', title: 'The Water Rush', anchor: 'Leeuwenhoek and Hooke', toy: 'BUBBLE BUILDER · WATER RUSH', field: 'STORM, THEN SUN', blurb: 'Fresh water floods in. Pumps, a wall, or a pop.' }
  ];
  var TIERS = [['tide', 'Tide Pool', '0 m · 25 °C'], ['reef', 'Reef', '30 m · ≈ 4 atm'], ['savanna', 'Savanna', '35 °C · strong sun'], ['vent', 'Deep Vent', '2,500 m · 250 atm']];
  function ico(k) { return window.KIA_ICONS && KIA_ICONS.get(k) ? '<span class="t-ico">' + KIA_ICONS.get(k) + '</span>' : ''; }
  function el(t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
  function stars(n) { var s = '<span class="stars" aria-label="' + n + ' of 3 stars">'; for (var i = 0; i < 3; i++) s += i < n ? '★' : '<span class="off">★</span>'; return s + '</span>'; }
  function rideTile(host, from) {
    var open = K.tierOpen('tide'), st = K.state.ride;
    var t = el('div', 'tile' + (open ? '' : ' locked') + (K.state.viable ? ' done' : ''));
    var chips = TIERS.map(function (x) {
      var cloaked = x[0] === 'vent' && !K.tierOpen('vent');
      var s = st[x[0]].cleared ? ' ✓' : K.tierOpen(x[0]) ? '' : ' · sealed';
      return '<span class="chip ' + (st[x[0]].cleared ? 'teal' : '') + '">' + (cloaked ? '? · CLOAKED' : x[1] + s) + '</span>';
    }).join(' ');
    t.innerHTML = '<span class="t-badge">' + (K.state.viable ? 'VIABLE ✓' : open ? 'OPEN' : 'SEALED') + '</span><span class="t-code">' + ico('ride') + 'MIRA ASKS</span><span class="t-title">Chapter I · The Leaky Bubble</span>' +
      '<span class="t-sub">Tide Pool, then Reef, then Savanna. Think from first principles.</span><div class="row gap" style="margin:.3rem 0">' + chips + '</div>' +
      (open ? '<a class="btn amber" href="' + R + 'chapters/ch1/ride.html' + (from ? '?from=' + from : '') + '">START ROUNDS</a>' : '<p class="muted" style="margin:0"><i>Mira: “Finish the files. Then we\u2019ll see.”</i> (all three Shifts)</p>');
    host.appendChild(t);
  }
  function toys() {
    var host = document.getElementById('list');
    LES.forEach(function (l) {
      var open = K.lessonOpen(l.id), s = K.les(l.id);
      var sec = el('section', ''); sec.innerHTML = '<h2 style="margin-top:1.2rem">' + l.code + ' · ' + l.title + '</h2>';
      var g = el('div', 'grid');
      [['toy', 'WET LAB', l.toy, s.toy.stars], ['field', 'FIELD TRIAL', l.field, s.field.stars]].forEach(function (x) {
        var a = el(open ? 'a' : 'div', 'tile' + (open ? '' : ' locked') + (x[3] ? ' done' : ''));
        if (open) a.href = R + 'chapters/ch1/' + l.id + '/index.html?from=toys#' + x[0]; else a.setAttribute('aria-disabled', 'true');
        a.innerHTML = '<span class="t-badge">' + (open ? x[1] : 'SEALED') + '</span><span class="t-code">' + ico(x[0]) + l.code + ' · ' + x[1] + '</span><span class="t-title">' + x[2] + '</span>' + stars(x[3]);
        g.appendChild(a);
      });
      sec.appendChild(g); host.appendChild(sec);
    });
    LES2.forEach(function (l) {
      var open = K.lessonOpen(l.id), s = K.les(l.id);
      var sec = el('section', ''); sec.innerHTML = '<h2 style="margin-top:1.2rem">' + l.code + ' · ' + l.title + '</h2>';
      var g = el('div', 'grid');
      [['toy', 'WET LAB', l.toy, s.toy.stars], ['field', 'FIELD TRIAL', l.field, s.field.stars]].forEach(function (x) {
        var a = el(open ? 'a' : 'div', 'tile' + (open ? '' : ' locked') + (x[3] ? ' done' : ''));
        if (open) a.href = R + 'chapters/ch2/' + l.id + '/index.html?from=toys#' + x[0]; else a.setAttribute('aria-disabled', 'true');
        a.innerHTML = '<span class="t-badge">' + (open ? x[1] : 'SEALED') + '</span><span class="t-code">' + ico(x[0]) + l.code + ' · ' + x[1] + '</span><span class="t-title">' + x[2] + '</span>' + stars(x[3]);
        g.appendChild(a);
      });
      sec.appendChild(g); host.appendChild(sec);
    });
    LES3.forEach(function (l) {
      var open = K.lessonOpen(l.id), s = K.les(l.id);
      var sec = el('section', ''); sec.innerHTML = '<h2 style="margin-top:1.2rem">' + l.code + ' · ' + l.title + '</h2>';
      var g = el('div', 'grid');
      [['toy', 'WET LAB', l.toy, s.toy.stars], ['field', 'FIELD TRIAL', l.field, s.field.stars]].forEach(function (x) {
        var a = el(open ? 'a' : 'div', 'tile' + (open ? '' : ' locked') + (x[3] ? ' done' : ''));
        if (open) a.href = R + 'chapters/ch3/' + l.id + '/index.html?from=toys#' + x[0]; else a.setAttribute('aria-disabled', 'true');
        a.innerHTML = '<span class="t-badge">' + (open ? x[1] : 'SEALED') + '</span><span class="t-code">' + ico(x[0]) + l.code + ' · ' + x[1] + '</span><span class="t-title">' + x[2] + '</span>' + stars(x[3]);
        g.appendChild(a);
      });
      sec.appendChild(g); host.appendChild(sec);
    });
    LES4.forEach(function (l) {
      var open = K.lessonOpen(l.id), s = K.les(l.id);
      var sec = el('section', ''); sec.innerHTML = '<h2 style="margin-top:1.2rem">' + l.code + ' · ' + l.title + '</h2>';
      var g = el('div', 'grid');
      [['toy', 'WET LAB', l.toy, s.toy.stars], ['field', 'FIELD TRIAL', l.field, s.field.stars]].forEach(function (x) {
        var a = el(open ? 'a' : 'div', 'tile' + (open ? '' : ' locked') + (x[3] ? ' done' : ''));
        if (open) a.href = R + 'chapters/ch4/' + l.id + '/index.html?from=toys#' + x[0]; else a.setAttribute('aria-disabled', 'true');
        a.innerHTML = '<span class="t-badge">' + (open ? x[1] : 'SEALED') + '</span><span class="t-code">' + ico(x[0]) + l.code + ' · ' + x[1] + '</span><span class="t-title">' + x[2] + '</span>' + stars(x[3]);
        g.appendChild(a);
      });
      sec.appendChild(g); host.appendChild(sec);
    });
    LES5.forEach(function (l) {
      var open = K.lessonOpen(l.id), s = K.les(l.id);
      var sec = el('section', ''); sec.innerHTML = '<h2 style="margin-top:1.2rem">' + l.code + ' · ' + l.title + '</h2>';
      var g = el('div', 'grid');
      [['toy', 'WET LAB', l.toy, s.toy.stars], ['field', 'FIELD TRIAL', l.field, s.field.stars]].forEach(function (x) {
        var a = el(open ? 'a' : 'div', 'tile' + (open ? '' : ' locked') + (x[3] ? ' done' : ''));
        if (open) a.href = R + 'chapters/ch5/' + l.id + '/index.html?from=toys#' + x[0]; else a.setAttribute('aria-disabled', 'true');
        a.innerHTML = '<span class="t-badge">' + (open ? x[1] : 'SEALED') + '</span><span class="t-code">' + ico(x[0]) + l.code + ' · ' + x[1] + '</span><span class="t-title">' + x[2] + '</span>' + stars(x[3]);
        g.appendChild(a);
      });
      sec.appendChild(g); host.appendChild(sec);
    });
  }
  function checkrides() {
    var host = document.getElementById('list'); rideTile(host, 'checkrides'); rideTile2(host, 'checkrides'); rideTile3(host, 'checkrides'); rideTile4(host, 'checkrides'); rideTile5(host, 'checkrides');
    var g = el('div', 'grid'); g.style.marginTop = '1rem';
    g.appendChild(rideTile13('checkrides')); g.appendChild(rideTile14('checkrides'));
    host.appendChild(g);
  }
  function ch1() {
    var host = document.getElementById('lessons');
    LES.forEach(function (l) {
      var open = K.lessonOpen(l.id), s = K.les(l.id), done = K.lessonDone(l.id);
      var a = el(open ? 'a' : 'div', 'tile' + (open ? '' : ' locked') + (done ? ' done' : ''));
      if (open) a.href = l.id + '/index.html'; else a.setAttribute('aria-disabled', 'true');
      a.innerHTML = '<img class="shift-thumb" src="../../assets/art/ch01/ch01-s' + l.id.slice(1) + '-thumb.webp" alt="" width="1152" height="864" loading="lazy"><span class="t-badge">' + (done ? 'DONE' : open ? 'OPEN' : 'SEALED') + '</span><span class="t-code">' + ico('story') + l.code + ' · ' + l.anchor + '</span><span class="t-title">' + l.title + '</span><span class="t-sub">' + l.blurb + '</span><span class="t-sub">WET LAB ' + stars(s.toy.stars) + ' · FIELD ' + stars(s.field.stars) + '</span>';
      host.appendChild(a);
    });
    rideTile(document.getElementById('ride'), '');
    var hero = document.getElementById('ch-hero-art'), chDone = K.chapterDone();
    if (hero) { hero.src = '../../assets/art/ch01/' + (chDone ? 'ch01-close' : 'ch01-open') + '.webp'; hero.alt = chDone ? 'Chapter I closing art: the Organism floats intact at dusk while The Leak sulks at the tray' : 'Chapter I opening art: dawn in THE TANK bay, the keepers lean over a tide-pool tray where a glowing cloud drifts apart'; }
    var close = document.getElementById('ch-close');
    if (close) {
      close.hidden = false;
      close.innerHTML = chDone
        ? '<img src="../../assets/art/ch01/ch01-close.webp" alt="Chapter I closing art: at dusk the Organism floats intact as a glossy amber-walled bubble with a teal glow, pumps lit along its wall, while The Leak sulks at the edge of the tray" width="1152" height="864"><div><div class="sh-kicker">CHAPTER I · CLOSING</div><h2>Alive. For now.</h2><p class="muted">The Organism holds its wall, stays small enough to feed, and bails water nonstop. Mira allows a rare half-smile.</p></div>'
        : '<div class="ch-close-locked"><div class="sh-kicker">CHAPTER I · CLOSING</div><p class="muted" style="margin:0">The closing scene appears once all three Shifts are <span class="stable">✓ STABLE</span>.</p></div>';
    }
    drawer(document.getElementById('drawer'), true);
  }

  var LES2 = [
    { id: 'g1', code: 'II.1', title: 'The Strange Liquid', anchor: 'Cavendish and Lavoisier (1766–1783)', toy: 'WATER BENCH', field: 'RINK CHECK', blurb: 'Why water is the liquid life runs on.' },
    { id: 'g2', code: 'II.2', title: 'Four Kinds of Brick', anchor: 'Emil Fischer (1890s–1906)', toy: 'FOOD TEST BENCH', field: 'PANTRY AUDIT', blurb: 'Small units, long chains, four kinds of job.' },
    { id: 'g3', code: 'II.3', title: 'The Catalyst Bench', anchor: 'Eduard Buchner (1897)', toy: 'ENZYME RATE RIG', field: 'FEVER IN THE KELP BAY', blurb: 'A folded pocket that lowers the hill.' },
    { id: 'g4', code: 'II.4', title: 'Doors and Gates', anchor: 'Singer and Nicolson (1972)', toy: 'MEMBRANE PERMEABILITY RIG', field: 'SUGAR-POOR POOL', blurb: 'What crosses alone, what needs a door, what costs ATP.' }
  ];
  function rideTile2(host, from) {
    var open = K.tierOpen('tide', 2), st = K.state.ride2 || {};
    var t = el('div', 'tile' + (open ? '' : ' locked') + (K.state.viable2 ? ' done' : ''));
    var chips = TIERS.map(function (x) {
      var s = st[x[0]] || {};
      var cloaked = x[0] === 'vent' && !K.tierOpen('vent', 2);
      var lab = s.cleared ? ' ✓' : K.tierOpen(x[0], 2) ? '' : ' · sealed';
      return '<span class="chip ' + (s.cleared ? 'teal' : '') + '">' + (cloaked ? '? · CLOAKED' : x[1] + lab) + '</span>';
    }).join(' ');
    t.innerHTML = '<span class="t-badge">' + (K.state.viable2 ? 'STABLE ✓' : open ? 'OPEN' : 'SEALED') + '</span><span class="t-code">' + ico('ride') + 'MIRA ASKS</span><span class="t-title">Chapter II · The Chemical Workshop</span>' +
      '<span class="t-sub">Tide Pool, then Reef, then Savanna Deck. Deep Vent opens once Savanna Deck is passed.</span><div class="row gap" style="margin:.3rem 0">' + chips + '</div>' +
      (open ? '<a class="btn amber" href="' + R + 'chapters/ch2/ride.html' + (from ? '?from=' + from : '') + '">START ROUNDS</a>' : '<p class="muted" style="margin:0"><i>Mira: “Finish the files. Then we’ll see.”</i> (all four Shifts)</p>');
    host.appendChild(t);
  }
  function ch2() {
    var host = document.getElementById('lessons');
    LES2.forEach(function (l) {
      var open = K.lessonOpen(l.id), s = K.les(l.id), done = K.lessonDone(l.id);
      var a = el(open ? 'a' : 'div', 'tile' + (open ? '' : ' locked') + (done ? ' done' : ''));
      if (open) a.href = l.id + '/index.html'; else a.setAttribute('aria-disabled', 'true');
      a.innerHTML = '<img class="shift-thumb" src="../../assets/art/ch02/ch02-s' + l.id.slice(1) + '-thumb.webp" alt="" width="1152" height="864" loading="lazy"><span class="t-badge">' + (done ? 'DONE' : open ? 'OPEN' : 'SEALED') + '</span><span class="t-code">' + ico('story') + l.code + ' · ' + l.anchor + '</span><span class="t-title">' + l.title + '</span><span class="t-sub">' + l.blurb + '</span><span class="t-sub">WET LAB ' + stars(s.toy.stars) + ' · FIELD ' + stars(s.field.stars) + '</span>';
      host.appendChild(a);
    });
    rideTile2(document.getElementById('ride'), '');
    var hero = document.getElementById('ch-hero-art'), chDone = K.chapter2Done();
    if (hero) { hero.src = '../../assets/art/ch02/' + (chDone ? 'ch02-close' : 'ch02-open') + '.webp'; hero.alt = chDone ? 'Chapter II closing art: the night bench with finished colour tests and the Organism’s wall studded with teal doors' : 'Chapter II opening art: the sunlit wet-lab bench with the keepers and a protein hologram'; }
    var close = document.getElementById('ch-close');
    if (close) {
      close.hidden = false;
      close.innerHTML = chDone
        ? '<img src="../../assets/art/ch02/ch02-close.webp" alt="Chapter II closing art: night bench under warm lamps, finished colour tests, the Organism’s amber wall studded with tiny teal doors" width="1152" height="864"><div><div class="sh-kicker">CHAPTER II · CLOSING</div><h2>Doors, enzymes, bricks.</h2><p class="muted">The Organism can eat, build and react. Mira: “Next, someone has to pay for all of it.”</p></div>'
        : '<div class="ch-close-locked"><div class="sh-kicker">CHAPTER II · CLOSING</div><p class="muted" style="margin:0">The closing scene appears once all four Shifts are <span class="stable">✓ STABLE</span>.</p></div>';
    }
    drawer(document.getElementById('drawer'), true);
  }
  var LES3 = [
    { id: 'h1', code: 'III.1', title: 'Slow Fire', anchor: 'Lavoisier and Laplace (1782–83)', toy: 'CALORIMETER REPLAY', field: 'NIGHT WATCH LEDGER', blurb: 'Respiration is slow combustion, measured in meltwater and oxygen.' },
    { id: 'h2', code: 'III.2', title: 'The Energy Coin', anchor: 'Lohmann (1929) & Lipmann (1941)', toy: 'ATP GLOW TEST', field: 'PAY THE PUMP', blurb: 'Heat cannot build; one rechargeable coin pays every uphill job.' },
    { id: 'h3', code: 'III.3', title: 'The Proton Dam', anchor: 'Peter Mitchell (1961–1978)', toy: 'PROTON DAM', field: 'PLUG THE LEAK', blurb: 'Pump protons across the inner membrane and spin ATP synthase.' },
    { id: 'h4', code: 'III.4', title: 'Running on Empty', anchor: 'Louis Pasteur (1850s–1860s)', toy: 'YEAST RESPIROMETER', field: 'CHASE WITHOUT AIR', blurb: 'Backup power without oxygen: fast, wasteful, and short-lived.' }
  ];
  function rideTile3(host, from) {
    var open = K.tierOpen('tide', 3), st = K.state.ride3 || {};
    var t = el('div', 'tile' + (open ? '' : ' locked') + (K.state.viable3 ? ' done' : ''));
    var chips = TIERS.map(function (x) {
      var cloaked = x[0] === 'vent' && !K.tierOpen('vent', 3);
      var s = st[x[0]] && st[x[0]].cleared ? ' ✓' : K.tierOpen(x[0], 3) ? '' : ' · sealed';
      return '<span class="chip ' + (st[x[0]] && st[x[0]].cleared ? 'teal' : '') + '">' + (cloaked ? '? · CLOAKED' : x[1] + s) + '</span>';
    }).join(' ');
    t.innerHTML = '<span class="t-badge">' + (K.state.viable3 ? 'STABLE ✓' : open ? 'OPEN' : 'SEALED') + '</span><span class="t-code">' + ico('ride') + 'MIRA ASKS</span><span class="t-title">Chapter III · Power Plant</span>' +
      '<span class="t-sub">Tide Pool, then Reef, then Savanna. Balance the energy ledger.</span><div class="row gap" style="margin:.3rem 0">' + chips + '</div>' +
      (open ? '<a class="btn amber" href="' + R + 'chapters/ch3/ride.html' + (from ? '?from=' + from : '') + '">START ROUNDS</a>' : '<p class="muted" style="margin:0"><i>Mira: “Finish the files. Then we’ll see.”</i> (all four Shifts)</p>');
    host.appendChild(t);
  }
  function ch3() {
    var host = document.getElementById('lessons');
    LES3.forEach(function (l) {
      var open = K.lessonOpen(l.id), s = K.les(l.id), done = K.lessonDone(l.id);
      var a = el(open ? 'a' : 'div', 'tile' + (open ? '' : ' locked') + (done ? ' done' : ''));
      if (open) a.href = l.id + '/index.html'; else a.setAttribute('aria-disabled', 'true');
      a.innerHTML = '<img class="shift-thumb" src="../../assets/art/ch03/ch03-s' + l.id.slice(1) + '-thumb.webp" alt="" width="1152" height="864" loading="lazy"><span class="t-badge">' + (done ? 'DONE' : open ? 'OPEN' : 'SEALED') + '</span><span class="t-code">' + ico('story') + l.code + ' · ' + l.anchor + '</span><span class="t-title">' + l.title + '</span><span class="t-sub">' + l.blurb + '</span><span class="t-sub">WET LAB ' + stars(s.toy.stars) + ' · FIELD ' + stars(s.field.stars) + '</span>';
      host.appendChild(a);
    });
    rideTile3(document.getElementById('ride'), '');
    var hero = document.getElementById('ch-hero-art'), chDone = K.chapter3Done();
    if (hero) { hero.src = '../../assets/art/ch03/' + (chDone ? 'ch03-close' : 'ch03-open') + '.webp'; hero.alt = chDone ? 'Chapter III closing art: glowing mitochondrion cutaway with spinning ATP synthase turbines while The Drain frowns at his ledger' : 'Chapter III opening art: deep-vent sub-bay with respirometer, yeast flasks and The Drain holding his ledger'; }
    var close = document.getElementById('ch-close');
    if (close) {
      close.hidden = false;
      close.innerHTML = chDone
        ? '<img src="../../assets/art/ch03/ch03-close.webp" alt="Chapter III closing art: mitochondrion cutaway glowing teal as protons spin ATP synthase while The Drain frowns at his ledger" width="1152" height="864"><div><div class="sh-kicker">CHAPTER III · CLOSING</div><h2>Paid in full. Barely.</h2><p class="muted">Protons stream through spinning ATP synthase and the ledger balances — as long as oxygen holds.</p></div>'
        : '<div class="ch-close-locked"><div class="sh-kicker">CHAPTER III · CLOSING</div><p class="muted" style="margin:0">The closing scene appears once all four Shifts are <span class="stable">✓ STABLE</span>.</p></div>';
    }
    drawer(document.getElementById('drawer'), true);
  }
  var LES4 = [
    { id: 'i1', code: 'IV.1', title: 'Where Does the Tree Come From?', anchor: 'Van Helmont & Sachs (1648–1860s)', toy: 'LEAF SECTION MICROSCOPE', field: 'WILLOW CARBON AUDIT', blurb: 'A tree is mostly air rebuilt with sunlight; chloroplasts crowd the lit upper leaf.' },
    { id: 'i2', code: 'IV.2', title: 'Splitting Water', anchor: 'Ingenhousz & Engelmann (1779–1941)', toy: 'CHROMATOGRAPHY & LEAF DISKS', field: 'ACTION SPECTRUM BENCH', blurb: 'Oxygen comes from water; chlorophyll absorbs red and blue and reflects green.' },
    { id: 'i3', code: 'IV.3', title: 'Building Sugar', anchor: 'Hill, Calvin & Benson (1937–1950s)', toy: 'STARCH TEST ON LEAVES', field: 'LIMITING FACTORS TRACE', blurb: 'Light charges the carriers; carbon fixation builds sugar and stores starch.' },
    { id: 'i4', code: 'IV.4', title: 'Plumbing Without a Pump', anchor: 'Dixon, Joly & Darwin (1880–1928)', toy: 'POTOMETER & STOMATA PEEL', field: 'SAVANNA LEAF DESIGN', blurb: 'Cohesion–tension pulls water up xylem; stomata balance CO₂ intake and water loss.' }
  ];
  function rideTile4(host, from) {
    var open = K.tierOpen('tide', 4), st = K.state.ride4 || {};
    var t = el('div', 'tile' + (open ? '' : ' locked') + (K.state.viable4 ? ' done' : ''));
    var chips = TIERS.map(function (x) {
      var cloaked = x[0] === 'vent' && !K.tierOpen('vent', 4);
      var s = st[x[0]] && st[x[0]].cleared ? ' ✓' : K.tierOpen(x[0], 4) ? '' : ' · sealed';
      return '<span class="chip ' + (st[x[0]] && st[x[0]].cleared ? 'teal' : '') + '">' + (cloaked ? '? · CLOAKED' : x[1] + s) + '</span>';
    }).join(' ');
    t.innerHTML = '<span class="t-badge">' + (K.state.viable4 ? 'STABLE ✓' : open ? 'OPEN' : 'SEALED') + '</span><span class="t-code">' + ico('ride') + 'MIRA ASKS</span><span class="t-title">Chapter IV · Catching Light</span>' +
      '<span class="t-sub">Tide Pool, then Reef, then Savanna Deck. Feed the Tank on light.</span><div class="row gap" style="margin:.3rem 0">' + chips + '</div>' +
      (open ? '<a class="btn amber" href="' + R + 'chapters/ch4/ride.html' + (from ? '?from=' + from : '') + '">START ROUNDS</a>' : '<p class="muted" style="margin:0"><i>Mira: “Finish the files. Then we’ll see.”</i> (all four Shifts)</p>');
    host.appendChild(t);
  }
  function ch4() {
    var host = document.getElementById('lessons');
    LES4.forEach(function (l) {
      var open = K.lessonOpen(l.id), s = K.les(l.id), done = K.lessonDone(l.id);
      var a = el(open ? 'a' : 'div', 'tile' + (open ? '' : ' locked') + (done ? ' done' : ''));
      if (open) a.href = l.id + '/index.html'; else a.setAttribute('aria-disabled', 'true');
      a.innerHTML = '<img class="shift-thumb" src="../../assets/art/ch04/ch04-s' + l.id.slice(1) + '-thumb.webp" alt="" width="1152" height="864" loading="lazy"><span class="t-badge">' + (done ? 'DONE' : open ? 'OPEN' : 'SEALED') + '</span><span class="t-code">' + ico('story') + l.code + ' · ' + l.anchor + '</span><span class="t-title">' + l.title + '</span><span class="t-sub">' + l.blurb + '</span><span class="t-sub">WET LAB ' + stars(s.toy.stars) + ' · FIELD ' + stars(s.field.stars) + '</span>';
      host.appendChild(a);
    });
    rideTile4(document.getElementById('ride'), '');
    var hero = document.getElementById('ch-hero-art'), chDone = K.chapter4Done();
    if (hero) { hero.src = '../../assets/art/ch04/' + (chDone ? 'ch04-close' : 'ch04-open') + '.webp'; hero.alt = chDone ? 'Chapter IV closing art: dusk over the kelp tank with cutaway leaf, glowing chloroplasts, pondweed bubbles, and xylem tubes' : 'Chapter IV opening art: sunlit kelp-forest tank at midday with pondweed funnel and {P} holding a leaf to the light'; }
    var close = document.getElementById('ch-close');
    if (close) {
      close.hidden = false;
      close.innerHTML = chDone
        ? '<img src="../../assets/art/ch04/ch04-close.webp" alt="Chapter IV closing art: dusk over the kelp tank with glowing chloroplasts, pondweed oxygen bubbles, and xylem tubes" width="1152" height="864"><div><div class="sh-kicker">CHAPTER IV · CLOSING</div><h2>It eats light.</h2><p class="muted">Indirectly, expensively, brilliantly — chloroplasts fix carbon, water climbs xylem under tension, and oxygen rises from the kelp tank.</p></div>'
        : '<div class="ch-close-locked"><div class="sh-kicker">CHAPTER IV · CLOSING</div><p class="muted" style="margin:0">The closing scene appears once all four Shifts are <span class="stable">✓ STABLE</span>.</p></div>';
    }
    drawer(document.getElementById('drawer'), true);
  }
  var LES5 = [
    { id: 'j1', code: 'V.1', title: 'What Carries the Recipe?', anchor: 'Avery (1944) & Hershey–Chase (1952)', toy: 'DNA EXTRACTION', field: 'THE BLENDER AUDIT', blurb: 'Remove candidates one by one and follow the label: DNA carries heredity.' },
    { id: 'j2', code: 'V.2', title: 'Photo 51 and the Copy', anchor: 'Franklin (1952) & Meselson–Stahl (1958)', toy: 'DIFFRACTION & DENSITY BANDS', field: 'CHARGAFF & BANDS', blurb: 'A complementary double helix copies semi-conservatively: one old strand, one new.' },
    { id: 'j3', code: 'V.3', title: 'Reading the Recipe', anchor: 'Beadle–Tatum (1941) & Nirenberg (1961)', toy: 'CODON WHEEL DECODER', field: 'FRAME SHIFT ALERT', blurb: 'DNA → mRNA → ribosome: a triplet code with synonyms builds proteins.' },
    { id: 'j4', code: 'V.4', title: 'Switches and Typos', anchor: 'Jacob–Monod (1961) & McClintock', toy: 'SWITCH PLATES', field: 'OPERON LINE CHANGES', blurb: 'Same DNA, different active switches; mutations can be silent, harmful, or useful.' }
  ];
  function rideTile5(host, from) {
    var open = K.tierOpen('tide', 5), st = K.state.ride5 || {};
    var t = el('div', 'tile' + (open ? '' : ' locked') + (K.state.viable5 ? ' done' : ''));
    var chips = TIERS.map(function (x) {
      var cloaked = x[0] === 'vent' && !K.tierOpen('vent', 5);
      var s = st[x[0]] && st[x[0]].cleared ? ' ✓' : K.tierOpen(x[0], 5) ? '' : ' · sealed';
      return '<span class="chip ' + (st[x[0]] && st[x[0]].cleared ? 'teal' : '') + '">' + (cloaked ? '? · CLOAKED' : x[1] + s) + '</span>';
    }).join(' ');
    t.innerHTML = '<span class="t-badge">' + (K.state.viable5 ? 'STABLE ✓' : open ? 'OPEN' : 'SEALED') + '</span><span class="t-code">' + ico('ride') + 'MIRA ASKS</span><span class="t-title">Chapter V · The Code and the Copy</span>' +
      '<span class="t-sub">Tide Pool, then Reef, then Savanna Deck. Keep the recipe faithful.</span><div class="row gap" style="margin:.3rem 0">' + chips + '</div>' +
      (open ? '<a class="btn amber" href="' + R + 'chapters/ch5/ride.html' + (from ? '?from=' + from : '') + '">START ROUNDS</a>' : '<p class="muted" style="margin:0"><i>Mira: “Finish the files. Then we’ll see.”</i> (all four Shifts)</p>');
    host.appendChild(t);
  }
  function ch5() {
    var host = document.getElementById('lessons');
    LES5.forEach(function (l) {
      var open = K.lessonOpen(l.id), s = K.les(l.id), done = K.lessonDone(l.id);
      var a = el(open ? 'a' : 'div', 'tile' + (open ? '' : ' locked') + (done ? ' done' : ''));
      if (open) a.href = l.id + '/index.html'; else a.setAttribute('aria-disabled', 'true');
      a.innerHTML = '<img class="shift-thumb" src="../../assets/art/ch05/ch05-s' + l.id.slice(1) + '-thumb.webp" alt="" width="1152" height="864" loading="lazy"><span class="t-badge">' + (done ? 'DONE' : open ? 'OPEN' : 'SEALED') + '</span><span class="t-code">' + ico('story') + l.code + ' · ' + l.anchor + '</span><span class="t-title">' + l.title + '</span><span class="t-sub">' + l.blurb + '</span><span class="t-sub">WET LAB ' + stars(s.toy.stars) + ' · FIELD ' + stars(s.field.stars) + '</span>';
      host.appendChild(a);
    });
    rideTile5(document.getElementById('ride'), '');
    var hero = document.getElementById('ch-hero-art'), chDone = K.chapter5Done();
    if (hero) { hero.src = '../../assets/art/ch05/' + (chDone ? 'ch05-close' : 'ch05-open') + '.webp'; hero.alt = chDone ? 'Chapter V closing art: dawn molecular lab with double helix unwinding beside a ribosome model' : 'Chapter V opening art: darkened molecular lab with strawberry DNA and X-ray diffraction photo'; }
    var close = document.getElementById('ch-close');
    if (close) {
      close.hidden = false;
      close.innerHTML = chDone
        ? '<img src="../../assets/art/ch05/ch05-close.webp" alt="Chapter V closing art: dawn molecular lab with double helix unwinding beside a ribosome model" width="1152" height="864"><div><div class="sh-kicker">CHAPTER V · CLOSING</div><h2>Copied, read, switched.</h2><p class="muted">Now the Organism can have daughters that work — with faithful semi-conservative copies, a triplet code, and smart switches.</p></div>'
        : '<div class="ch-close-locked"><div class="sh-kicker">CHAPTER V · CLOSING</div><p class="muted" style="margin:0">The closing scene appears once all four Shifts are <span class="stable">✓ STABLE</span>.</p></div>';
    }
    drawer(document.getElementById('drawer'), true);
  }
  function gateOpen(r) { return K.preview() || K.lessonDone(r.gate); }
  var LES6 = [
    { id: 'k1', code: 'VI.1', title: 'One Becomes Two', anchor: 'Flemming (1882) & Virchow (1855)', toy: 'ROOT-TIP SQUASH', field: 'MITOTIC INDEX', blurb: 'Copy DNA first, line up chromosomes, and split sister chromatids cleanly.' },
    { id: 'k2', code: 'VI.2', title: 'Checkpoints', anchor: 'Boveri (1914) & Hartwell–Nurse–Hunt', toy: 'CHECKPOINT INSPECTOR', field: 'RUNAWAY DIVISION', blurb: 'Check size, DNA copy, and attachment; failed checks let damaged cells divide.' },
    { id: 'k3', code: 'VI.3', title: 'Shuffle the Deck', anchor: 'Weismann & van Beneden (1883)', toy: 'MEIOSIS SLIDES & COIN FLIPS', field: 'HALF & SHUFFLED', blurb: 'Meiosis halves chromosome count and shuffles traits by crossing over and independent assortment.' }
  ];
  function rideTile6(from) {
    var open = K.tierOpen('tide', 6), st = K.state.ride6 || {};
    var tiers = K.TIERS.map(function (t) {
      var r = st[t] || {};
      return '<span class="chip ' + (r.cleared ? 'ok' : K.tierOpen(t, 6) ? 'amber' : '') + '">' + t.toUpperCase() + (r.cleared ? ' ✓' : '') + '</span>';
    }).join(' ');
    return el('div', 'panel ride-tile' + (open ? '' : ' locked'),
      '<div class="t-code">' + ico('ride') + 'MIRA ASKS · CHAPTER VI</div>' +
      '<h2 style="margin:.25rem 0 .4rem">Splitting and Shuffling — Chapter Rounds</h2>' +
      '<div style="margin:.4rem 0 .8rem">' + tiers + '</div>' +
      (open ? '<a class="btn amber" href="' + R + 'chapters/ch6/ride.html' + (from ? '?from=' + from : '') + '">START ROUNDS</a>' : '<p class="muted" style="margin:0"><i>Mira: “Finish the files. Then we’ll see.”</i> (all three Shifts)</p>'));
  }
  function ch6() {
    var g = document.getElementById('lessons');
    LES6.forEach(function (l) {
      var open = K.lessonOpen(l.id), s = K.les(l.id), done = K.lessonDone(l.id);
      var a = el('a', 'tile' + (open ? '' : ' locked'));
      if (open) a.href = l.id + '/index.html?from=ch6'; else a.setAttribute('aria-disabled', 'true');
      a.innerHTML = '<span class="t-code">' + l.code + ' · ' + l.anchor + '</span>' +
        '<span class="t-title">' + l.title + '</span>' +
        '<span class="t-sub">' + l.blurb + '</span>' +
        '<span class="t-meta">' + (done ? '<span class="stable">✓ STABLE</span>' : open ? 'OPEN' : 'LOCKED') + ' · Wet Lab ' + stars(s.toy.stars) + ' · Field ' + stars(s.field.stars) + '</span>';
      g.appendChild(a);
    });
    document.getElementById('ride').appendChild(rideTile6('ch6'));
    var cl = document.getElementById('ch-close');
    if (cl) {
      var done6 = K.chapter6Done() || K.preview();
      cl.hidden = false;
      cl.innerHTML = done6
        ? '<img src="../../assets/art/ch06/ch06-close.webp" alt="Chapter VI closing art: paired screens of mitosis and meiosis beside Pip sticky notes" width="1152" height="864"><div><div class="sh-kicker">CHAPTER VI · CLOSING</div><h2>Same dance, different ending.</h2><p class="muted">Mitosis keeps the recipe intact for growth and repair; meiosis halves and shuffles it so daughters can adapt.</p></div>'
        : '<div class="ch-close-locked"><div class="sh-kicker">CHAPTER VI · CLOSING</div><p class="muted" style="margin:0">The closing scene appears once all three Shifts are <span class="stable">✓ STABLE</span>.</p></div>';
    }
    drawer(document.getElementById('drawer'), 'ch6');
  }
  var LES7 = [
    { id: 'l1', code: 'VII.1', title: 'Pea Counts', anchor: 'Mendel (1866) & 1900 Rediscovery', toy: 'COUNTING BENCH', field: 'PUNNETT & CHI-SQUARE', blurb: 'Traits travel in discrete packets (alleles); hidden recessive traits return near 3:1.' },
    { id: 'l2', code: 'VII.2', title: 'Genes Ride Chromosomes', anchor: 'Sutton, Boveri, Morgan & Sturtevant', toy: 'FRUIT FLY SCOPE', field: 'LINKAGE & MAP UNITS', blurb: 'Linked genes ride the same chromosome; recombination frequency maps their distance.' },
    { id: 'l3', code: 'VII.3', title: 'Family Trees', anchor: 'Garrod (1902) & Royal Pedigrees', toy: 'PEDIGREE PUZZLES', field: 'PEDIGREE DETECTIVE', blurb: 'Read inheritance across generations; one contradiction rules out a hypothesis.' },
    { id: 'l4', code: 'VII.4', title: 'Beyond Simple Dominance', anchor: 'Landsteiner (1901) & Nilsson-Ehle (1909)', toy: 'BLOOD-TYPE CARD LAB', field: 'ABO & POLYGENIC', blurb: 'Incomplete dominance, codominance, multiple alleles, and polygenic ranges still obey discrete packets.' }
  ];
  function rideTile7(from) {
    var open = K.tierOpen('tide', 7), st = K.state.ride7 || {};
    var tiers = K.TIERS.map(function (t) {
      var r = st[t] || {};
      return '<span class="chip ' + (r.cleared ? 'ok' : K.tierOpen(t, 7) ? 'amber' : '') + '">' + t.toUpperCase() + (r.cleared ? ' ✓' : '') + '</span>';
    }).join(' ');
    return el('div', 'panel ride-tile' + (open ? '' : ' locked'),
      '<div class="t-code">' + ico('ride') + 'MIRA ASKS · CHAPTER VII</div>' +
      '<h2 style="margin:.25rem 0 .4rem">Packets, Not Paint — Chapter Rounds</h2>' +
      '<div style="margin:.4rem 0 .8rem">' + tiers + '</div>' +
      (open ? '<a class="btn amber" href="' + R + 'chapters/ch7/ride.html' + (from ? '?from=' + from : '') + '">START ROUNDS</a>' : '<p class="muted" style="margin:0"><i>Mira: “Finish the files. Then we’ll see.”</i> (all four Shifts)</p>'));
  }
  function ch7() {
    var g = document.getElementById('lessons');
    LES7.forEach(function (l) {
      var open = K.lessonOpen(l.id), s = K.les(l.id), done = K.lessonDone(l.id);
      var a = el('a', 'tile' + (open ? '' : ' locked'));
      if (open) a.href = l.id + '/index.html?from=ch7'; else a.setAttribute('aria-disabled', 'true');
      a.innerHTML = '<span class="t-code">' + l.code + ' · ' + l.anchor + '</span>' +
        '<span class="t-title">' + l.title + '</span>' +
        '<span class="t-sub">' + l.blurb + '</span>' +
        '<span class="t-meta">' + (done ? '<span class="stable">✓ STABLE</span>' : open ? 'OPEN' : 'LOCKED') + ' · Wet Lab ' + stars(s.toy.stars) + ' · Field ' + stars(s.field.stars) + '</span>';
      g.appendChild(a);
    });
    document.getElementById('ride').appendChild(rideTile7('ch7'));
    var cl = document.getElementById('ch-close');
    if (cl) {
      var done7 = K.chapter7Done() || K.preview();
      cl.hidden = false;
      cl.innerHTML = done7
        ? '<img src="../../assets/art/ch07/ch07-close.webp" alt="Chapter VII closing art: evening greenhouse with family-tree chart of tank fish pinned to the wall" width="1152" height="864"><div><div class="sh-kicker">CHAPTER VII · CLOSING</div><h2>Packets, not paint.</h2><p class="muted">Traits do not wash out in a blend — they travel in discrete alleles that can hide, ride chromosomes together, and combine into rich patterns.</p></div>'
        : '<div class="ch-close-locked"><div class="sh-kicker">CHAPTER VII · CLOSING</div><p class="muted" style="margin:0">The closing scene appears once all four Shifts are <span class="stable">✓ STABLE</span>.</p></div>';
    }
    drawer(document.getElementById('drawer'), 'ch7');
  }
  var LES8 = [
    { id: 'm1', code: 'VIII.1', title: 'The Energy-per-Gene Wall', anchor: 'Margulis (1967) & Lane–Martin', toy: 'SCALE COMPARISON', field: 'GRATICULE & SCALE', blurb: 'Outer-membrane SA:V caps bacterial energy per gene — complexity needed a partner.' },
    { id: 'm2', code: 'VIII.2', title: 'Swallowed, Not Digested', anchor: 'Mereschkowski (1905) & Margulis', toy: 'EVIDENCE TABLE', field: 'ENDOSYMBIOSIS CASE', blurb: 'Double membranes, circular DNA, 70S ribosomes, and binary fission prove bacterial origins.' },
    { id: 'm3', code: 'VIII.3', title: 'Tour Inside the Cell', anchor: 'Schleiden–Schwann & Palade (1974)', toy: 'STAINING LAB', field: 'CELL POSTAL SERVICE', blurb: 'Organelles separate incompatible jobs into specialised eukaryotic compartments.' }
  ];
  function rideTile8(from) {
    var open = K.tierOpen('tide', 8), st = K.state.ride8 || {};
    var tiers = K.TIERS.map(function (t) {
      var r = st[t] || {};
      return '<span class="chip ' + (r.cleared ? 'ok' : K.tierOpen(t, 8) ? 'amber' : '') + '">' + t.toUpperCase() + (r.cleared ? ' ✓' : '') + '</span>';
    }).join(' ');
    return el('div', 'panel ride-tile' + (open ? '' : ' locked'),
      '<div class="t-code">' + ico('ride') + 'MIRA ASKS · CHAPTER VIII</div>' +
      '<h2 style="margin:.25rem 0 .4rem">The Merger — Chapter Rounds</h2>' +
      '<div style="margin:.4rem 0 .8rem">' + tiers + '</div>' +
      (open ? '<a class="btn amber" href="' + R + 'chapters/ch8/ride.html' + (from ? '?from=' + from : '') + '">START ROUNDS</a>' : '<p class="muted" style="margin:0"><i>Mira: “Finish the files. Then we’ll see.”</i> (all three Shifts)</p>'));
  }
  function ch8() {
    var g = document.getElementById('lessons');
    LES8.forEach(function (l) {
      var open = K.lessonOpen(l.id), s = K.les(l.id), done = K.lessonDone(l.id);
      var a = el('a', 'tile' + (open ? '' : ' locked'));
      if (open) a.href = l.id + '/index.html?from=ch8'; else a.setAttribute('aria-disabled', 'true');
      a.innerHTML = '<span class="t-code">' + l.code + ' · ' + l.anchor + '</span>' +
        '<span class="t-title">' + l.title + '</span>' +
        '<span class="t-sub">' + l.blurb + '</span>' +
        '<span class="t-meta">' + (done ? '<span class="stable">✓ STABLE</span>' : open ? 'OPEN' : 'LOCKED') + ' · Wet Lab ' + stars(s.toy.stars) + ' · Field ' + stars(s.field.stars) + '</span>';
      g.appendChild(a);
    });
    document.getElementById('ride').appendChild(rideTile8('ch8'));
    var cl = document.getElementById('ch-close');
    if (cl) {
      var done8 = K.chapter8Done() || K.preview();
      cl.hidden = false;
      cl.innerHTML = done8
        ? '<img src="../../assets/art/ch08/ch08-close.webp" alt="Chapter VIII closing art: rear view of Avi and Mira looking into the Tank" width="1152" height="864"><div><div class="sh-kicker">CHAPTER VIII · CLOSING</div><h2>It didn’t invent a power plant. It moved in with one.</h2><p class="muted">Endosymbiosis broke the energy-per-gene ceiling and opened the door to compartmentalised eukaryotic life.</p><svg viewBox="0 0 480 120" width="100%" style="display:block;max-height:130px;margin-top:.5rem;font-family:\'Plex Mono\',monospace;font-weight:700" role="img" aria-label="Animal vs Plant Eukaryote cell comparison monitor"><rect x="4" y="4" width="228" height="112" rx="10" fill="#081d26" stroke="#3fe0cf" stroke-width="2"/><text x="118" y="28" fill="#3fe0cf" font-size="16" text-anchor="middle">ANIMAL EUKARYOTE</text><circle cx="64" cy="70" r="24" fill="#183f52" stroke="#f2b84b" stroke-width="2"/><text x="64" y="76" fill="#f2b84b" font-size="16" text-anchor="middle">Nuc</text><ellipse cx="158" cy="60" rx="34" ry="14" fill="#2d1d16" stroke="#ff6b6b" stroke-width="2"/><text x="158" y="66" fill="#eaf4f4" font-size="16" text-anchor="middle">Mito</text><text x="158" y="98" fill="#93aeb6" font-size="16" text-anchor="middle">ER · Golgi · Lyso</text><rect x="248" y="4" width="228" height="112" rx="6" fill="#081d26" stroke="#5be08c" stroke-width="3"/><text x="362" y="28" fill="#5be08c" font-size="16" text-anchor="middle">PLANT EUKARYOTE</text><circle cx="298" cy="70" r="22" fill="#183f52" stroke="#f2b84b" stroke-width="2"/><text x="298" y="76" fill="#f2b84b" font-size="16" text-anchor="middle">Nuc</text><ellipse cx="394" cy="56" rx="38" ry="14" fill="#103624" stroke="#5be08c" stroke-width="2"/><text x="394" y="62" fill="#5be08c" font-size="16" text-anchor="middle">Chloro</text><text x="394" y="98" fill="#93aeb6" font-size="16" text-anchor="middle">Wall · Mito · Vac</text></svg></div>'
        : '<div class="ch-close-locked"><div class="sh-kicker">CHAPTER VIII · CLOSING</div><p class="muted" style="margin:0">The closing scene appears once all three Shifts are <span class="stable">✓ STABLE</span>.</p></div>';
    }
    drawer(document.getElementById('drawer'), 'ch8');
  }
  var LES9 = [
    { id: 'n1', code: 'IX.1', title: 'The Grinder’s Ledger', anchor: 'Wallace, Darwin, Hardy & Kettlewell', toy: 'BEAD-BAG & DATA', field: 'HARDY–WEINBERG AUDIT', blurb: 'Natural selection shifts fit traits; genetic drift swings small populations; Hardy–Weinberg is the baseline.' },
    { id: 'n2', code: 'IX.2', title: 'Splitting Lineages', anchor: 'Darwin’s Tree & the Grants’ Finches', toy: 'CLADOGRAM BUILDER', field: 'CLADE & SEQUENCE CHECK', blurb: 'Separated populations diverge into species; read kinship from shared derived features and DNA, not costumes.' },
    { id: 'n3', code: 'IX.3', title: 'Three Domains and the Small', anchor: 'Woese–Fox (1977) & Pasteur', toy: 'POND-WATER SURVEY', field: 'THREE DOMAINS & BIOGENESIS', blurb: 'Most life is microbial: Bacteria, Archaea, and Eukarya — and living things come only from living things.' },
    { id: 'n4', code: 'IX.4', title: 'Fungi, Plants, Animals', anchor: 'Linnaeus (1735) & Whittaker (1969)', toy: 'SPECIMEN COMPARISON', field: 'KINGDOMS & BODY PLANS', blurb: 'Sort eukaryotic kingdoms by nutrition mode and body plan; fungi are closer kin to animals than to plants.' }
  ];
  function rideTile9(from) {
    var open = K.tierOpen('tide', 9), st = K.state.ride9 || {};
    var cleared = ['tide', 'reef', 'savanna', 'vent'].filter(function (t) { return st[t] && st[t].cleared; }).length;
    var v = K.viableOf(9);
    var box = el('div', 'panel ride-card' + (open ? '' : ' locked'));
    box.innerHTML = '<div><div class="sh-kicker">CHAPTER IX · MIRA ASKS</div><h2>Chapter Rounds · The Tree of Life</h2>' +
      '<p class="muted">' + (v ? '<span class="stable">✓ STABLE</span> · ' : '') + cleared + ' / 4 depths cleared.</p></div>' +
      (open ? '<a class="btn amber" href="' + R + 'chapters/ch9/ride.html' + (from ? '?from=' + from : '') + '">START ROUNDS</a>' : '<p class="muted" style="margin:0"><i>Mira: “Finish the files. Then we’ll see.”</i> (all four Shifts)</p>');
    return box;
  }
  function ch9() {
    var g = document.getElementById('lessons');
    LES9.forEach(function (l) {
      var open = K.lessonOpen(l.id), s = K.les(l.id), done = K.lessonDone(l.id);
      var a = el(open ? 'a' : 'div', 'tile lesson-tile' + (open ? '' : ' locked') + (done ? ' done' : ''));
      if (open) a.href = l.id + '/index.html?from=ch9'; else a.setAttribute('aria-disabled', 'true');
      a.innerHTML = '<img class="t-thumb" src="../../assets/art/ch09/ch09-s' + l.id.slice(1) + '-thumb.webp" alt="" width="1152" height="864">' +
        '<span class="t-badge">' + (done ? '✓ STABLE' : open ? 'OPEN' : 'SEALED') + '</span>' +
        '<span class="t-code">' + l.code + ' · ' + l.anchor + '</span>' +
        '<span class="t-title">' + l.title + '</span>' +
        '<p class="muted" style="margin:.35rem 0 0">' + l.blurb + '</p>' + stars(s.toy.stars);
      g.appendChild(a);
    });
    document.getElementById('ride').appendChild(rideTile9('ch9'));
    var cl = document.getElementById('ch-close');
    if (cl) {
      var done9 = K.chapter9Done() || K.preview();
      cl.hidden = false;
      cl.innerHTML = done9
        ? '<img class="ch-close-img" src="../../assets/art/ch09/ch09-close.webp" alt="Chapter IX closing art: back-wall branching diagram filled with painted specimens from bacteria to animals joined by glowing teal lines" width="1152" height="864"><div><div class="sh-kicker">CHAPTER IX · CLOSING</div><h2>Everything Here Is Related.</h2><p class="muted">“Some just more recently than others.” Selection, drift, speciation, three domains, and body plans are <span class="stable">✓ STABLE</span>.</p></div>'
        : '<div class="ch-close-locked"><div class="sh-kicker">CHAPTER IX · CLOSING</div><p class="muted" style="margin:0">The closing scene appears once all four Shifts are <span class="stable">✓ STABLE</span>.</p></div>';
    }
    drawer(document.getElementById('drawer'), 'ch9');
  }
  var LES10 = [
    { id: 'o1', code: 'X.1', title: 'The Square-Cube Wall', anchor: 'Galileo (1638) & Cork Cold Case', toy: 'AGAR CUBE DIFFUSION', field: 'SQUARE-CUBE AUDIT', blurb: 'Doubling size 4× surface and 8× volume — big bodies must fold surfaces and build transport.' },
    { id: 'o2', code: 'X.2', title: 'Gills and Lungs', anchor: 'Malpighi (1661) & Countercurrent Flow', toy: 'GILL DISSECTION VIEW', field: 'COUNTERCURRENT CHECK', blurb: 'Opposing water and blood flow keeps an O₂ gradient across the whole gill; lungs stay internal and moist.' },
    { id: 'o3', code: 'X.3', title: 'The Pump and the Pipes', anchor: 'William Harvey (1628) & Malpighi', toy: 'HEART SPECIMEN & PULSE', field: 'HARVEY’S ARITHMETIC', blurb: 'One-way valves, arteries, veins, and one-cell-thick capillaries circulate blood continuously.' },
    { id: 'o4', code: 'X.4', title: 'Breaking Food Down', anchor: 'Spallanzani, Beaumont & Pavlov', toy: 'DIGESTION ENZYME LAB', field: 'ENZYME & VILLI AUDIT', blurb: 'Amylase, proteases, and lipases break food into absorbable molecules across folded intestinal villi.' }
  ];
  function rideTile10(from) {
    var open = K.tierOpen('tide', 10), st = K.state.ride10 || {};
    var cleared = ['tide', 'reef', 'savanna', 'vent'].filter(function (t) { return st[t] && st[t].cleared; }).length;
    var v = K.viableOf(10);
    var box = el('div', 'panel ride-card' + (open ? '' : ' locked'));
    box.innerHTML = '<div><div class="sh-kicker">CHAPTER X · MIRA ASKS</div><h2>Chapter Rounds · Too Big to Breathe</h2>' +
      '<p class="muted">' + (v ? '<span class="stable">✓ STABLE</span> · ' : '') + cleared + ' / 4 depths cleared.</p></div>' +
      (open ? '<a class="btn amber" href="' + R + 'chapters/ch10/ride.html' + (from ? '?from=' + from : '') + '">START ROUNDS</a>' : '<p class="muted" style="margin:0"><i>Mira: “Finish the files. Then we’ll see.”</i> (all four Shifts)</p>');
    return box;
  }
  function ch10() {
    var g = document.getElementById('lessons');
    LES10.forEach(function (l) {
      var open = K.lessonOpen(l.id), s = K.les(l.id), done = K.lessonDone(l.id);
      var a = el(open ? 'a' : 'div', 'tile lesson-tile' + (open ? '' : ' locked') + (done ? ' done' : ''));
      if (open) a.href = l.id + '/index.html?from=ch10'; else a.setAttribute('aria-disabled', 'true');
      a.innerHTML = '<img class="t-thumb" src="../../assets/art/ch10/ch10-s' + l.id.slice(1) + '-thumb.webp" alt="" width="1152" height="864">' +
        '<span class="t-badge">' + (done ? '✓ STABLE' : open ? 'OPEN' : 'SEALED') + '</span>' +
        '<span class="t-code">' + l.code + ' · ' + l.anchor + '</span>' +
        '<span class="t-title">' + l.title + '</span>' +
        '<p class="muted" style="margin:.35rem 0 0">' + l.blurb + '</p>' + stars(s.toy.stars);
      g.appendChild(a);
    });
    document.getElementById('ride').appendChild(rideTile10('ch10'));
    var cl = document.getElementById('ch-close');
    if (cl) {
      var done10 = K.chapter10Done() || K.preview();
      cl.hidden = false;
      cl.innerHTML = done10
        ? '<img class="ch-close-img" src="../../assets/art/ch10/ch10-close.webp" alt="Chapter X closing art: small fish-like vertebrate swimming in reef tank with glowing cutaway gills, beating heart, and branching vessels" width="1152" height="864"><div><div class="sh-kicker">CHAPTER X · CLOSING</div><h2>Big Bodies Build Around Diffusion.</h2><p class="muted">“Big bodies don’t beat diffusion. They build around it.” Folded exchange surfaces, countercurrent gills, one-way circulation, and enzymatic digestion are <span class="stable">✓ STABLE</span>.</p></div>'
        : '<div class="ch-close-locked"><div class="sh-kicker">CHAPTER X · CLOSING</div><p class="muted" style="margin:0">The closing scene appears once all four Shifts are <span class="stable">✓ STABLE</span>.</p></div>';
    }
    drawer(document.getElementById('drawer'), 'ch10');
  }

  var LESSONS11 = [
    { id: 'p1', code: 'XI.1', title: 'Standing Up and Pulling', anchor: 'Anning, Tiktaalik & Antagonistic Pairs', toy: 'BONE, JOINT & GRIP LAB', field: 'LEVER & PULL AUDIT', blurb: 'Muscles only pull — antagonistic pairs across skeletal levers hold up and move a land body.' },
    { id: 'p2', code: 'XI.2', title: 'Water on Land', anchor: 'Bernard, Cannon & the Nephron', toy: 'KIDNEY & CALIBRATION LAB', field: 'NEPHRON & ADH AUDIT', blurb: 'Nephrons filter blood, selectively reabsorb 100% of glucose, and adjust water with ADH.' },
    { id: 'p3', code: 'XI.3', title: 'Holding Temperature', anchor: 'Bernard, Cannon & Kleiber (1932)', toy: 'THERMOSTAT LAB', field: 'FEEDBACK & SCALING AUDIT', blurb: 'Negative feedback holds a dynamic set point while metabolic rate scales as mass to the 0.75 power.' },
    { id: 'p4', code: 'XI.4', title: 'Slow Signals: Hormones & Signalling', anchor: 'Bayliss, Starling, Banting, Best & Auxin', toy: 'HORMONE & SIGNALLING LAB', field: 'GLUCOSE & AUXIN AUDIT', blurb: 'Hormones, target receptors, insulin/glucagon feedback, quorum sensing, and plant phototropism.' }
  ];
  function rideTile11(from) {
    var open = K.chapter11Done() || K.preview();
    var box = el('div', 'ride-box');
    box.innerHTML = '<div><div class="sh-kicker">CHAPTER XI · MIRA ASKS</div><h2>Chapter Rounds · Out of Water &amp; Holding Steady</h2>' +
      '<p class="muted" style="margin:6px 0 0">' + (K.viableOf(11) ? '<span class="stable">✓ STABLE</span> · Savanna Deck passed. Deep Vent unlocked.' : 'Tide Pool → Reef → Savanna Deck → Deep Vent.') + '</p></div>' +
      (open ? '<a class="btn amber" href="' + R + 'chapters/ch11/ride.html' + (from ? '?from=' + from : '') + '">START ROUNDS</a>' : '<p class="muted" style="margin:0"><i>Mira: “Finish the files. Then we’ll see.”</i> (all four Shifts)</p>');
    return box;
  }
  function ch11() {
    var g = document.getElementById('lessons');
    LESSONS11.forEach(function (l) {
      var open = K.lessonOpen(l.id), s = K.les(l.id), done = K.lessonDone(l.id);
      var a = el(open ? 'a' : 'div', 'tile lesson-tile' + (open ? '' : ' locked') + (done ? ' done' : ''));
      if (open) a.href = l.id + '/index.html?from=ch11'; else a.setAttribute('aria-disabled', 'true');
      a.innerHTML = '<img class="t-thumb" src="../../assets/art/ch11/ch11-s' + l.id.slice(1) + '-thumb.webp" alt="" width="1152" height="864">' +
        '<span class="t-badge">' + (done ? '✓ STABLE' : open ? 'OPEN' : 'SEALED') + '</span>' +
        '<span class="t-code">' + l.code + ' · ' + l.anchor + '</span>' +
        '<span class="t-title">' + l.title + '</span>' +
        '<p class="muted" style="margin:.35rem 0 0">' + l.blurb + '</p>' + stars(s.toy.stars);
      g.appendChild(a);
    });
    document.getElementById('ride').appendChild(rideTile11('ch11'));
    var cl = document.getElementById('ch-close');
    if (cl) {
      var done11 = K.chapter11Done() || K.preview();
      cl.hidden = false;
      cl.innerHTML = done11
        ? '<img class="ch-close-img" src="../../assets/art/ch11/ch11-close.webp" alt="Chapter XI closing art: warm-bodied land vertebrate standing on savanna deck at sunset with glowing cutaway skeleton, kidney, and hormone glands" width="1152" height="864"><div><div class="sh-kicker">CHAPTER XI · CLOSING</div><h2>Staying Steady Is Automatic.</h2><p class="muted">“Staying steady is a full-time job. Luckily, it’s automatic.” Antagonistic levers, kidney osmoregulation, negative-feedback thermoregulation, and hormonal control are <span class="stable">✓ STABLE</span>.</p></div>'
        : '<div class="ch-close-locked"><div class="sh-kicker">CHAPTER XI · CLOSING</div><p class="muted" style="margin:0">The closing scene appears once all four Shifts are <span class="stable">✓ STABLE</span>.</p></div>';
    }
    drawer(document.getElementById('drawer'), 'ch11');
  }

  var LESSONS12 = [
    { id: 'q1', code: 'XII.1', title: 'Frog Legs and the Spike', anchor: 'Galvani, Volta, Hodgkin & Huxley', toy: 'REACTION TIMER & SPIKE MODEL', field: 'ACTION POTENTIAL AUDIT', blurb: 'Resting potential, threshold, all-or-nothing Na⁺/K⁺ action potentials, and fast myelinated axons.' },
    { id: 'q2', code: 'XII.2', title: 'Across the Gap', anchor: 'Loewi’s Frog Hearts & Sherrington', toy: 'SYNAPSE WET LAB', field: 'SYNAPSE & SUMMATION AUDIT', blurb: 'Neurotransmitters cross the synaptic cleft; excitatory and inhibitory inputs sum at the postsynaptic cell.' },
    { id: 'q3', code: 'XII.3', title: 'Senses and the Control Room', anchor: 'Müller, Cajal, Golgi & Reflex Arcs', toy: 'REFLEX & BLIND-SPOT LAB', field: 'REFLEX ARC AUDIT', blurb: 'Sensory receptors, optic blind spot, and fast spinal reflex arcs that bypass conscious delay.' },
    { id: 'q4', code: 'XII.4', title: 'Behaviour and Clocks', anchor: 'Tinbergen, Siffre & Hamilton', toy: 'CHOICE CHAMBER LAB', field: 'BEHAVIOUR & CLOCKS AUDIT', blurb: 'Innate sign-stimulus behaviours, learned plasticity, habituation, and internal circadian clocks.' }
  ];
  function rideTile12(from) {
    var open = K.chapter12Done() || K.preview();
    var box = el('div', 'ride-box');
    box.innerHTML = '<div><div class="sh-kicker">CHAPTER XII · MIRA ASKS</div><h2>Chapter Rounds · Fast Signals</h2>' +
      '<p class="muted" style="margin:6px 0 0">' + (K.viableOf(12) ? '<span class="stable">✓ STABLE</span> · Savanna Deck passed. Deep Vent unlocked.' : 'Tide Pool → Reef → Savanna Deck → Deep Vent.') + '</p></div>' +
      (open ? '<a class="btn amber" href="' + R + 'chapters/ch12/ride.html' + (from ? '?from=' + from : '') + '">START ROUNDS</a>' : '<p class="muted" style="margin:0"><i>Mira: “Finish the files. Then we’ll see.”</i> (all four Shifts)</p>');
    return box;
  }
  function ch12() {
    var g = document.getElementById('lessons');
    LESSONS12.forEach(function (l) {
      var open = K.lessonOpen(l.id), s = K.les(l.id), done = K.lessonDone(l.id);
      var a = el(open ? 'a' : 'div', 'tile lesson-tile' + (open ? '' : ' locked') + (done ? ' done' : ''));
      if (open) a.href = l.id + '/index.html?from=ch12'; else a.setAttribute('aria-disabled', 'true');
      a.innerHTML = '<img class="t-thumb" src="../../assets/art/ch12/ch12-s' + l.id.slice(1) + '-thumb.webp" alt="" width="1152" height="864">' +
        '<span class="t-badge">' + (done ? '✓ STABLE' : open ? 'OPEN' : 'SEALED') + '</span>' +
        '<span class="t-code">' + l.code + ' · ' + l.anchor + '</span>' +
        '<span class="t-title">' + l.title + '</span>' +
        '<p class="muted" style="margin:.35rem 0 0">' + l.blurb + '</p>' + stars(s.toy.stars);
      g.appendChild(a);
    });
    document.getElementById('ride').appendChild(rideTile12('ch12'));
    var cl = document.getElementById('ch-close');
    if (cl) {
      var done12 = K.chapter12Done() || K.preview();
      cl.hidden = false;
      cl.innerHTML = done12
        ? '<img class="ch-close-img" src="../../assets/art/ch12/ch12-close.webp" alt="Chapter XII closing art: Organism reacting instantly to a shadow with glowing myelinated nerve pathway from eye to brain to muscle" width="1152" height="864"><div><div class="sh-kicker">CHAPTER XII · CLOSING</div><h2>Fast Enough. Now Know What to Do.</h2><p class="muted">“Fast enough. Now it has to know what to do.” Action potentials, chemical synapses, spinal reflex arcs, and behaviour clocks are <span class="stable">✓ STABLE</span>.</p></div>'
        : '<div class="ch-close-locked"><div class="sh-kicker">CHAPTER XII · CLOSING</div><p class="muted" style="margin:0">The closing scene appears once all four Shifts are <span class="stable">✓ STABLE</span>.</p></div>';
    }
    drawer(document.getElementById('drawer'), 'ch12');
  }
  var LES13 = [
    { id: 'r1', code: 'XIII.1', title: 'Walls and Alarms', anchor: 'Metchnikoff’s Starfish & Pasteur', toy: 'BLOOD SMEAR LAB', field: 'BARRIER & PHAGOCYTE AUDIT', blurb: 'Physical and chemical barriers, inflammation, phagocytosis, and fast general innate immunity.' },
    { id: 'r2', code: 'XIII.2', title: 'Self, Not-Self and Memory', anchor: 'Jenner & Burnet’s Clonal Selection', toy: 'SHAPE-MATCHING MODEL', field: 'CLONAL SELECTION & MEMORY AUDIT', blurb: 'Antigens, antibodies, clonal selection, memory cells, vaccination, and self-tolerance.' },
    { id: 'r3', code: 'XIII.3', title: 'Infection and Resistance', anchor: 'Fleming, Marshall & Selection', toy: 'ANTIMICROBIAL PLATES LAB', field: 'RESISTANCE & SELECTION AUDIT', blurb: 'Observed zones of inhibition, natural selection for antibiotic resistance, and antigenic change.' }
  ];
  function rideTile13(from) {
    var open = K.chapter13Done() || K.preview();
    var t = el('div', 'tile' + (open ? '' : ' locked') + (K.viableOf(13) ? ' done' : ''));
    t.innerHTML = '<span class="t-badge">' + (K.viableOf(13) ? '✓ STABLE' : open ? 'OPEN' : 'SEALED') + '</span><span class="t-code">MIRA ASKS · CHAPTER XIII</span><span class="t-title">The Arms Race · 4 Rounds</span><p class="t-sub">Tide Pool · Reef · Savanna Deck (certifies) · Deep Vent (bonus)</p>' +
      (open ? '<a class="btn amber" href="' + R + 'chapters/ch13/ride.html' + (from ? '?from=' + from : '') + '">START ROUNDS</a>' : '<p class="muted" style="margin:0"><i>Mira: “Finish the files. Then we’ll see.”</i> (all three Shifts)</p>');
    return t;
  }
  function ch13() {
    var host = document.getElementById('lessons');
    LES13.forEach(function (l) {
      var open = K.lessonOpen(l.id), s = K.les(l.id), done = K.lessonDone(l.id);
      var a = el(open ? 'a' : 'div', 'tile' + (open ? '' : ' locked') + (done ? ' done' : ''));
      if (open) a.href = l.id + '/index.html?from=ch13'; else a.setAttribute('aria-disabled', 'true');
      a.innerHTML = '<img class="t-thumb" src="../../assets/art/ch13/ch13-s' + l.id.slice(1) + '-thumb.webp" alt="" width="1152" height="864">' +
        '<span class="t-badge">' + (done ? '✓ STABLE' : open ? 'OPEN' : 'SEALED') + '</span>' +
        '<span class="t-code">SHIFT ' + l.code + ' · ' + l.anchor + '</span>' +
        '<span class="t-title">' + l.title + '</span>' +
        '<p class="t-sub">' + l.blurb + '</p>' +
        '<span class="t-meta"><span>Wet Lab ' + stars(s.toy.stars) + '</span><span>Field Trial ' + stars(s.field.stars) + '</span></span>';
      host.appendChild(a);
    });
    document.getElementById('ride').appendChild(rideTile13('ch13'));
    var closeHost = document.getElementById('ch-close');
    if (closeHost) {
      var done13 = K.chapter13Done() || K.preview();
      closeHost.className = 'panel ch-close-card' + (done13 ? '' : ' locked');
      closeHost.innerHTML = done13
        ? '<div style="position:relative;display:inline-block;width:100%"><img class="ch-close-img" src="../../assets/art/ch13/ch13-close.webp" alt="Chapter XIII closing art: agar plate with antimicrobial disks, clear zones of inhibition, one resistant colony inside a zone, and Spore still present" width="1152" height="864"><svg viewBox="0 0 1152 864" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none" aria-hidden="true"><circle cx="480" cy="286" r="82" fill="none" stroke="#5ce1e6" stroke-width="4" stroke-dasharray="10 6"/><circle cx="664" cy="364" r="82" fill="none" stroke="#5ce1e6" stroke-width="4" stroke-dasharray="10 6"/><circle cx="344" cy="416" r="82" fill="none" stroke="#5ce1e6" stroke-width="4" stroke-dasharray="10 6"/><circle cx="466" cy="548" r="78" fill="none" stroke="#5ce1e6" stroke-width="4" stroke-dasharray="10 6"/><circle cx="660" cy="530" r="78" fill="none" stroke="#ff8a65" stroke-width="5"/><circle cx="664" cy="526" r="24" fill="none" stroke="#ffd166" stroke-width="4"/></svg></div><div><div class="sh-kicker">CHAPTER XIII · CLOSING</div><h2>We Win Rounds. Never the Whole War.</h2><p class="muted">“We win rounds. Never the whole war.” Innate barriers, adaptive memory, vaccination, and antibiotic stewardship are <span class="stable">✓ STABLE</span>.</p></div>'
        : '<div class="sh-kicker">CHAPTER XIII · CLOSING</div><h2>SEALED</h2><p class="muted">Complete Shifts XIII.1–XIII.3 to unlock the closing plate.</p>';
    }
    drawer(document.getElementById('drawer'), 'ch13');
  }
  var LES14 = [
    { id: 's1', code: 'F.1', title: 'Populations and Limits', anchor: 'Gause, Verhulst & Lincoln Index', toy: 'POPULATION COUNTS LAB', field: 'POPULATION & LINCOLN AUDIT', blurb: 'Exponential vs logistic growth, carrying capacity K, competitive exclusion, and mark–release–recapture.' },
    { id: 's2', code: 'F.2', title: 'Webs and Cycles', anchor: 'Lindeman, Simard & O₂ Curves', toy: 'FOOD WEB & OXYGEN LAB', field: 'ENERGY & CYCLES AUDIT', blurb: 'One-way 10% trophic energy flow, carbon & nutrient cycles, decomposers, and day–night dissolved O₂.' },
    { id: 's3', code: 'F.3', title: 'Niches, Stability and Change', anchor: 'MacArthur’s Warblers & Paine’s Starfish', toy: 'SPECIES TRANSECT LAB', field: 'NICHE & KEYSTONE AUDIT', blurb: 'Resource partitioning, keystone predators, biodiversity resilience, and systematic belt transects.' },
    { id: 's4', code: 'F.4', title: 'Synthesis · Keep It Alive', anchor: 'Cascades, Miller–Urey & Dawn', toy: 'CASCADE PREDICTOR LAB', field: 'SYSTEMS SYNTHESIS AUDIT', blurb: 'Interdependence across body systems and ecosystem links, cascade prediction, and open questions.' }
  ];
  function rideTile14(from) {
    var open = K.chapter14Done() || K.preview();
    var t = el('div', 'tile' + (open ? '' : ' locked') + (K.viableOf(14) ? ' done' : ''));
    t.innerHTML = '<span class="t-badge">' + (K.viableOf(14) ? '✓ COURSE COMPLETE' : open ? 'OPEN' : 'SEALED') + '</span><span class="t-code">MIRA ASKS · THE LONG NIGHT</span><span class="t-title">Course-Wide Final · 4 Rounds</span><p class="t-sub">Draws from Chapters I–XIII + Finale · Passing Savanna Deck certifies the whole course ✓ STABLE</p>' +
      (open ? '<a class="btn amber" href="' + R + 'chapters/fin/ride.html' + (from ? '?from=' + from : '') + '">ENTER THE LONG NIGHT</a>' : '<p class="muted" style="margin:0"><i>Mira: “Finish all four Finale parts. Then The Long Night opens.”</i></p>');
    return t;
  }
  function fin() {
    var host = document.getElementById('lessons');
    LES14.forEach(function (l) {
      var open = K.lessonOpen(l.id), s = K.les(l.id), done = K.lessonDone(l.id);
      var a = el(open ? 'a' : 'div', 'tile' + (open ? '' : ' locked') + (done ? ' done' : ''));
      if (open) a.href = l.id + '/index.html?from=fin'; else a.setAttribute('aria-disabled', 'true');
      a.innerHTML = '<img class="t-thumb" src="../../assets/art/fin/fin-s' + l.id.slice(1) + '-thumb.webp" alt="" width="1152" height="864">' +
        '<span class="t-badge">' + (done ? '✓ STABLE' : open ? 'OPEN' : 'SEALED') + '</span>' +
        '<span class="t-code">PART ' + l.code + ' · ' + l.anchor + '</span>' +
        '<span class="t-title">' + l.title + '</span>' +
        '<p class="t-sub">' + l.blurb + '</p>' +
        '<span class="t-meta"><span>Wet Lab ' + stars(s.toy.stars) + '</span><span>Field Trial ' + stars(s.field.stars) + '</span></span>';
      host.appendChild(a);
    });
    document.getElementById('ride').appendChild(rideTile14('fin'));
    var closeHost = document.getElementById('ch-close');
    if (closeHost) {
      var done14 = K.chapter14Done() || K.viableOf(14) || K.preview();
      closeHost.className = 'panel ch-close-card' + (done14 ? '' : ' locked');
      closeHost.innerHTML = done14
        ? '<img class="ch-close-img" src="../../assets/art/fin/fin-close.webp" alt="Dawn in Tidewell: all zones stable, the Organism alive in the living web, the thirteenth tardigrade revealed, and Mira’s first full smile" width="1152" height="864"><div><div class="sh-kicker">DAWN · COURSE COMPLETE · BONUS: 13/13 TARDIGRADES FOUND</div><h2>Alive — And Part of Something That Keeps It Alive.</h2><p class="muted">Mira gives her first full smile: “Alive. And this time, it’s part of something that keeps it alive.” Every zone from Tide Pool to Deep Vent is <span class="stable">✓ STABLE</span> — and all 13 hidden tardigrades have surfaced in the dawn light.</p></div>'
        : '<div class="sh-kicker">FINALE · DAWN</div><h2>SEALED</h2><p class="muted">Complete Parts F.1–F.4 and The Long Night to unlock Dawn and the 13/13 tardigrade reveal.</p>';
    }
    drawer(document.getElementById('drawer'), 'fin');
  }
  function drawer(host, half) {
    (window.KIA_RECORDS || []).forEach(function (r) {
      var open = gateOpen(r), from = half ? (/^s/.test(r.gate) ? '&from=fin' : /^r/.test(r.gate) ? '&from=ch13' : /^q/.test(r.gate) ? '&from=ch12' : /^p/.test(r.gate) ? '&from=ch11' : /^o/.test(r.gate) ? '&from=ch10' : /^n/.test(r.gate) ? '&from=ch9' : /^m/.test(r.gate) ? '&from=ch8' : /^l/.test(r.gate) ? '&from=ch7' : /^k/.test(r.gate) ? '&from=ch6' : /^j/.test(r.gate) ? '&from=ch5' : /^i/.test(r.gate) ? '&from=ch4' : /^h/.test(r.gate) ? '&from=ch3' : /^g/.test(r.gate) ? '&from=ch2' : '&from=ch1') : '';
      var a = el(open ? 'a' : 'div', 'tile drawer-card' + (half ? ' half' : '') + (open ? '' : ' locked'));
      if (open) a.href = R + 'archive/record.html?id=' + r.id + from; else a.setAttribute('aria-disabled', 'true');
      a.innerHTML = '<img src="' + R + r.thumb + '" alt="" class="dr-thumb' + (open ? '' : ' sealed') + '" loading="lazy" width="320" height="240"><span class="t-code">' + ico('drawer') + r.type + '</span><span class="t-title">' + r.title + '</span><span class="t-sub">' + (open ? (r.status || 'unlocked') : 'unlocks ' + r.unlock) + '</span>';
      host.appendChild(a);
    });
  }
  function archive() { drawer(document.getElementById('list'), false); }
  function record() {
    var id = new URL(location.href).searchParams.get('id'), r = (window.KIA_RECORDS || []).filter(function (x) { return x.id === id; })[0], host = document.getElementById('rec');
    if (!r) { host.innerHTML = '<p>That record is not in the drawer.</p>'; return; }
    if (!gateOpen(r)) { host.innerHTML = '<div class="panel"><h2>SEALED</h2><p>This file unlocks ' + r.unlock + '.</p></div>'; return; }
    host.innerHTML = '<article class="panel record"><div class="rec-art"><img src="' + R + r.thumb + '" alt="" class="rec-img" width="640" height="480"></div><div class="rec-text"><div class="rec-chips"><span class="chip amber">' + r.type + '</span>' + (r.status ? ' <span class="chip coral">' + r.status + '</span>' : '') + '</div><h1>' + r.title + '</h1><div class="rec-body">' + r.body.map(function (p) { return '<p>' + p + '</p>'; }).join('') + '<p class="rec-hook"><i>' + r.hook + '</i></p></div></div></article>';
    var ph = document.querySelector('main .page-head'); if (ph) ph.classList.add('rec-page-head');
    document.title = r.title.replace(/<[^>]+>/g, '') + ' · SPECIMEN DRAWER';
  }
  function retLink() {
    var rl = A.returnLink(), slot = document.getElementById('ret-slot');
  }
  var page = document.body.getAttribute('data-page');
  retLink();
  ({ toys: toys, checkrides: checkrides, ch1: ch1, ch2: ch2, ch3: ch3, ch4: ch4, ch5: ch5, ch6: ch6, ch7: ch7, ch8: ch8, ch9: ch9, ch10: ch10, ch11: ch11, ch12: ch12, ch13: ch13, fin: fin, archive: archive, record: record }[page] || function () { })();
  window.KIA_PAGES = { rideTile: rideTile, LES: LES };
})();
