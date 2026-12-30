/* Keep It Alive · V.3 · CODON WHEEL DECODER (window.KIA_TOY_V3). */
(function () {
  'use strict';
  var E = { mission: 'M1', mut: 'none', frame: 0, didWT: false, didSilent: false, didFS: false, didP3: false };
  var refs = KIACH.toyShell({
    fx: 'lin',
    onMission: function (id) { E.mission = id; sync(); },
    onBreak: function (on) {
      E.frame = on ? 1 : 0;
      sync();
      refs.console(on ? 'WRONG READING FRAME (+1): every downstream codon is regrouped and scrambled!' : 'Reading frame reset to 0 (starts at AUG).', on ? 'bad' : 'good');
    }
  });
  var cv = KIACH.canvas(refs.stage, 640, 440, 'mRNA transcription and triplet codon decoder');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }

  var CODONS = {
    AUG: 'Met', UUU: 'Phe', UUC: 'Phe', CCU: 'Pro', UAA: 'STOP',
    GUC: 'Val', GUU: 'Val', UCC: 'Ser', CUU: 'Leu', UUG: 'Leu',
    UUA: 'Leu', GCU: 'Ala', GCC: 'Ala', CUA: 'Leu', UCU: 'Ser',
    AAA: 'Lys', AAG: 'Lys', GGA: 'Gly', UGG: 'Trp', CAA: 'Gln'
  };
  var SEQS = {
    none:   { dna: 'TACAAAGGAATT', mrna: 'AUGUUUCCUUAA', label: 'WILD TYPE' },
    silent: { dna: 'TACAAGGGAATT', mrna: 'AUGUUCCCUUAA', label: 'SILENT (UUU→UUC)' },
    ins1:   { dna: 'TACACAAAGGAATT', mrna: 'AUGUGUUUCCUUAA', label: 'INSERT +1 (FRAMESHIFT)' },
    ins3:   { dna: 'TACCGGAAAGGAATT', mrna: 'AUGGCCUUUCCUUAA', label: 'INSERT +3 (FRAME RESTORED)' }
  };

  var c = refs.controls;
  c.innerHTML =
    '<div class="ctrl-row"><label>MUTATION</label><div class="seg"><button type="button" data-mu="none">NONE</button><button type="button" data-mu="silent">SILENT</button><button type="button" data-mu="ins1">INSERT +1</button><button type="button" data-mu="ins3">INSERT +3</button></div></div>' +
    '<div class="ctrl-row"><label>FRAME</label><div class="seg"><button type="button" data-fr="0">FRAME 0</button><button type="button" data-fr="1">FRAME +1</button></div></div>' +
    '<div class="ctrl-row readout" data-read></div>' +
    '<div class="ctrl-row"><button type="button" class="btn teal" data-run>DECODE</button><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  var $ = function (s) { return c.querySelector(s) || document.querySelector('#toy-root ' + s); };
  c.querySelectorAll('[data-mu]').forEach(function (b) { b.onclick = function () { E.mut = b.getAttribute('data-mu'); sync(); }; });
  c.querySelectorAll('[data-fr]').forEach(function (b) { b.onclick = function () { E.frame = +b.getAttribute('data-fr'); refs.breakInput.checked = (E.frame === 1); sync(); }; });

  function decodeSeq() {
    var m = SEQS[E.mut].mrna.slice(E.frame);
    var codons = [], aas = [];
    for (var i = 0; i + 2 < m.length; i += 3) {
      var cd = m.slice(i, i + 3);
      codons.push(cd);
      aas.push(CODONS[cd] || 'Xaa');
    }
    return { codons: codons, aas: aas };
  }

  $('[data-run]').onclick = function () {
    KIA.toyRun(KIACH.cfg.id);
    var d = decodeSeq();
    if (E.frame === 0 && E.mut === 'none') { E.didWT = true; refs.console('Wild type decoded: ' + d.aas.join('–') + ' (clean enzyme!).', 'good'); }
    else if (E.frame === 0 && E.mut === 'silent') { E.didSilent = true; refs.console('Silent synonym: UUC still codes Phe → ' + d.aas.join('–') + ' unchanged!', 'good'); }
    else if (E.frame === 0 && E.mut === 'ins1') { E.didFS = true; refs.console('Frameshift! +1 base scrambles every downstream codon → ' + d.aas.join('–') + '.', 'bad'); }
    else if (E.frame === 0 && E.mut === 'ins3') { E.didP3 = true; refs.console('Crick & Brenner +3: inserts one Ala, then restores Phe–Pro–STOP!', 'good'); }
    else { refs.console('Frame +1 shift scrambles the ribosome output: ' + d.aas.join('–') + '.', 'bad'); }
    sync();
  };

  function checkMissions() {
    var m1 = E.didWT, m2 = E.didSilent, m3 = E.didFS, m4 = E.didP3;
    if (m1) refs.pass('M1'); if (m2) refs.pass('M2'); if (m3) refs.pass('M3'); if (m4) refs.pass('M4');
    return (m1 ? 1 : 0) + (m2 ? 1 : 0) + (m3 ? 1 : 0) + (m4 ? 1 : 0);
  }

  $('[data-lock]').onclick = function () {
    var n = checkMissions();
    var st = n === 4 ? 3 : n >= 3 ? 2 : n >= 1 ? 1 : 0;
    KIACH.win(st, refs, st === 3 ? 'All 4 missions cleared — triplet code & reading frame mastered.' : 'Pass M1–M3 for ★★, plus M4 BONUS for ★★★.');
  };

  function draw() {
    var g = ctx.createLinearGradient(0, 0, 0, 440); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 440);
    var s = SEQS[E.mut], d = decodeSeq();
    txt('CODON WHEEL DECODER', 24, 34, '#f2b84b', 18);
    txt('4³ = 64 CODONS', 616, 34, '#3fe0cf', 18, 'right');

    txt('MODE: ' + s.label + ' · FRAME ' + (E.frame ? '+1' : '0'), 24, 74, '#93aeb6', 16);
    txt('DNA 3′-' + s.dna + '-5′', 24, 118, '#eaf4f4', 16);
    txt('mRNA 5′-' + s.mrna + '-3′', 24, 152, '#3fe0cf', 16);

    // Draw codon boxes & amino acid beads
    var startX = 28, boxW = Math.min(112, Math.floor(580 / Math.max(1, d.codons.length)) - 8);
    for (var i = 0; i < d.codons.length; i++) {
      var x = startX + i * (boxW + 10);
      var isStop = d.aas[i] === 'STOP';
      var isBad = (E.frame === 1 || E.mut === 'ins1') && i >= 1;
      ctx.fillStyle = isBad ? 'rgba(255,107,107,0.22)' : isStop ? 'rgba(242,184,75,0.22)' : 'rgba(63,224,207,0.18)';
      ctx.strokeStyle = isBad ? '#ff6b6b' : isStop ? '#f2b84b' : '#3fe0cf';
      ctx.lineWidth = 2;
      ctx.fillRect(x, 188, boxW, 64); ctx.strokeRect(x, 188, boxW, 64);
      txt(d.codons[i], x + boxW / 2, 226, '#eaf4f4', 18, 'center');

      // Arrow down to amino acid bead
      ctx.strokeStyle = '#93aeb6'; ctx.beginPath(); ctx.moveTo(x + boxW / 2, 254); ctx.lineTo(x + boxW / 2, 286); ctx.stroke();
      ctx.fillStyle = isBad ? '#ff6b6b' : isStop ? '#f2b84b' : '#5be08c';
      ctx.beginPath(); ctx.arc(x + boxW / 2, 314, 26, 0, Math.PI * 2); ctx.fill();
      txt(d.aas[i], x + boxW / 2, 320, '#061820', 16, 'center');
    }

    txt('CHAIN: ' + d.aas.join(' – '), 320, 396, (E.frame === 0 && (E.mut === 'none' || E.mut === 'silent')) ? '#5be08c' : '#f2b84b', 18, 'center');
  }

  function sync() {
    c.querySelectorAll('[data-mu]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-mu') === E.mut ? 'true' : 'false'); });
    c.querySelectorAll('[data-fr]').forEach(function (b) { b.setAttribute('aria-pressed', +b.getAttribute('data-fr') === E.frame ? 'true' : 'false'); });
    $('[data-read]').textContent = 'Output: ' + decodeSeq().aas.join('–');
    checkMissions();
    draw();
  }

  window.KIA_TOY_V3 = { solve: function () { E.didWT = E.didSilent = E.didFS = E.didP3 = true; E.mut = 'none'; E.frame = 0; sync(); $('[data-lock]').click(); } };
  sync();
})();
