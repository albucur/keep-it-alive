/* Keep It Alive · Shift XIII.2 (r2) · Shape-Matching Model & Adaptive Memory Audit */
(function () {
  'use strict';
  var L = window.KIACH;

  function buildToy() {
    var ab = 'A', exp = '1ST', tested = false;
    var m1 = false, m2 = false, m3 = false, m4 = false, selfHit = false;

    var refs = L.toyShell({
      fx: 'lin',
      onMission: function (m) {
        if (m === 'M1') return m1;
        if (m === 'M2') return m2;
        if (m === 'M3') return m3;
        if (m === 'M4') return m4;
        return false;
      },
      onBreak: function () { return selfHit; }
    });

    var cv = L.canvas(refs.stage, 640, 440, 'Antibody shape-matching and primary vs secondary curve');
    var ctx = cv.ctx;

    function rowBtn(parent, txt, fn) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'btn ghost small'; b.textContent = txt;
      b.onclick = fn; parent.appendChild(b); return b;
    }

    var ctrl = refs.ctrl;
    var r1 = document.createElement('div'); r1.className = 'ctl-row'; ctrl.appendChild(r1);
    var bA = rowBtn(r1, 'ANTIBODY A (MATCH)', function () { ab = 'A'; tested = false; sync(); });
    var bB = rowBtn(r1, 'ANTIBODY B (MISMATCH)', function () { ab = 'B'; tested = false; sync(); });
    var bSelf = rowBtn(r1, 'SELF-REACTIVE', function () { ab = 'SELF'; tested = false; sync(); });

    var r2 = document.createElement('div'); r2.className = 'ctl-row'; ctrl.appendChild(r2);
    var b1 = rowBtn(r2, '1ST EXPOSURE', function () { exp = '1ST'; tested = false; sync(); });
    var b2 = rowBtn(r2, '2ND EXPOSURE', function () { exp = '2ND'; tested = false; sync(); });
    var bV = rowBtn(r2, 'VACCINE', function () { exp = 'VAC'; tested = false; sync(); });
    var bGo = rowBtn(r2, 'TEST BIND', runTest);
    bGo.classList.add('amber');

    function runTest() {
      tested = true;
      if (ab === 'SELF') {
        selfHit = true;
        refs.console('Autoimmune friendly fire! Self-reactive receptor binds host cell — Break Rule triggered!', 'bad');
        refs.check(); draw(); return;
      }
      if (ab === 'B') {
        m1 = true;
        refs.console('Shape B fails to fit Antigen A — no clonal selection triggered. M1 cleared!', 'good');
        refs.check(); draw(); return;
      }
      if (exp === '1ST') {
        m2 = true;
        refs.console('Primary match! Clonal selection builds effectors + memory cells after a ~7-day lag. M2 cleared!', 'good');
      } else if (exp === '2ND') {
        m3 = true;
        refs.console('Secondary surge! Memory cells launch a rapid, 10× higher antibody peak in ~2 days. M3 cleared!', 'good');
      } else {
        m4 = true;
        refs.console('Vaccine primes memory cells safely with harmless antigens — ready for fast secondary defence! M4 cleared!', 'good');
      }
      refs.check(); draw();
    }

    function sync() {
      bA.classList.toggle('teal', ab === 'A');
      bB.classList.toggle('teal', ab === 'B');
      bSelf.classList.toggle('amber', ab === 'SELF');
      b1.classList.toggle('teal', exp === '1ST');
      b2.classList.toggle('teal', exp === '2ND');
      bV.classList.toggle('teal', exp === 'VAC');
      draw();
    }

    function draw() {
      ctx.clearRect(0, 0, 640, 440);
      ctx.fillStyle = '#071722'; ctx.fillRect(0, 0, 640, 440);

      ctx.fillStyle = '#e8f7fa'; ctx.font = 'bold 18px system-ui,sans-serif';
      ctx.fillText('SHAPE-MATCHING & ANTIBODY MEMORY', 20, 32);

      // Left panel: Antigen & Y-shaped Antibody
      ctx.strokeStyle = '#254a60'; ctx.lineWidth = 2;
      ctx.strokeRect(20, 52, 280, 360);

      // Target cell (Pathogen or Self)
      var isSelf = ab === 'SELF';
      ctx.beginPath(); ctx.arc(160, 145, 48, 0, Math.PI * 2);
      ctx.fillStyle = isSelf ? '#3e7cb1' : '#8b5cf6'; ctx.fill();
      ctx.fillStyle = '#ffffff'; ctx.font = 'bold 16px system-ui,sans-serif';
      ctx.fillText(isSelf ? 'HOST CELL' : (exp === 'VAC' ? 'VACCINE' : 'SPORE'), isSelf ? 116 : 128, 151);

      // Antigen triangular notch on bottom of cell
      ctx.fillStyle = '#ffd166';
      ctx.beginPath(); ctx.moveTo(142, 192); ctx.lineTo(178, 192); ctx.lineTo(160, 218); ctx.closePath(); ctx.fill();

      // Y-shaped antibody below
      var yOff = tested && (ab === 'A' || ab === 'SELF') ? 226 : 268;
      ctx.strokeStyle = ab === 'A' ? '#5ce1e6' : ab === 'B' ? '#ff8a65' : '#ff6b6b';
      ctx.lineWidth = 8; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(160, yOff + 86); ctx.lineTo(160, yOff + 36);
      ctx.lineTo(132, yOff);
      ctx.moveTo(160, yOff + 36); ctx.lineTo(188, yOff);
      ctx.stroke();

      ctx.fillStyle = '#e8f7fa'; ctx.font = 'bold 16px system-ui,sans-serif';
      var st = !tested ? 'PRESS TEST BIND' : (ab === 'SELF' ? 'FRIENDLY FIRE!' : ab === 'B' ? 'NO FIT (MISMATCH)' : 'LOCKED FIT · CLONE!');
      ctx.fillText(st, 52, 392);

      // Right panel: Antibody Concentration vs Days graph
      ctx.strokeStyle = '#254a60'; ctx.lineWidth = 2;
      ctx.strokeRect(320, 52, 300, 360);
      ctx.fillStyle = '#ffd166'; ctx.font = 'bold 16px system-ui,sans-serif';
      ctx.fillText('ANTIBODY LEVEL vs DAYS', 342, 82);

      // Axes
      ctx.strokeStyle = '#8fb8c9'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(352, 354); ctx.lineTo(600, 354); ctx.moveTo(352, 354); ctx.lineTo(352, 110); ctx.stroke();
      ctx.fillStyle = '#9cc0d0'; ctx.font = 'bold 16px system-ui,sans-serif';
      ctx.fillText('Days', 550, 384);

      if (tested && ab === 'A') {
        // Primary curve
        ctx.strokeStyle = '#5ce1e6'; ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(352, 354);
        ctx.quadraticCurveTo(395, 352, 424, 282);
        ctx.quadraticCurveTo(454, 344, 488, 340);
        ctx.stroke();
        ctx.fillStyle = '#5ce1e6'; ctx.fillText('1st (lag ~7d)', 366, 266);

        if (exp === '2ND' || exp === 'VAC') {
          ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 5;
          ctx.beginPath();
          ctx.moveTo(488, 340);
          ctx.quadraticCurveTo(510, 130, 536, 136);
          ctx.quadraticCurveTo(568, 152, 598, 224);
          ctx.stroke();
          ctx.fillStyle = '#ffd166'; ctx.fillText(exp === 'VAC' ? 'Memory ready!' : '2nd (fast, 10×)', 470, 126);
        }
      } else {
        ctx.fillStyle = '#9cc0d0'; ctx.font = 'bold 16px system-ui,sans-serif';
        ctx.fillText(ab === 'SELF' && tested ? 'Self-tolerance failed!' : 'Run TEST BIND to plot', 382, 236);
      }
    }

    sync();
  }

  function buildField() {
    var qs = [
      { title: 'CLONAL SELECTION', prompt: 'How does the body get thousands of antibodies that fit a brand-new pathogen antigen?', opts: ['Pre-existing lymphocyte with matching receptor multiplies', 'Antibodies reshape themselves on contact', 'Red blood cells mutate into lymphocytes'], ans: 0 },
      { title: 'SECONDARY RESPONSE', prompt: 'Compared with a first infection, how does a second exposure to the same antigen look on an antibody graph?', opts: ['Shorter lag time and a much higher, longer-lasting peak', 'Identical lag and identical peak', 'Slower start and lower peak'], ans: 0 },
      { title: 'VACCINATION MECHANISM', prompt: 'Why does a vaccine protect against a dangerous disease without causing it?', opts: ['Safe antigens trigger clonal selection and memory cells first', 'Vaccines act as permanent antibiotics in blood', 'Vaccines seal skin permanently'], ans: 0 },
      { title: 'AUTOIMMUNITY', prompt: 'What happens if self-reactive lymphocytes are not deleted or silenced?', opts: ['Autoimmune attack against the body’s own healthy cells', 'Faster phagocytosis of bacteria only', 'Complete immunity to all viruses'], ans: 0 },
      { title: 'WHY COLDS RETURN', prompt: 'If immune memory lasts years, why can you catch another cold next winter?', opts: ['Different strains carry altered surface antigens', 'Memory cells disappear after 24 hours', 'Innate barriers stop working in winter'], ans: 0 }
    ];
    L.fieldQuiz(qs);
  }

  L.register({ toy: buildToy, field: buildField });
})();
