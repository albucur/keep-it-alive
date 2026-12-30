/* Keep It Alive · VIII.1 · Field Trial: GRATICULE & SCALE. */
(function(){
  'use strict';
  var root = document.getElementById('field-root');
  if(!root || !window.KIACH) return;
  var cfg = window.KIA_LESSON;
  var tries = 0;

  var refs = KIACH.fieldShell(root, cfg, {
    w:640, h:400,
    form:
      '<div class="frow"><label for="f1">1. A cell spans 8 graticule units (1 unit = 2.5 µm). Actual width (µm):</label>' +
      '<input id="f1" type="number" step="1" placeholder="e.g. 20"></div>' +
      '<div class="frow"><label for="f2">2. Micrograph image is 40 mm wide; actual cell is 20 µm. Magnification (×):</label>' +
      '<input id="f2" type="number" step="1" placeholder="e.g. 2000"></div>' +
      '<div class="frow"><label for="f3">3. Why do bacteria hit a complexity ceiling as they grow larger?</label>' +
      '<select id="f3"><option value="">— choose —</option>' +
      '<option value="lazy">Bacteria are evolutionarily lazy</option>' +
      '<option value="sav">Outer-membrane SA:V drops, starving energy per gene</option>' +
      '<option value="dna">Bacteria cannot copy DNA</option></select></div>' +
      '<div class="tctrl"><button class="btn pri" id="f-go" type="button">LOCK IN</button></div>' +
      '<div id="f-msg" class="muted" style="margin-top:.5rem"></div>'
  });

  var cv = refs.canvas, ctx = cv.getContext('2d');
  function draw(msg, ok){
    ctx.fillStyle = '#061820'; ctx.fillRect(0,0,640,400);
    ctx.fillStyle = '#0b2531'; ctx.fillRect(20,20,600,360);
    ctx.strokeStyle = ok ? '#5be08c' : '#3fe0cf'; ctx.lineWidth = 2; ctx.strokeRect(20,20,600,360);
    ctx.fillStyle = '#3fe0cf'; ctx.font = 'bold 20px "Plex Mono",monospace';
    ctx.fillText('FIELD TRIAL · GRATICULE & MAGNIFICATION', 40, 64);
    ctx.fillStyle = '#eaf4f4'; ctx.font = 'bold 18px "Plex Mono",monospace';
    ctx.fillText('• 1 graticule unit = 2.5 µm (8 units = ? µm)', 40, 120);
    ctx.fillText('• 1 mm = 1,000 µm  →  40 mm = 40,000 µm', 40, 162);
    ctx.fillText('• M = Image / Actual', 40, 204);
    ctx.fillStyle = '#f2b84b'; ctx.font = 'bold 17px "Plex Mono",monospace';
    ctx.fillText(msg || 'Convert units carefully before dividing!', 40, 286);
  }
  draw('', false);

  root.querySelector('#f-go').onclick = function(){
    tries++;
    var a1 = Number(root.querySelector('#f1').value);
    var a2 = Number(root.querySelector('#f2').value);
    var a3 = root.querySelector('#f3').value;
    var r1 = Math.abs(a1 - 20) < 0.1;
    var r2 = Math.abs(a2 - 2000) < 1;
    var r3 = a3 === 'sav';
    var n = (r1?1:0) + (r2?1:0) + (r3?1:0);
    var stars = n === 3 ? (tries === 1 ? 3 : 2) : (n >= 1 ? 1 : 0);
    var txt = n + '/3 right: 8×2.5 = 20 µm; 40,000/20 = 2,000×; outer-membrane SA:V limits energy/gene.';
    root.querySelector('#f-msg').textContent = txt;
    draw(txt, n === 3);
    if(n >= 2) KIACH.fieldDone(cfg.id, stars, refs);
  };

  window.KIA_FIELD_VIII1 = { id:'m1', answers:{ width_um:20, magnification:2000, ceiling:'sav' } };
  window.KIA_QZ = window.KIA_QZ || {}; window.KIA_QZ.field = window.KIA_FIELD_VIII1;
})();
