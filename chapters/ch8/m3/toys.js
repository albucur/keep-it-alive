/* Keep It Alive · VIII.3 · STAINING LAB (window.KIA_TOY_VIII3). */
(function () {
  'use strict';
  var E = { mission: 'M1', sample: 'cheek', stain: 'methylene', slip: 'angled', didCheek: false, didPlant: false, didBubble: false, didOver: false };

  var refs = KIACH.toyShell({
    fx: 'lin',
    onMission: function (id) { E.mission = id; sync(); },
    onBreak: function (on) {
      E.slip = on ? 'flat' : 'angled';
      sync();
      refs.console(on ? 'FLAT COVERSLIP: dark-rimmed air bubbles trapped under the glass!' : '45° angled coverslip restored — bubbles cleared.', on ? 'bad' : 'good');
    }
  });
  var cv = KIACH.canvas(refs.stage, 640, 440, 'Animal cheek and plant cell staining lab with coverslip and stain controls');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }

  var c = refs.controls;
  c.innerHTML =
    '<div class="ctrl-row"><label>SAMPLE</label><div class="seg"><button type="button" data-samp="cheek">CHEEK (ANIMAL)</button><button type="button" data-samp="plant">PLANT (ONION)</button></div></div>' +
    '<div class="ctrl-row"><label>STAIN</label><div class="seg"><button type="button" data-st="methylene">METHYLENE</button><button type="button" data-st="iodine">IODINE</button><button type="button" data-st="over">OVER</button></div></div>' +
    '<div class="ctrl-row"><label>COVERSLIP</label><div class="seg"><button type="button" data-sl="angled">ANGLED 45°</button><button type="button" data-sl="flat">FLAT</button></div></div>' +
    '<div class="ctrl-row readout" data-read></div>' +
    '<div class="ctrl-row"><button type="button" class="btn teal" data-run>INSPECT</button><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  c.querySelectorAll('[data-samp]').forEach(function (b) { b.onclick = function () { E.sample = b.getAttribute('data-samp'); sync(); }; });
  c.querySelectorAll('[data-st]').forEach(function (b) { b.onclick = function () { E.stain = b.getAttribute('data-st'); sync(); }; });
  c.querySelectorAll('[data-sl]').forEach(function (b) {
    b.onclick = function () {
      E.slip = b.getAttribute('data-sl');
      refs.breakInput.checked = (E.slip === 'flat');
      sync();
    };
  });

  c.querySelector('[data-run]').onclick = function () {
    KIA.toyRun(KIACH.cfg.id);
    if (E.stain === 'over') {
      E.didOver = true; refs.pass('M4');
      refs.console('OVER-STAINED: Excess dye hides the nucleus and organelles!', 'bad');
    } else if (E.slip === 'flat') {
      E.didBubble = true; refs.pass('M3');
      refs.console('BUBBLE ARTIFACT: Flat coverslip traps dark-rimmed air bubbles!', 'bad');
    } else if (E.sample === 'cheek' && E.stain === 'methylene') {
      E.didCheek = true; refs.pass('M1');
      refs.console('CLEAN CHEEK MOUNT: Flexible membrane & blue-stained nuclei clear!', 'good');
    } else if (E.sample === 'plant' && E.stain === 'iodine') {
      E.didPlant = true; refs.pass('M2');
      refs.console('CLEAN PLANT MOUNT: Rigid cell wall, vacuole & chloroplasts clear!', 'good');
    } else {
      refs.console('Use METHYLENE for cheek or IODINE for plant with ANGLED coverslip.', 'bad');
    }
    sync();
  };

  c.querySelector('[data-lock]').onclick = function () {
    var st = (E.didCheek && E.didPlant && E.didBubble && E.didOver) ? 3 : (E.didCheek && E.didPlant && E.didBubble) ? 2 : E.didCheek ? 1 : 0;
    if (st > 0) KIACH.win(st, refs, 'Staining lab passed! Compartments keep conflicting chemistry separate.');
    else refs.console('Inspect a clean CHEEK + METHYLENE + ANGLED mount (M1) first.', 'bad');
  };

  function draw() {
    ctx.fillStyle = '#061820'; ctx.fillRect(0, 0, 640, 440);
    ctx.fillStyle = '#0b2531'; ctx.fillRect(16, 14, 608, 48);
    ctx.strokeStyle = '#3fe0cf'; ctx.lineWidth = 2; ctx.strokeRect(16, 14, 608, 48);
    txt('EUKARYOTIC STAINING & COMPARTMENT LAB', 28, 44, '#3fe0cf', 18);

    ctx.save();
    ctx.beginPath(); ctx.arc(176, 212, 122, 0, Math.PI * 2);
    ctx.fillStyle = E.stain === 'over' ? '#040a10' : (E.stain === 'iodine' ? '#241d0c' : '#0b2236');
    ctx.fill();
    ctx.strokeStyle = '#2c6d84'; ctx.lineWidth = 3; ctx.stroke();
    ctx.clip();

    if (E.stain === 'over') {
      ctx.fillStyle = '#0d141c';
      ctx.beginPath(); ctx.arc(176, 212, 76, 0, Math.PI * 2); ctx.fill();
      txt('OVER-STAINED', 176, 218, '#ff6b6b', 18, 'center');
    } else if (E.sample === 'cheek') {
      var pts = [[142, 190], [214, 228], [156, 256]];
      for (var i = 0; i < pts.length; i++) {
        ctx.fillStyle = '#3fe0cf33'; ctx.strokeStyle = '#3fe0cf'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.ellipse(pts[i][0], pts[i][1], 44, 28, i * 0.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#f2b84b';
        ctx.beginPath(); ctx.arc(pts[i][0] + 4, pts[i][1], 10, 0, Math.PI * 2); ctx.fill();
      }
    } else {
      for (var r = 0; r < 3; r++) {
        for (var col = 0; col < 2; col++) {
          var bx = 76 + col * 100, by = 124 + r * 60;
          ctx.fillStyle = '#5be08c22'; ctx.strokeStyle = '#5be08c'; ctx.lineWidth = 3;
          ctx.strokeRect(bx, by, 96, 54); ctx.fillRect(bx, by, 96, 54);
          ctx.fillStyle = '#f2b84b';
          ctx.beginPath(); ctx.arc(bx + 26, by + 27, 9, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#5be08c';
          ctx.beginPath(); ctx.ellipse(bx + 68, by + 18, 9, 5, 0, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.ellipse(bx + 66, by + 38, 9, 5, 0, 0, Math.PI * 2); ctx.fill();
        }
      }
    }
    if (E.slip === 'flat') {
      var bub = [[124, 154, 22], [226, 184, 26], [186, 266, 19]];
      for (var b = 0; b < bub.length; b++) {
        ctx.fillStyle = '#eaf4f422'; ctx.strokeStyle = '#020608'; ctx.lineWidth = 7;
        ctx.beginPath(); ctx.arc(bub[b][0], bub[b][1], bub[b][2], 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
    }
    ctx.restore();

    ctx.fillStyle = '#0b2531'; ctx.fillRect(326, 82, 298, 256);
    ctx.strokeStyle = '#1f5468'; ctx.lineWidth = 2; ctx.strokeRect(326, 82, 298, 256);
    txt(E.sample === 'cheek' ? 'ANIMAL (CHEEK)' : 'PLANT (ONION/LEAF)', 342, 114, '#f2b84b', 18);
    if (E.sample === 'cheek') {
      txt('• Flexible membrane', 342, 152, '#eaf4f4', 16);
      txt('• Nucleus + Mito', 342, 182, '#eaf4f4', 16);
      txt('• ER · Golgi · Lyso', 342, 212, '#eaf4f4', 16);
      txt('• No wall / chloro', 342, 242, '#eaf4f4', 16);
    } else {
      txt('• Rigid cell wall', 342, 152, '#eaf4f4', 16);
      txt('• Large vacuole', 342, 182, '#eaf4f4', 16);
      txt('• Chloroplasts + Mito', 342, 212, '#eaf4f4', 16);
      txt('• Nucleus + ER/Golgi', 342, 242, '#eaf4f4', 16);
    }
    var bad = E.slip === 'flat' || E.stain === 'over';
    txt(E.stain === 'over' ? 'STATUS: OPAQUE!' : (E.slip === 'flat' ? 'STATUS: AIR BUBBLES!' : 'STATUS: CLEAR MOUNT'), 342, 302, bad ? '#ff6b6b' : '#5be08c', 16);

    ctx.fillStyle = '#0b2531'; ctx.fillRect(16, 356, 608, 68);
    ctx.strokeStyle = '#1f5468'; ctx.strokeRect(16, 356, 608, 68);
    txt('Lower coverslip at 45°; stain lightly to reveal nuclei.', 28, 396, '#eaf4f4', 16);
  }

  function sync() {
    c.querySelectorAll('[data-samp]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-samp') === E.sample ? 'true' : 'false'); });
    c.querySelectorAll('[data-st]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-st') === E.stain ? 'true' : 'false'); });
    c.querySelectorAll('[data-sl]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-sl') === E.slip ? 'true' : 'false'); });
    c.querySelector('[data-read]').textContent = E.sample.toUpperCase() + ' · ' + E.stain.toUpperCase() + ' · ' + E.slip.toUpperCase();
    draw();
  }
  window.KIA_TOY_VIII3 = { state: E, sync: sync };
  sync();
})();
