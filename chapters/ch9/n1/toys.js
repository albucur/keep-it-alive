/* Keep It Alive · IX.1 · BEAD-BAG & DATA (window.KIA_TOY_IX1). */
(function () {
  'use strict';
  var E = { mission: 'M1', bag: 'large', sel: 'off', series: [0.5, 0.51, 0.49, 0.50, 0.51, 0.50], didHW: false, didDrift: false, didSel: false, didBoth: false };

  var CURVES = {
    large_off: [0.50, 0.51, 0.49, 0.50, 0.52, 0.50, 0.49, 0.51, 0.50, 0.50],
    small_off: [0.50, 0.65, 0.40, 0.70, 0.80, 0.55, 0.85, 0.90, 0.95, 1.00],
    large_on:  [0.50, 0.56, 0.63, 0.70, 0.77, 0.83, 0.88, 0.92, 0.95, 0.97],
    small_on:  [0.50, 0.45, 0.60, 0.55, 0.75, 0.70, 0.85, 0.80, 0.95, 0.95]
  };

  var refs = KIACH.toyShell({
    fx: 'lin',
    onMission: function (id) { E.mission = id; sync(); },
    onBreak: function (on) {
      E.bag = on ? 'small' : 'large';
      sync();
      refs.console(on ? 'TINY BOTTLENECK (N=10): chance swings allele frequency wildly!' : 'Large bag (N=200) restored.', on ? 'bad' : 'good');
    }
  });
  var cv = KIACH.canvas(refs.stage, 640, 440, 'Bead-bag allele frequency chart comparing Hardy-Weinberg, genetic drift, and natural selection');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }

  var c = refs.controls;
  c.innerHTML =
    '<div class="ctrl-row"><label>BAG SIZE</label><div class="seg"><button type="button" data-bag="large">LARGE (N=200)</button><button type="button" data-bag="small">SMALL (N=10)</button></div></div>' +
    '<div class="ctrl-row"><label>SELECTION</label><div class="seg"><button type="button" data-sel="off">OFF (NEUTRAL)</button><button type="button" data-sel="on">DARK MOTH +</button></div></div>' +
    '<div class="ctrl-row readout" data-read></div>' +
    '<div class="ctrl-row"><button type="button" class="btn teal" data-run>RUN 20 GEN</button><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  c.querySelectorAll('[data-bag]').forEach(function (b) {
    b.onclick = function () { E.bag = b.getAttribute('data-bag'); refs.breakInput.checked = (E.bag === 'small'); sync(); };
  });
  c.querySelectorAll('[data-sel]').forEach(function (b) { b.onclick = function () { E.sel = b.getAttribute('data-sel'); sync(); }; });

  c.querySelector('[data-run]').onclick = function () {
    KIA.toyRun(KIACH.cfg.id);
    E.series = CURVES[E.bag + '_' + E.sel];
    if (E.bag === 'large' && E.sel === 'off') {
      E.didHW = true; refs.pass('M1');
      refs.console('HARDY–WEINBERG: Large N with no selection holds p steady near 0.50!', 'good');
    } else if (E.bag === 'small' && E.sel === 'off') {
      E.didDrift = true; refs.pass('M2');
      refs.console('GENETIC DRIFT: Small N=10 swings by pure luck to fixation (p=1.00)!', 'bad');
    } else if (E.bag === 'large' && E.sel === 'on') {
      E.didSel = true; refs.pass('M3');
      refs.console('NATURAL SELECTION: Dark allele climbs smoothly from 0.50 to 0.97!', 'good');
    } else {
      E.didBoth = true; refs.pass('M4');
      refs.console('DRIFT + SELECTION: Selection pushes up, but small-N luck adds noise!', 'good');
    }
    sync();
  };

  c.querySelector('[data-lock]').onclick = function () {
    var st = (E.didHW && E.didDrift && E.didSel && E.didBoth) ? 3 : (E.didHW && E.didDrift && E.didSel) ? 2 : E.didHW ? 1 : 0;
    if (st > 0) KIACH.win(st, refs, 'Ledger decoded: selection shifts fit traits; drift swings small populations!');
    else refs.console('Run LARGE (N=200) + SELECTION OFF (M1) first.', 'bad');
  };

  function draw() {
    ctx.fillStyle = '#061820'; ctx.fillRect(0, 0, 640, 440);
    ctx.fillStyle = '#0b2531'; ctx.fillRect(16, 14, 608, 48);
    ctx.strokeStyle = '#3fe0cf'; ctx.lineWidth = 2; ctx.strokeRect(16, 14, 608, 48);
    txt('ALLELE FREQUENCY p OVER 20 GENERATIONS', 28, 44, '#3fe0cf', 18);

    // Chart area
    var gx = 74, gy = 84, gw = 534, gh = 248;
    ctx.fillStyle = '#071f29'; ctx.fillRect(gx, gy, gw, gh);
    ctx.strokeStyle = '#1f5468'; ctx.lineWidth = 2; ctx.strokeRect(gx, gy, gw, gh);

    // H-W baseline at p=0.50
    var midY = gy + gh * 0.5;
    ctx.save(); ctx.setLineDash([6, 4]); ctx.strokeStyle = '#93aeb6'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(gx, midY); ctx.lineTo(gx + gw, midY); ctx.stroke();
    ctx.restore();

    txt('1.0', 22, gy + 16, '#93aeb6', 16);
    txt('0.5', 22, midY + 6, '#93aeb6', 16);
    txt('0.0', 22, gy + gh, '#93aeb6', 16);
    txt('H-W BASELINE', gx + gw - 12, midY - 10, '#93aeb6', 16, 'right');

    // Plot curve
    var pts = CURVES[E.bag + '_' + E.sel];
    var col = E.sel === 'on' ? '#5be08c' : (E.bag === 'small' ? '#f2b84b' : '#3fe0cf');
    ctx.strokeStyle = col; ctx.lineWidth = 4;
    ctx.beginPath();
    for (var i = 0; i < pts.length; i++) {
      var px = gx + (i / (pts.length - 1)) * gw;
      var py = gy + (1 - pts[i]) * gh;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();
    for (var j = 0; j < pts.length; j++) {
      var dx = gx + (j / (pts.length - 1)) * gw;
      var dy = gy + (1 - pts[j]) * gh;
      ctx.fillStyle = col; ctx.beginPath(); ctx.arc(dx, dy, 5, 0, Math.PI * 2); ctx.fill();
    }

    var pEnd = pts[pts.length - 1];
    ctx.fillStyle = '#0b2531'; ctx.fillRect(16, 352, 608, 72);
    ctx.strokeStyle = col; ctx.strokeRect(16, 352, 608, 72);
    txt('GEN 0: p=0.50 → GEN 20: p=' + pEnd.toFixed(2) + ' (q=' + (1 - pEnd).toFixed(2) + ')', 28, 384, col, 17);
    txt(E.sel === 'on' ? 'Selection favours dark moths across generations.' : (E.bag === 'small' ? 'Small N=10: random sampling swings p by luck.' : 'Large N=200, no selection: Hardy–Weinberg holds.'), 28, 412, '#eaf4f4', 16);
  }

  function sync() {
    c.querySelectorAll('[data-bag]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-bag') === E.bag ? 'true' : 'false'); });
    c.querySelectorAll('[data-sel]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-sel') === E.sel ? 'true' : 'false'); });
    c.querySelector('[data-read]').textContent = (E.bag === 'large' ? 'N=200' : 'N=10') + ' · Selection: ' + E.sel.toUpperCase();
    draw();
  }
  window.KIA_TOY_IX1 = { state: E, sync: sync };
  sync();
})();
