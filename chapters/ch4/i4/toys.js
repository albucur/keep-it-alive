/* Keep It Alive · IV.4 · POTOMETER & STOMATA PEEL (window.KIA_TOY_IV4). */
(function () {
  'use strict';
  var E = { mission: 'M1', wind: true, light: true, bag: false, leak: false, side: 'lower', didFast: false, didHumid: false, peels: { lower: false, upper: false }, didLeak: false };
  var refs = KIACH.toyShell({
    fx: 'lin',
    onMission: function (id) { E.mission = id; sync(); },
    onBreak: function (on) { E.leak = on; sync(); refs.console(on ? 'AIR LEAK: water column snapped (cavitation) — flow stalled.' : 'Seal restored.', on ? 'bad' : 'good'); }
  });
  var cv = KIACH.canvas(refs.stage, 640, 440, 'Bubble potometer and leaf stomata epidermis peel');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }

  function mmPerMin() {
    if (E.leak) return 0.0;
    var r = 4.0;
    if (E.light) r += 6.0;
    if (E.wind) r += 8.0;
    if (E.bag) r *= 0.25;
    return Math.round(r * 10) / 10;
  }

  var c = refs.controls;
  c.innerHTML =
    '<div class="ctrl-row"><label>CONDITIONS</label><div class="seg"><button type="button" data-wd>WIND: ON</button><button type="button" data-lt>LIGHT: ON</button><button type="button" data-bg>BAG: OFF</button></div></div>' +
    '<div class="ctrl-row"><label>LEAF PEEL</label><div class="seg"><button type="button" data-sd="lower">LOWER (180/mm²)</button><button type="button" data-sd="upper">UPPER (15/mm²)</button></div></div>' +
    '<div class="ctrl-row readout" data-read></div>' +
    '<div class="ctrl-row"><button type="button" class="btn teal" data-run>RUN POTOMETER</button><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  var $ = function (s) { return c.querySelector(s) || document.querySelector('#toy-root ' + s); };
  $('[data-wd]').onclick = function () { E.wind = !E.wind; sync(); };
  $('[data-lt]').onclick = function () { E.light = !E.light; sync(); };
  $('[data-bg]').onclick = function () { E.bag = !E.bag; sync(); };
  c.querySelectorAll('[data-sd]').forEach(function (b) { b.onclick = function () { E.side = b.getAttribute('data-sd'); sync(); }; });

  $('[data-run]').onclick = function () {
    KIA.toyRun(KIACH.cfg.id);
    E.peels[E.side] = true;
    var rate = mmPerMin();
    if (E.leak) { E.didLeak = true; refs.console('Cavitation: air leak broke the continuous water column (0.0 mm/min).', 'bad'); }
    else if (E.bag) { E.didHumid = true; refs.console('Humidity bag ON: moist air cuts transpiration pull to ' + rate.toFixed(1) + ' mm/min.', 'good'); }
    else if (E.wind && E.light) { E.didFast = true; refs.console('Wind + light ON: cohesion–tension pulls bubble at ' + rate.toFixed(1) + ' mm/min!', 'good'); }
    else { refs.console('Bubble travel: ' + rate.toFixed(1) + ' mm/min · peel side: ' + E.side.toUpperCase() + '.', 'info'); }
    sync();
  };
  $('[data-lock]').onclick = function () {
    var ok = false, why = '';
    if (E.mission === 'M1') { ok = E.didFast; why = ok ? 'Wind + light maximized transpiration pull (18.0 mm/min) with zero roots or pump!' : 'Run with WIND ON, LIGHT ON, BAG OFF, no leak.'; }
    else if (E.mission === 'M2') { ok = E.didHumid; why = ok ? 'Humidity bag flattened the water-vapour gradient and dropped pull by 75%.' : 'Turn BAG ON (no leak) and click RUN POTOMETER.'; }
    else if (E.mission === 'M3') { ok = E.peels.lower && E.peels.upper; why = ok ? 'Lower epidermis (180/mm²) holds 12× more stomata than upper (15/mm²) to limit water loss.' : 'Run with BOTH LOWER and UPPER leaf peels selected.'; }
    else if (E.mission === 'M4') { ok = E.didLeak; why = ok ? 'Fault logged: an air leak breaks cohesion–tension and stalls water flow.' : 'Toggle WHAT IF IT FAILS? AIR LEAK and click RUN POTOMETER.'; }
    if (ok) {
      refs.pass(E.mission); refs.console(why, 'good');
      if (refs.passed('M1')) {
        var st = refs.passed('M4') && refs.passed('M2') && refs.passed('M3') ? 3 : (refs.passed('M2') && refs.passed('M3')) ? 2 : 1;
        KIACH.win(st, refs, 'Potometer & Stomata Peel complete: cohesion–tension pulls water skyward through xylem, regulated by lower stomata.');
      }
    } else { KIA.toyMission(KIACH.cfg.id, E.mission, false); refs.console(why, 'bad'); }
  };

  function sync() {
    $('[data-wd]').textContent = 'WIND: ' + (E.wind ? 'ON' : 'OFF'); $('[data-wd]').setAttribute('aria-pressed', E.wind ? 'true' : 'false');
    $('[data-lt]').textContent = 'LIGHT: ' + (E.light ? 'ON' : 'OFF'); $('[data-lt]').setAttribute('aria-pressed', E.light ? 'true' : 'false');
    $('[data-bg]').textContent = 'BAG: ' + (E.bag ? 'ON' : 'OFF'); $('[data-bg]').setAttribute('aria-pressed', E.bag ? 'true' : 'false');
    c.querySelectorAll('[data-sd]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-sd') === E.side ? 'true' : 'false'); });
    var rate = mmPerMin(), q = (Math.PI * 1 * 1 * rate).toFixed(1);
    $('[data-read]').textContent = 'BUBBLE: ' + rate.toFixed(1) + ' mm/min · Q = ' + q + ' mm³/min';
    draw();
  }
  function draw() {
    var g = ctx.createLinearGradient(0, 0, 0, 440); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820'); ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 440);
    var rate = mmPerMin();
    txt('BUBBLE POTOMETER (r = 1 mm)', 320, 40, '#3fe0cf', 18, 'center');
    /* Capillary tube */
    ctx.fillStyle = '#0e2c36'; ctx.fillRect(60, 120, 520, 42); ctx.strokeStyle = E.leak ? '#e85d5d' : '#3fe0cf'; ctx.lineWidth = 2; ctx.strokeRect(60, 120, 520, 42);
    var bx = 520 - Math.min(400, rate * 20);
    ctx.fillStyle = E.leak ? '#e85d5d' : '#f2b84b'; ctx.beginPath(); ctx.ellipse(bx, 141, 16, 10, 0, 0, Math.PI * 2); ctx.fill();
    txt(E.leak ? 'CAVITATION · FLOW STALLED' : 'BUBBLE PULL: ' + rate.toFixed(1) + ' mm/min', 320, 198, E.leak ? '#e85d5d' : '#f2b84b', 18, 'center');
    /* Stomata peel microscope box */
    txt('EPIDERMIS PEEL · ' + E.side.toUpperCase(), 320, 248, '#eaf4f4', 16, 'center');
    ctx.fillStyle = '#0e332c'; ctx.fillRect(90, 266, 460, 126); ctx.strokeStyle = '#3fe0cf'; ctx.strokeRect(90, 266, 460, 126);
    var pores = E.side === 'lower' ? 12 : 1;
    for (var i = 0; i < pores; i++) {
      var px = 135 + (i % 6) * 72, py = 304 + Math.floor(i / 6) * 52;
      ctx.strokeStyle = '#4ef2a1'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(px, py, 12, 6, 0, 0, Math.PI * 2); ctx.stroke();
    }
    txt((E.side === 'lower' ? '180' : '15') + ' stomata / mm²', 320, 420, '#3fe0cf', 16, 'center');
  }
  window.KIA_TOY_IV4 = { state: E, sync: sync };
  sync();
})();
