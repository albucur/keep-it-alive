/* Keep It Alive · VII.2 · FRUIT FLY SCOPE (window.KIA_TOY_VII2). */
(function () {
  'use strict';
  var E = { mission: 'M1', cross: 'xlink', bySex: true, n: 500, didX: false, didMap: false, didMix: false, didSmall: false };
  var refs = KIACH.toyShell({
    fx: 'lin',
    onMission: function (id) { E.mission = id; sync(); },
    onBreak: function (on) {
      E.bySex = !on;
      sync();
      refs.console(on ? 'SEXES MIXED: pooling males and females hides the X-linked white-eye signature!' : 'Sex sorting restored.', on ? 'bad' : 'good');
    }
  });
  var cv = KIACH.canvas(refs.stage, 640, 440, 'Drosophila stereo-microscope sort and chromosome recombination map');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }

  var c = refs.controls;
  c.innerHTML =
    '<div class="ctrl-row"><label>CROSS</label><div class="seg"><button type="button" data-cr="xlink">X-LINKED EYE</button><button type="button" data-cr="linked">LINKED A–B</button></div></div>' +
    '<div class="ctrl-row"><label>SORT</label><div class="seg"><button type="button" data-sx>SORT BY SEX: ON</button><button type="button" data-sm>SAMPLE: 500</button></div></div>' +
    '<div class="ctrl-row readout" data-read></div>' +
    '<div class="ctrl-row"><button type="button" class="btn teal" data-run>SORT &amp; MAP</button><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  var $ = function (s) { return c.querySelector(s) || document.querySelector('#toy-root ' + s); };
  c.querySelectorAll('[data-cr]').forEach(function (b) { b.onclick = function () { E.cross = b.getAttribute('data-cr'); sync(); }; });
  $('[data-sx]').onclick = function () { E.bySex = !E.bySex; refs.breakInput.checked = !E.bySex; sync(); };
  $('[data-sm]').onclick = function () { E.n = E.n === 500 ? 20 : 500; sync(); };

  $('[data-run]').onclick = function () {
    KIA.toyRun(KIACH.cfg.id);
    if (E.cross === 'xlink' && E.bySex) {
      E.didX = true;
      refs.console('X-linked pattern clear! Females: 100% Red; Males: 50% Red, 50% White (XʳY).', 'good');
    } else if (E.cross === 'xlink' && !E.bySex) {
      E.didMix = true;
      refs.console('Pooled counts show 3:1 Red:White — hiding that ALL white-eyed flies are male!', 'bad');
    } else if (E.cross === 'linked' && E.n === 500) {
      E.didMap = true;
      refs.console('Linked test cross (N=500): 60 recombinants / 500 = 12% RF → 12 cM map distance!', 'good');
    } else {
      E.didSmall = true;
      refs.console('Small sample (N=20): noisy RF jumped to 25% (25 cM) — count more flies!', 'bad');
    }
    sync();
  };

  function checkMissions() {
    if (E.didX) refs.pass('M1');
    if (E.didMap) refs.pass('M2');
    if (E.didMix) refs.pass('M3');
    if (E.didSmall) refs.pass('M4');
    return (E.didX ? 1 : 0) + (E.didMap ? 1 : 0) + (E.didMix ? 1 : 0) + (E.didSmall ? 1 : 0);
  }

  $('[data-lock]').onclick = function () {
    var n = checkMissions();
    var st = n === 4 ? 3 : n >= 3 ? 2 : n >= 1 ? 1 : 0;
    KIACH.win(st, refs, st === 3 ? 'All 4 missions cleared — X-linkage & genetic mapping mastered.' : 'Pass M1–M3 for ★★, plus M4 BONUS for ★★★.');
  };

  function draw() {
    var g = ctx.createLinearGradient(0, 0, 0, 440); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 440);
    txt('FRUIT FLY SCOPE & GENE MAP', 24, 34, '#f2b84b', 18);
    txt('N = ' + E.n, 616, 34, '#3fe0cf', 18, 'right');

    if (E.cross === 'xlink') {
      txt('CROSS: XᴿXʳ (Red ♀) × XᴿY (Red ♂)', 24, 78, '#3fe0cf', 16);
      if (E.bySex) {
        ctx.fillStyle = '#0d2c38'; ctx.strokeStyle = '#3fe0cf'; ctx.lineWidth = 2;
        ctx.fillRect(36, 108, 265, 170); ctx.strokeRect(36, 108, 265, 170);
        txt('FEMALES (XX)', 168, 138, '#f2b84b', 16, 'center');
        txt('Red eyes:   ' + (E.n / 2), 62, 184, '#5be08c', 16);
        txt('White eyes: 0', 62, 222, '#93aeb6', 16);
        txt('50% carriers (XᴿXʳ)', 62, 256, '#3fe0cf', 16);

        ctx.fillRect(338, 108, 265, 170); ctx.strokeRect(338, 108, 265, 170);
        txt('MALES (XY)', 470, 138, '#f2b84b', 16, 'center');
        txt('Red eyes:   ' + (E.n / 4), 364, 184, '#5be08c', 16);
        txt('White eyes: ' + (E.n / 4), 364, 222, '#ff6b6b', 16);
        txt('ALL white-eyed are ♂!', 364, 256, '#ff6b6b', 16);
      } else {
        ctx.fillStyle = '#1b2228'; ctx.strokeStyle = '#ff6b6b'; ctx.lineWidth = 2;
        ctx.fillRect(100, 118, 440, 150); ctx.strokeRect(100, 118, 440, 150);
        txt('SEXES POOLED (MIXED TRAY)', 320, 152, '#ff6b6b', 16, 'center');
        txt('Red eyes: ' + (E.n * 0.75) + ' · White eyes: ' + (E.n * 0.25) + ' (3:1)', 320, 196, '#eaf4f4', 16, 'center');
        txt('Sex-linked signature is HIDDEN!', 320, 236, '#f2b84b', 16, 'center');
      }
      txt('Morgan (1910): eye-colour locus sits on X chromosome.', 320, 390, '#93aeb6', 16, 'center');
    } else {
      var rf = E.n === 500 ? 12 : 25;
      var par = E.n === 500 ? 220 : 8, rec = E.n === 500 ? 30 : 2;
      txt('LINKED TEST CROSS (AaBb × aabb)', 24, 78, '#3fe0cf', 16);
      txt('Parental:    AB = ' + par + ' · ab = ' + par, 36, 124, '#5be08c', 16);
      txt('Recombinant: Ab = ' + rec + ' · aB = ' + (E.n === 500 ? 30 : 3), 36, 158, '#f2b84b', 16);
      txt('RF = ' + rf + '%  →  DISTANCE = ' + rf + ' cM', 36, 200, E.n === 500 ? '#3fe0cf' : '#ff6b6b', 18);

      // Vector chromosome map bar
      ctx.strokeStyle = '#3fe0cf'; ctx.lineWidth = 8;
      ctx.beginPath(); ctx.moveTo(60, 290); ctx.lineTo(580, 290); ctx.stroke();
      var xA = 120, xB = 120 + rf * 14;
      ctx.fillStyle = '#f2b84b'; ctx.beginPath(); ctx.arc(xA, 290, 14, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#5be08c'; ctx.beginPath(); ctx.arc(xB, 290, 14, 0, Math.PI * 2); ctx.fill();
      txt('Gene A', xA, 332, '#eaf4f4', 16, 'center');
      txt('Gene B', xB, 332, '#eaf4f4', 16, 'center');
      txt(rf + ' cM', (xA + xB) / 2, 266, '#f2b84b', 16, 'center');
      txt(E.n === 500 ? 'Sturtevant (1913): 1% RF = 1 map unit (cM).' : 'WARNING: N=20 gives noisy map distance!', 320, 396, E.n === 500 ? '#93aeb6' : '#ff6b6b', 16, 'center');
    }
  }

  function sync() {
    c.querySelectorAll('[data-cr]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-cr') === E.cross ? 'true' : 'false'); });
    $('[data-sx]').textContent = 'SORT BY SEX: ' + (E.bySex ? 'ON' : 'OFF'); $('[data-sx]').setAttribute('aria-pressed', E.bySex ? 'true' : 'false');
    $('[data-sm]').textContent = 'SAMPLE: ' + E.n; $('[data-sm]').setAttribute('aria-pressed', E.n === 500 ? 'true' : 'false');
    $('[data-read]').textContent = E.cross === 'xlink' ? (E.bySex ? 'X-linked: ♂ 50% white, ♀ 0%' : 'Sexes pooled (hidden!)') : ('RF = ' + (E.n === 500 ? '12% (12 cM)' : '25% (noisy!)'));
    checkMissions();
    draw();
  }

  window.KIA_TOY_VII2 = { solve: function () { E.didX = E.didMap = E.didMix = E.didSmall = true; E.cross = 'xlink'; E.bySex = true; E.n = 500; sync(); $('[data-lock]').click(); } };
  sync();
})();
