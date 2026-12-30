/* Keep It Alive · IX.3 · POND-WATER SURVEY (window.KIA_TOY_IX3). */
(function () {
  'use strict';
  var E = { mission: 'M1', depth: 'surface', light: 'ok', mount: 'wet', didSurf: false, didMid: false, didSed: false, didFault: false };
  var ZONES = {
    surface:  { title: 'SURFACE · DIATOMS & BACTERIA', dom: 'EUKARYA + BACTERIA', desc: 'Glassy boat-shaped diatoms & photosynthetic rods.' },
    middle:   { title: 'MIDDLE · CILIATES (PROTISTS)', dom: 'EUKARYA (PROTISTS)', desc: 'Slipper-shaped ciliates swimming with fine hair fringes.' },
    sediment: { title: 'SEDIMENT · AMOEBAE & ARCHAEA', dom: 'EUKARYA + ARCHAEA',  desc: 'Crawling amoebae (pseudopods) & methane-making archaea.' }
  };

  var refs = KIACH.toyShell({
    fx: 'lin',
    onMission: function (id) { E.mission = id; sync(); },
    onBreak: function (on) {
      E.light = on ? 'glare' : 'ok';
      sync();
      refs.console(on ? 'FULL GLARE: Excess light washes out transparent microbes!' : 'Balanced diaphragm contrast restored.', on ? 'bad' : 'good');
    }
  });
  var cv = KIACH.canvas(refs.stage, 640, 440, 'Pond-water microscopy survey across surface, middle, and sediment depths');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }

  var c = refs.controls;
  c.innerHTML =
    '<div class="ctrl-row"><label>DEPTH</label><div class="seg"><button type="button" data-dp="surface">SURFACE</button><button type="button" data-dp="middle">MIDDLE</button><button type="button" data-dp="sediment">SEDIMENT</button></div></div>' +
    '<div class="ctrl-row"><label>LIGHT</label><div class="seg"><button type="button" data-lt="ok">BALANCED</button><button type="button" data-lt="glare">GLARE</button></div></div>' +
    '<div class="ctrl-row"><label>MOUNT</label><div class="seg"><button type="button" data-mt="wet">WET</button><button type="button" data-mt="dry">DRY</button></div></div>' +
    '<div class="ctrl-row readout" data-read></div>' +
    '<div class="ctrl-row"><button type="button" class="btn teal" data-run>SURVEY</button><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  c.querySelectorAll('[data-dp]').forEach(function (b) { b.onclick = function () { E.depth = b.getAttribute('data-dp'); sync(); }; });
  c.querySelectorAll('[data-lt]').forEach(function (b) { b.onclick = function () { E.light = b.getAttribute('data-lt'); refs.breakInput.checked = (E.light === 'glare'); sync(); }; });
  c.querySelectorAll('[data-mt]').forEach(function (b) { b.onclick = function () { E.mount = b.getAttribute('data-mt'); sync(); }; });

  c.querySelector('[data-run]').onclick = function () {
    KIA.toyRun(KIACH.cfg.id);
    if (E.light === 'glare' || E.mount === 'dry') {
      E.didFault = true; refs.pass('M4');
      refs.console(E.light === 'glare' ? 'GLARE FAULT: Transparent protists washed out — close diaphragm!' : 'DRY MOUNT: Water evaporated and movement stopped!', 'bad');
    } else if (E.depth === 'surface') {
      E.didSurf = true; refs.pass('M1');
      refs.console('SURFACE LOGGED: Glassy diatoms (Eukarya) & bacterial rods identified!', 'good');
    } else if (E.depth === 'middle') {
      E.didMid = true; refs.pass('M2');
      refs.console('MIDDLE LOGGED: Fast-swimming ciliates (Eukarya protists) identified!', 'good');
    } else {
      E.didSed = true; refs.pass('M3');
      refs.console('SEDIMENT LOGGED: Crawling amoebae & third-domain Archaea identified!', 'good');
    }
    sync();
  };

  c.querySelector('[data-lock]').onclick = function () {
    var st = (E.didSurf && E.didMid && E.didSed && E.didFault) ? 3 : (E.didSurf && E.didMid && E.didSed) ? 2 : E.didSurf ? 1 : 0;
    if (st > 0) KIACH.win(st, refs, 'Pond-water survey complete across Bacteria, Archaea, and Eukarya!');
    else refs.console('Survey SURFACE with BALANCED light and WET mount (M1) first.', 'bad');
  };

  function draw() {
    ctx.fillStyle = '#061820'; ctx.fillRect(0, 0, 640, 440);
    var z = ZONES[E.depth];
    ctx.fillStyle = '#0b2531'; ctx.fillRect(16, 14, 608, 48);
    ctx.strokeStyle = '#3fe0cf'; ctx.lineWidth = 2; ctx.strokeRect(16, 14, 608, 48);
    txt(z.title, 28, 44, '#3fe0cf', 18);

    ctx.save();
    ctx.beginPath(); ctx.arc(176, 212, 122, 0, Math.PI * 2);
    ctx.fillStyle = E.light === 'glare' ? '#c8e4e8' : (E.mount === 'dry' ? '#1c1914' : '#071f29');
    ctx.fill();
    ctx.strokeStyle = '#2c6d84'; ctx.lineWidth = 3; ctx.stroke();
    ctx.clip();

    if (E.light === 'glare') {
      txt('WASHED OUT', 176, 218, '#061820', 18, 'center');
    } else if (E.mount === 'dry') {
      txt('DRIED OUT', 176, 218, '#ff6b6b', 18, 'center');
    } else if (E.depth === 'surface') {
      // Diatoms (glassy boats) + rods
      ctx.strokeStyle = '#5be08c'; ctx.fillStyle = '#5be08c33'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.ellipse(150, 184, 44, 14, 0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(208, 240, 40, 13, -0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#3fe0cf'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(114, 242); ctx.lineTo(140, 232); ctx.moveTo(212, 168); ctx.lineTo(234, 178); ctx.stroke();
    } else if (E.depth === 'middle') {
      // Slipper-shaped ciliates
      ctx.strokeStyle = '#3fe0cf'; ctx.fillStyle = '#3fe0cf28'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(176, 206, 56, 26, -0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#f2b84b'; ctx.beginPath(); ctx.arc(166, 206, 10, 0, Math.PI * 2); ctx.fill();
    } else {
      // Blobby amoeba + archaea dots
      ctx.strokeStyle = '#f2b84b'; ctx.fillStyle = '#f2b84b2a'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(126, 212); ctx.quadraticCurveTo(156, 148, 202, 178); ctx.quadraticCurveTo(246, 206, 210, 248); ctx.quadraticCurveTo(154, 276, 126, 212); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#5be08c';
      for (var k = 0; k < 5; k++) { ctx.beginPath(); ctx.arc(106 + k * 28, 152 + (k % 2) * 124, 5, 0, Math.PI * 2); ctx.fill(); }
    }
    ctx.restore();

    ctx.fillStyle = '#0b2531'; ctx.fillRect(326, 82, 298, 256);
    ctx.strokeStyle = '#1f5468'; ctx.lineWidth = 2; ctx.strokeRect(326, 82, 298, 256);
    txt('DOMAINS PRESENT:', 342, 118, '#93aeb6', 16);
    txt(z.dom, 342, 150, '#f2b84b', 18);
    txt('THREE DOMAINS (1977):', 342, 198, '#93aeb6', 16);
    txt('• Bacteria (rods)', 342, 228, '#3fe0cf', 16);
    txt('• Archaea (16S rRNA)', 342, 256, '#f2b84b', 16);
    txt('• Eukarya (protists)', 342, 284, '#5be08c', 16);

    ctx.fillStyle = '#0b2531'; ctx.fillRect(16, 356, 608, 68);
    ctx.strokeStyle = '#1f5468'; ctx.strokeRect(16, 356, 608, 68);
    txt(z.desc, 28, 396, '#eaf4f4', 16);
  }

  function sync() {
    c.querySelectorAll('[data-dp]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-dp') === E.depth ? 'true' : 'false'); });
    c.querySelectorAll('[data-lt]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-lt') === E.light ? 'true' : 'false'); });
    c.querySelectorAll('[data-mt]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-mt') === E.mount ? 'true' : 'false'); });
    c.querySelector('[data-read]').textContent = E.depth.toUpperCase() + ' · LIGHT: ' + E.light.toUpperCase() + ' · ' + E.mount.toUpperCase();
    draw();
  }
  window.KIA_TOY_IX3 = { state: E, sync: sync };
  sync();
})();
