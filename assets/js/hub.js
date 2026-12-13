/* Keep It Alive · hub.js · THE TANK: living cutaway of The Organism (9 organ zones), chapter tiles, status bar, hub buttons */
(function () {
  'use strict';
  var K = window.KIA, A = window.KIA_ADMIN;
  var CH = [
    ['I', 'The Leaky Bubble', 'MEMBRANE'], ['II', 'Power Plant', 'POWER (ATP)'], ['III', 'The Recipe and the Editor', 'GENOME'], ['IV', 'The Merger', 'PARTNERS'],
    ['V', 'Too Big to Breathe', 'PLUMBING'], ['VI', 'Crawling Out', 'FRAME'], ['VII', 'Running Hot', 'THERMOSTAT'], ['VIII', 'The Arms Race', 'DEFENCES'], ['IX', 'Thinking Meat', 'NERVES']
  ];
  function el(t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
  function toast(m) { var t = el('div', 'toast', m); document.body.appendChild(t); setTimeout(function () { t.remove(); }, 2400); }
  function tankSVG() {
    var done = K.REQ.filter(K.lessonDone).length, online = K.chapterDone(), viable = !!K.state.viable;
    var arcs = '';
    for (var i = 0; i < 3; i++) { var a0 = -90 + i * 120 + 4, a1 = a0 + 112, lit = K.lessonDone(K.REQ[i]); arcs += '<path d="' + arc(200, 285, 122, a0, a1) + '" stroke="' + (lit ? '#D97706' : '#9c8b6a') + '" stroke-width="' + (lit ? 10 : 6) + '" fill="none" stroke-linecap="round"' + (lit ? ' filter="url(#glow)"' : ' stroke-dasharray="6 7"') + '/>'; }
    var zones = [
      ['II', 'M150 236c-12-8-4-26 10-22 10 3 14 14 6 21-5 4-11 4-16 1z', 160, 228], ['III', 'M188 262c8-10 18 2 26-6 6 8-4 16 4 24-8 6-18-2-26 4-6-8 2-14-4-22z', 202, 272],
      ['IV', 'M246 226a10 10 0 1 0 20 0a10 10 0 1 0-20 0', 256, 226], ['V', 'M140 300c20-10 40 10 60 0s40-10 60 0', 200, 300], ['VI', 'M170 330l60 0M175 345l50 0M182 360l36 0', 200, 346],
      ['VII', 'M250 330a12 12 0 1 0 24 0a12 12 0 1 0-24 0', 262, 330], ['VIII', 'M128 352l12-10 4 14 10-12 4 14', 142, 350], ['IX', 'M200 190l0 22M200 212l-16 14M200 212l16 14M184 226l-8 10M216 226l8 10', 200, 214]
    ];
    var zs = zones.map(function (z) { var c = CH[['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX'].indexOf(z[0])]; return '<g class="zone locked" data-zone="' + z[0] + '" tabindex="0" role="button" aria-label="Zone ' + z[0] + ': ' + c[2] + ' · Chapter ' + z[0] + ' ' + c[1] + ' (upcoming)"><circle class="z-hit" cx="' + z[2] + '" cy="' + z[3] + '" r="22" fill="rgba(255,255,255,.02)" stroke="rgba(255,255,255,.25)" stroke-dasharray="3 4"/><path d="' + z[1] + '" stroke="#5EEAD4" stroke-width="3" fill="none" stroke-linecap="round"/><text x="' + z[2] + '" y="' + (z[3] + 36) + '" text-anchor="middle" font-size="11" font-family="ui-monospace,monospace" fill="#9fc7c0">' + z[0] + '</text></g>'; }).join('');
    var specks = ''; for (var s = 0; s < 22; s++) { var an = s * 2.39996, rr = 95 * Math.sqrt((s + 0.5) / 22); specks += '<circle class="speck" cx="' + (200 + Math.cos(an) * rr).toFixed(1) + '" cy="' + (285 + Math.sin(an) * rr).toFixed(1) + '" r="3" fill="' + ['#E8735A', '#FBBF24', '#a7f3d0'][s % 3] + '" style="animation-delay:' + (s * 0.17).toFixed(2) + 's"/>'; }
    var bubbles = ''; for (var b = 0; b < 9; b++) bubbles += '<circle class="rise" cx="' + (90 + b * 27) + '" cy="520" r="' + (3 + b % 3) + '" fill="rgba(255,255,255,.35)" style="animation-delay:' + (b * 0.9).toFixed(1) + 's"/>';
    return '<svg class="tank-svg" viewBox="0 0 400 580" role="group" aria-label="THE TANK: The Organism with nine organ zones">' +
      '<defs><linearGradient id="tw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b6f7d"/><stop offset="1" stop-color="#0f2937"/></linearGradient>' +
      '<radialGradient id="org" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#7ff0dd"/><stop offset=".7" stop-color="#0D9488"/><stop offset="1" stop-color="#0b5f58"/></radialGradient>' +
      '<filter id="glow"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>' +
      '<rect x="60" y="30" width="280" height="510" rx="70" fill="url(#tw)" stroke="#e8dcc4" stroke-width="4"/>' +
      '<rect x="54" y="78" width="292" height="14" rx="5" fill="#b8892f"/><rect x="54" y="478" width="292" height="14" rx="5" fill="#b8892f"/>' + bubbles +
      '<g class="zone' + '" data-zone="I" tabindex="0" role="button" aria-label="Zone I: MEMBRANE · Chapter I The Leaky Bubble · ' + (online ? 'SYSTEM ONLINE' : done + ' of 3 lessons') + '">' +
      '<circle class="z-hit" cx="200" cy="285" r="130" fill="rgba(0,0,0,0)" stroke="none"/>' +
      '<circle cx="200" cy="285" r="116" fill="url(#org)" opacity="' + (online ? 0.95 : 0.55 + done * 0.12) + '"/>' + specks + arcs +
      '<text x="200" y="152" text-anchor="middle" font-size="12" font-weight="800" font-family="ui-monospace,monospace" fill="' + (online ? '#6ee7b7' : '#cfe9e4') + '">I · MEMBRANE' + (online ? ' · SYSTEM ONLINE' : '') + '</text></g>' +
      zs +
      (viable ? '<g class="stamp" transform="rotate(-12 200 430)"><rect x="118" y="408" width="164" height="44" rx="8" fill="none" stroke="#10B981" stroke-width="4"/><text x="200" y="438" text-anchor="middle" font-size="22" font-weight="900" font-family="ui-monospace,monospace" fill="#10B981">VIABLE ✓</text></g>' : '') +
      '</svg>';
  }
  function arc(cx, cy, r, a0, a1) { var p = function (a) { var t = a * Math.PI / 180; return (cx + r * Math.cos(t)).toFixed(1) + ' ' + (cy + r * Math.sin(t)).toFixed(1); }; return 'M' + p(a0) + ' A' + r + ' ' + r + ' 0 0 1 ' + p(a1); }
  function render() {
    var tank = document.getElementById('tank'); tank.innerHTML = tankSVG();
    tank.querySelectorAll('.zone').forEach(function (z) {
      var go = function () { var id = z.getAttribute('data-zone'); if (id === 'I') location.href = 'chapters/ch1/index.html'; else { var c = CH[['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX'].indexOf(id)]; toast('Zone ' + id + ' · ' + c[2] + ': Chapter ' + id + ', ' + c[1] + ', is upcoming.'); } };
      z.addEventListener('click', go); z.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    });
    var done = K.REQ.filter(K.lessonDone).length, st = K.state;
    var tierTxt = st.ride.savanna.cleared ? 'MIRA ASKS · SAVANNA CLEARED' : st.ride.reef.cleared ? 'MIRA ASKS · REEF CLEARED' : st.ride.tide.cleared ? 'MIRA ASKS · TIDE POOL CLEARED' : K.chapterDone() ? 'MIRA ASKS · OPEN' : 'MIRA ASKS · SEALED';
    document.getElementById('status').innerHTML = '<span class="chip teal">LESSONS ' + done + ' / 3</span><span class="chip amber">★ ' + K.stars() + ' / 18</span><span class="chip ' + (K.chapterDone() ? 'teal' : '') + '">MEMBRANE · ' + (K.chapterDone() ? 'SYSTEM ONLINE' : 'OFFLINE') + '</span><span class="chip">' + tierTxt + '</span>' + (st.viable ? '<span class="chip teal">VIABLE ✓</span>' : '') + (K.readOnly ? '<span class="chip coral">PREVIEW · NOT SAVED</span>' : '');
    var tiles = document.getElementById('chapters'); tiles.innerHTML = '';
    CH.forEach(function (c, i) {
      var a = el(i === 0 ? 'a' : 'div', 'tile' + (i === 0 ? (K.chapterDone() ? ' done' : '') : ' locked'));
      if (i === 0) a.href = 'chapters/ch1/index.html';
      a.innerHTML = '<span class="t-badge">' + (i === 0 ? (K.chapterDone() ? 'ONLINE' : done + '/3') : 'UPCOMING') + '</span><span class="t-code">CHAPTER ' + c[0] + '</span><span class="t-title">' + c[1] + '</span><span class="t-sub">unlocks ' + c[2] + (i === 0 && st.viable ? ' · VIABLE ✓' : '') + '</span>';
      if (i) a.setAttribute('aria-disabled', 'true');
      tiles.appendChild(a);
    });
    var fin = el('div', 'tile locked', '<span class="t-badge">UPCOMING</span><span class="t-code">FINALE</span><span class="t-title">Keep It Alive</span><span class="t-sub">every system at once, under every stress</span>'); fin.setAttribute('aria-disabled', 'true'); tiles.appendChild(fin);
  }
  function boot() {
    render();
    window.addEventListener('kia:change', render);
    document.querySelector('[data-act="save"]').onclick = function () { KIA_SAVEPANEL.open(); };
    document.querySelector('[data-act="intro"]').onclick = function () { KIA_INTRO.play(true); };
    document.querySelector('[data-act="demo"]').onclick = function () { if (A.mode()) { KIA_ADMIN.setMode(''); location.reload(); } else A.prompt('demo'); };
    if (A.mode()) { var db = document.querySelector('[data-act="demo"]'); db.innerHTML = (window.KIA_ICONS ? KIA_ICONS.get('eye') : '') + 'EXIT ' + (A.isProf() ? 'PROFESSOR' : 'DEMO') + ' MODE'; db.setAttribute('data-iconed', '1'); }
    A.longPress(document.getElementById('build-corner'), 3000, function () { A.prompt('prof'); });
    if (window.KIA_INTRO) KIA_INTRO.autoplay();
  }
  window.KIA_HUB = { render: render };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
