/* Keep It Alive · Shift XIII.1 (r1) · Blood Smear Lab & Barrier/Phagocyte Audit */
(function () {
  'use strict';
  var L = window.KIACH;

  function buildToy() {
    var focus = 'BLURRY', mag = 100, view = 'SMEAR', hist = 0, selIdx = 0;
    var rbcOk = false, phagOk = false, infOk = false, focusedOk = false;
    var tAnim = 0;
    var cells = [
      { type: 'RBC', x: 160, y: 150, r: 22, label: 'Cell A' },
      { type: 'PHAG', x: 330, y: 190, r: 34, label: 'Cell B' },
      { type: 'LYMPH', x: 485, y: 155, r: 30, label: 'Cell C' },
      { type: 'RBC', x: 235, y: 295, r: 22, label: 'Cell D' },
      { type: 'RBC', x: 430, y: 315, r: 22, label: 'Cell E' }
    ];

    var refs = L.toyShell({
      fx: 'lin',
      onMission: function (m) {
        if (m === 'M1') return focusedOk;
        if (m === 'M2') return rbcOk;
        if (m === 'M3') return phagOk;
        if (m === 'M4') return infOk;
        return false;
      },
      onBreak: function () { return focus === 'BLURRY'; }
    });

    var cv = L.canvas(refs.stage, 640, 440, 'Stained blood smear and inflammation lab');
    var ctx = cv.ctx;

    function rowBtn(parent, txt, fn) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'btn ghost small'; b.textContent = txt;
      b.onclick = fn; parent.appendChild(b); return b;
    }

    var ctrl = refs.ctrl;
    var r1 = document.createElement('div'); r1.className = 'ctl-row'; ctrl.appendChild(r1);
    var bBlur = rowBtn(r1, 'FOCUS: BLURRY', function () { focus = 'BLURRY'; sync(); refs.console('Out of focus: purple nuclei vanish — Break Rule triggered!', 'bad'); refs.check(); });
    var bSharp = rowBtn(r1, 'FOCUS: SHARP', function () { focus = 'SHARP'; sync(); checkFocus(); });
    var b100 = rowBtn(r1, '100×', function () { mag = 100; sync(); });
    var b400 = rowBtn(r1, '400×', function () { mag = 400; sync(); checkFocus(); });

    var r2 = document.createElement('div'); r2.className = 'ctl-row'; ctrl.appendChild(r2);
    var bSmear = rowBtn(r2, 'VIEW: SMEAR', function () { view = 'SMEAR'; sync(); });
    var bBreach = rowBtn(r2, 'VIEW: BREACH', function () { view = 'BREACH'; sync(); refs.console('Skin breach view active. Release HISTAMINE to trigger inflammation.', 'good'); });
    var bHist = rowBtn(r2, 'RELEASE HISTAMINE', function () {
      view = 'BREACH'; hist = 1; infOk = true; sync();
      refs.console('Histamine released: vessels dilate, warm blood flows in, phagocytes engulf Spore! M4 cleared.', 'good');
      refs.check();
    });

    var r3 = document.createElement('div'); r3.className = 'ctl-row'; ctrl.appendChild(r3);
    rowBtn(r3, 'NEXT CELL', function () { selIdx = (selIdx + 1) % cells.length; draw(); });
    rowBtn(r3, 'CLASSIFY: RED CELL', function () { classify('RBC'); });
    rowBtn(r3, 'CLASSIFY: PHAGOCYTE', function () { classify('PHAG'); });
    rowBtn(r3, 'CLASSIFY: LYMPHOCYTE', function () { classify('LYMPH'); });

    function checkFocus() {
      if (focus === 'SHARP' && mag === 400) {
        focusedOk = true;
        refs.console('Sharp 400× optics! Purple white-cell nuclei stand out clearly against pale red discs. M1 cleared.', 'good');
        refs.check();
      }
    }

    function classify(guess) {
      if (focus !== 'SHARP') {
        refs.console('Blurry slide! Focus SHARP at 400× first so nuclei are visible.', 'bad');
        refs.check();
        return;
      }
      var c = cells[selIdx];
      if (c.type === guess) {
        if (guess === 'RBC') { rbcOk = true; refs.console(c.label + ' confirmed: pale biconcave disc, no nucleus — RED BLOOD CELL! M2 cleared.', 'good'); }
        else if (guess === 'PHAG') { phagOk = true; refs.console(c.label + ' confirmed: large cell with multi-lobed purple nucleus — PHAGOCYTE! M3 cleared.', 'good'); }
        else { refs.console(c.label + ' confirmed: large round purple nucleus — LYMPHOCYTE (adaptive defender)!', 'good'); }
        refs.check();
      } else {
        var hint = c.type === 'RBC' ? 'small pale disc with NO nucleus' : c.type === 'PHAG' ? 'large cell with a multi-lobed purple nucleus' : 'cell with one big round purple nucleus';
        refs.console('Mismatch on ' + c.label + ': look at size and nucleus shape (' + hint + ').', 'bad');
      }
      draw();
    }

    cv.cv.addEventListener('click', function (e) {
      if (view !== 'SMEAR') return;
      var p = cv.pt(e);
      for (var i = 0; i < cells.length; i++) {
        var dx = p.x - cells[i].x, dy = p.y - cells[i].y;
        if (dx * dx + dy * dy <= (cells[i].r + 14) * (cells[i].r + 14)) {
          selIdx = i; draw(); return;
        }
      }
    });

    function sync() {
      bBlur.classList.toggle('amber', focus === 'BLURRY');
      bSharp.classList.toggle('teal', focus === 'SHARP');
      b100.classList.toggle('teal', mag === 100);
      b400.classList.toggle('teal', mag === 400);
      bSmear.classList.toggle('teal', view === 'SMEAR');
      bBreach.classList.toggle('teal', view === 'BREACH');
      bHist.classList.toggle('amber', hist === 1);
      draw();
    }

    function draw() {
      tAnim += 0.06;
      ctx.clearRect(0, 0, 640, 440);
      ctx.fillStyle = '#071722';
      ctx.fillRect(0, 0, 640, 440);

      if (view === 'SMEAR') {
        // Microscope field circle
        ctx.save();
        ctx.beginPath(); ctx.arc(320, 225, 185, 0, Math.PI * 2);
        ctx.fillStyle = focus === 'SHARP' ? '#1c2638' : '#18202c';
        ctx.fill();
        ctx.lineWidth = 4; ctx.strokeStyle = '#5ce1e6'; ctx.stroke();
        ctx.clip();

        var scale = mag === 400 ? 1.0 : 0.72;
        cells.forEach(function (c, i) {
          var cx = 320 + (c.x - 320) * scale, cy = 225 + (c.y - 225) * scale, r = c.r * scale;
          ctx.save();
          if (focus === 'BLURRY') ctx.globalAlpha = 0.48;
          if (c.type === 'RBC') {
            ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.fillStyle = '#d98a96'; ctx.fill();
            ctx.beginPath(); ctx.arc(cx, cy, r * 0.45, 0, Math.PI * 2);
            ctx.fillStyle = '#f2b8c0'; ctx.fill();
          } else if (c.type === 'PHAG') {
            ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.fillStyle = '#c8d6eb'; ctx.fill();
            if (focus === 'SHARP') {
              ctx.fillStyle = '#6f42c1';
              ctx.beginPath(); ctx.arc(cx - r * 0.3, cy - r * 0.15, r * 0.28, 0, Math.PI * 2);
              ctx.arc(cx + r * 0.26, cy - r * 0.2, r * 0.26, 0, Math.PI * 2);
              ctx.arc(cx + r * 0.05, cy + r * 0.28, r * 0.27, 0, Math.PI * 2);
              ctx.fill();
            }
          } else {
            ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.fillStyle = '#c8d6eb'; ctx.fill();
            if (focus === 'SHARP') {
              ctx.fillStyle = '#5a2ea6';
              ctx.beginPath(); ctx.arc(cx, cy, r * 0.72, 0, Math.PI * 2); ctx.fill();
            }
          }
          ctx.restore();
          if (i === selIdx) {
            ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.arc(cx, cy, r + 7, 0, Math.PI * 2); ctx.stroke();
          }
        });
        ctx.restore();

        ctx.fillStyle = '#e8f7fa'; ctx.font = 'bold 18px system-ui,sans-serif';
        ctx.fillText('BLOOD SMEAR · ' + mag + '× · ' + focus, 20, 30);
        ctx.fillStyle = '#ffd166'; ctx.font = 'bold 16px system-ui,sans-serif';
        ctx.fillText('SELECTED: ' + cells[selIdx].label + ' (tap any cell)', 20, 422);
      } else {
        // Skin breach + inflammation + phagocytosis view
        ctx.fillStyle = '#2a3d4f'; ctx.fillRect(0, 70, 260, 46); ctx.fillRect(380, 70, 260, 46);
        ctx.fillStyle = '#ff8a65'; ctx.font = 'bold 16px system-ui,sans-serif';
        ctx.fillText('SKIN BREACH', 268, 98);

        // Capillary bed
        var capH = hist ? 76 : 44;
        ctx.fillStyle = hist ? '#7b2232' : '#4a1b26';
        ctx.fillRect(0, 310 - capH / 2, 640, capH);
        ctx.strokeStyle = hist ? '#ff8a65' : '#8d4b58'; ctx.lineWidth = 3;
        ctx.strokeRect(0, 310 - capH / 2, 640, capH);

        // Spore particles entering breach
        ctx.fillStyle = '#9be564';
        for (var s = 0; s < 3; s++) {
          ctx.beginPath(); ctx.arc(295 + s * 28, 155 + (s % 2) * 18, 13, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = '#e8f7fa'; ctx.font = 'bold 16px system-ui,sans-serif';
        ctx.fillText('SPORE INVADERS', 252, 134);

        // Phagocytes migrating up when histamine is released
        var py = hist ? 186 : 310;
        for (var p = 0; p < 3; p++) {
          var px = 240 + p * 80;
          ctx.beginPath(); ctx.arc(px, py, 24, 0, Math.PI * 2);
          ctx.fillStyle = '#5ce1e6'; ctx.fill();
          ctx.fillStyle = '#071722'; ctx.font = 'bold 16px system-ui,sans-serif';
          ctx.fillText('P', px - 6, py + 6);
        }

        ctx.fillStyle = '#e8f7fa'; ctx.font = 'bold 18px system-ui,sans-serif';
        ctx.fillText(hist ? 'INFLAMMATION ACTIVE: VASODILATION + PHAGOCYTOSIS' : 'BREACH DETECTED · ALARM OFF', 20, 36);
        ctx.fillStyle = hist ? '#7ce0a8' : '#ffd166'; ctx.font = 'bold 16px system-ui,sans-serif';
        ctx.fillText(hist ? 'Phagocytes squeeze out of widened capillaries and engulf Spore.' : 'Press RELEASE HISTAMINE to dilate vessel and summon phagocytes.', 20, 416);
      }
    }

    sync();
  }

  function buildField() {
    var qs = [
      { title: 'AIRWAY DEFENCE', prompt: 'Dust and bacteria are inhaled into the trachea. Which first-line innate barrier clears them?', opts: ['Mucus traps microbes; cilia sweep them upward', 'Antibodies dissolve them in 1 second', 'Memory B cells divide in the lung'], ans: 0 },
      { title: 'SWALLOWED PATHOGENS', prompt: 'Microbes arrive on food in the stomach. What kills most of them before they reach the gut?', opts: ['Low-pH hydrochloric acid (pH ~2)', 'Red blood cells engulfing them', 'Myelin sheaths'], ans: 0 },
      { title: 'RED, WARM, SWOLLEN SCRAPE', prompt: 'Minutes after a skin scrape, local capillaries widen and leak fluid. What triggered this?', opts: ['Histamine / local inflammatory alarm signals', 'Clonal selection of plasma cells', 'Antibiotic secretion by skin'], ans: 0 },
      { title: 'SMEAR IDENTIFICATION', prompt: 'At 400× you see a large white blood cell with a multi-lobed purple nucleus. What is its job?', opts: ['Phagocyte — engulfs and digests invaders', 'Red blood cell — carries O₂', 'Platelet — carries nerve spikes'], ans: 0 },
      { title: 'INNATE MEMORY CHECK', prompt: 'Does innate immunity (barriers + phagocytes) react faster on a second encounter with the same microbe?', opts: ['No — innate defence is fast, general, and has no memory', 'Yes — phagocytes store antigen memory', 'Only after a vaccine'], ans: 0 }
    ];
    L.fieldQuiz(qs);
  }

  L.register({ toy: buildToy, field: buildField });
})();
