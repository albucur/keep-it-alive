/* Keep It Alive · IX.2 · CLADOGRAM BUILDER (window.KIA_TOY_IX2). */
(function () {
  'use strict';
  var E = { mission: 'M1', mode: 'derived', dna: false, didDer: false, didDna: false, didConv: false, didCross: false };

  var refs = KIACH.toyShell({
    fx: 'lin',
    onMission: function (id) { E.mission = id; sync(); },
    onBreak: function (on) {
      E.mode = on ? 'looks' : 'derived';
      sync();
      refs.console(on ? 'GROUP BY LOOKS: Shark paired with Dolphin — conflicts with DNA & traits!' : 'Shared derived character grouping restored.', on ? 'bad' : 'good');
    }
  });
  var cv = KIACH.canvas(refs.stage, 640, 440, 'Vertebrate cladogram builder comparing shared derived characters against convergent looks and DNA');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }

  var c = refs.controls;
  c.innerHTML =
    '<div class="ctrl-row"><label>GROUPING</label><div class="seg"><button type="button" data-md="derived">DERIVED TRAITS</button><button type="button" data-md="looks">LOOKS (SHARK+DOLPHIN)</button></div></div>' +
    '<div class="ctrl-row"><label>DNA TREE</label><div class="seg"><button type="button" data-dna="0">OFF</button><button type="button" data-dna="1">ON (SEQUENCE)</button></div></div>' +
    '<div class="ctrl-row readout" data-read></div>' +
    '<div class="ctrl-row"><button type="button" class="btn teal" data-run>BUILD TREE</button><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  c.querySelectorAll('[data-md]').forEach(function (b) {
    b.onclick = function () { E.mode = b.getAttribute('data-md'); refs.breakInput.checked = (E.mode === 'looks'); sync(); };
  });
  c.querySelectorAll('[data-dna]').forEach(function (b) { b.onclick = function () { E.dna = b.getAttribute('data-dna') === '1'; sync(); }; });

  c.querySelector('[data-run]').onclick = function () {
    KIA.toyRun(KIACH.cfg.id);
    if (E.mode === 'derived' && !E.dna) {
      E.didDer = true; refs.pass('M1');
      refs.console('CLADOGRAM VALID: Nested synapomorphies group Dolphin with Mammals!', 'good');
    } else if (E.mode === 'derived' && E.dna) {
      E.didDer = true; E.didDna = true; refs.pass('M1'); refs.pass('M2');
      refs.console('DNA CONFIRMED (100% MATCH): Morphology and sequences agree!', 'good');
    } else if (E.mode === 'looks' && !E.dna) {
      E.didConv = true; refs.pass('M3');
      refs.console('CONFLICT: Grouping Shark + Dolphin ignores lungs, milk, and warm blood!', 'bad');
    } else {
      E.didConv = true; E.didCross = true; refs.pass('M3'); refs.pass('M4');
      refs.console('DNA EXPOSES COSTUME: Dolphin DNA clusters with Mammals, not Sharks!', 'bad');
    }
    sync();
  };

  c.querySelector('[data-lock]').onclick = function () {
    var st = (E.didDer && E.didDna && E.didConv && E.didCross) ? 3 : (E.didDer && E.didDna && E.didConv) ? 2 : E.didDer ? 1 : 0;
    if (st > 0) KIACH.win(st, refs, 'Cladogram verified! Read shared derived characters and DNA, not costumes.');
    else refs.console('Build the DERIVED TRAITS cladogram (M1) first.', 'bad');
  };

  function draw() {
    ctx.fillStyle = '#061820'; ctx.fillRect(0, 0, 640, 440);
    var ok = E.mode === 'derived';
    var col = ok ? '#5be08c' : '#ff6b6b';

    ctx.fillStyle = '#0b2531'; ctx.fillRect(16, 14, 608, 48);
    ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.strokeRect(16, 14, 608, 48);
    txt(ok ? 'CLADOGRAM · SHARED DERIVED CHARACTERS' : 'CONFLICT · GROUPED BY STREAMLINED LOOKS', 28, 44, col, 17);

    // Tree on left
    ctx.fillStyle = '#071f29'; ctx.fillRect(16, 76, 344, 268);
    ctx.strokeStyle = '#1f5468'; ctx.lineWidth = 2; ctx.strokeRect(16, 76, 344, 268);

    ctx.strokeStyle = col; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(46, 316); ctx.lineTo(234, 114); ctx.stroke();
    var branches = ok
      ? [['Shark', 96, 262, 'Backbone'], ['Frog', 142, 212, '+4 Limbs'], ['Bird', 188, 162, '+Amniote'], ['Dolphin', 234, 114, '+Milk/Hair']]
      : [['Frog', 96, 262, '4 Limbs?'], ['Bird', 142, 212, 'Feathers'], ['Shark', 188, 162, 'Fins (CONFLICT)'], ['Dolphin', 234, 114, 'Fins (CONFLICT)']];

    for (var i = 0; i < branches.length; i++) {
      var br = branches[i];
      ctx.strokeStyle = col; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(br[1], br[2]); ctx.lineTo(br[1] + 46, br[2]); ctx.stroke();
      txt(br[0], br[1] + 54, br[2] + 6, '#eaf4f4', 16);
      txt(br[3], 32, br[2] + 6, ok ? '#3fe0cf' : '#ff6b6b', 16);
    }

    // Right feature/DNA box
    ctx.fillStyle = '#0b2531'; ctx.fillRect(374, 76, 250, 268);
    ctx.strokeStyle = E.dna ? '#f2b84b' : '#1f5468'; ctx.lineWidth = 2; ctx.strokeRect(374, 76, 250, 268);
    txt(E.dna ? 'DNA SEQUENCE MATCH' : 'FEATURE MATRIX', 390, 108, E.dna ? '#f2b84b' : '#3fe0cf', 17);
    txt('Shark:   Vertebrae', 390, 148, '#eaf4f4', 16);
    txt('Frog:    + 4 Limbs', 390, 182, '#eaf4f4', 16);
    txt('Bird:    + Amniote', 390, 216, '#eaf4f4', 16);
    txt('Dolphin: + Milk/DNA', 390, 250, '#5be08c', 16);
    txt(E.dna ? (ok ? 'DNA: 100% MATCH' : 'DNA: MISMATCH!') : 'DNA OVERLAY: OFF', 390, 308, E.dna ? col : '#93aeb6', 16);

    ctx.fillStyle = '#0b2531'; ctx.fillRect(16, 358, 608, 66);
    ctx.strokeStyle = '#1f5468'; ctx.strokeRect(16, 358, 608, 66);
    txt(ok ? 'Dolphins share lungs, milk, and mammal DNA — not shark ancestry.' : 'Convergent evolution: streamlined fins evolved independently!', 28, 398, '#eaf4f4', 16);
  }

  function sync() {
    c.querySelectorAll('[data-md]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-md') === E.mode ? 'true' : 'false'); });
    c.querySelectorAll('[data-dna]').forEach(function (b) { b.setAttribute('aria-pressed', (b.getAttribute('data-dna') === '1') === E.dna ? 'true' : 'false'); });
    c.querySelector('[data-read]').textContent = (E.mode === 'derived' ? 'Derived Traits' : 'Convergent Looks') + ' · DNA: ' + (E.dna ? 'ON' : 'OFF');
    draw();
  }
  window.KIA_TOY_IX2 = { state: E, sync: sync };
  sync();
})();
