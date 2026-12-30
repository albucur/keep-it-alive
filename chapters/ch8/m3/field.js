/* Keep It Alive · VIII.3 · Field Trial: CELL POSTAL SERVICE. */
(function(){
  'use strict';
  var root = document.getElementById('field-root');
  if(!root || !window.KIACH) return;
  var cfg = window.KIA_LESSON;
  var tries = 0;

  var refs = KIACH.fieldShell(root, cfg, {
    w:640, h:400,
    form:
      '<div class="frow"><label for="f1">1. Cytosol is pH 7.2 and lysosome lumen is pH 4.8. What is the pH difference (ΔpH)?</label>' +
      '<input id="f1" type="number" step="0.1" placeholder="e.g. 2.4"></div>' +
      '<div class="frow"><label for="f2">2. Palade’s protein export route (the cell’s postal service):</label>' +
      '<select id="f2"><option value="">— choose —</option>' +
      '<option value="er-golgi-ves">Rough ER → Golgi apparatus → Secretory vesicles</option>' +
      '<option value="lyso-nuc">Lysosome → Nucleus → Cell wall</option></select></div>' +
      '<div class="frow"><label for="f3">3. Which set of structures is found in plant cells but NOT animal cells?</label>' +
      '<select id="f3"><option value="">— choose —</option>' +
      '<option value="plant">Cell wall, chloroplasts, and large central vacuole</option>' +
      '<option value="mito">Mitochondria, ribosomes, and plasma membrane</option></select></div>' +
      '<div class="tctrl"><button class="btn pri" id="f-go" type="button">LOCK IN</button></div>' +
      '<div id="f-msg" class="muted" style="margin-top:.5rem"></div>'
  });

  var cv = refs.canvas, ctx = cv.getContext('2d');
  function draw(msg, ok){
    ctx.fillStyle = '#061820'; ctx.fillRect(0,0,640,400);
    ctx.fillStyle = '#0b2531'; ctx.fillRect(20,20,600,360);
    ctx.strokeStyle = ok ? '#5be08c' : '#3fe0cf'; ctx.lineWidth = 2; ctx.strokeRect(20,20,600,360);
    ctx.fillStyle = '#5be08c'; ctx.font = 'bold 20px "Plex Mono",monospace';
    ctx.fillText('FIELD TRIAL · CELL POSTAL SERVICE', 40, 64);
    ctx.fillStyle = '#eaf4f4'; ctx.font = 'bold 18px "Plex Mono",monospace';
    ctx.fillText('• Cytosol pH 7.2 vs Lysosome pH 4.8', 40, 122);
    ctx.fillText('• Palade (1974): Rough ER → Golgi → Vesicles', 40, 164);
    ctx.fillText('• Plant extras: Cell wall + Chloroplasts + Vacuole', 40, 206);
    ctx.fillStyle = '#f2b84b'; ctx.font = 'bold 17px "Plex Mono",monospace';
    ctx.fillText(msg || 'Verify compartmentalisation and Palade’s secretory route.', 40, 286);
  }
  draw('', false);

  root.querySelector('#f-go').onclick = function(){
    tries++;
    var a1 = Number(root.querySelector('#f1').value);
    var r1 = Math.abs(a1 - 2.4) < 0.05;
    var r2 = root.querySelector('#f2').value === 'er-golgi-ves';
    var r3 = root.querySelector('#f3').value === 'plant';
    var n = (r1?1:0) + (r2?1:0) + (r3?1:0);
    var stars = n === 3 ? (tries === 1 ? 3 : 2) : (n >= 1 ? 1 : 0);
    var txt = n + '/3 right: ΔpH = 2.4; Rough ER → Golgi → Vesicles; Wall + Chloroplasts + Vacuole.';
    root.querySelector('#f-msg').textContent = txt;
    draw(txt, n === 3);
    if(n >= 2) KIACH.fieldDone(cfg.id, stars, refs);
  };

  window.KIA_FIELD_VIII3 = { id:'m3', answers:{ delta_ph:2.4, route:'er-golgi-ves', plant_only:'plant' } };
  window.KIA_QZ = window.KIA_QZ || {}; window.KIA_QZ.field = window.KIA_FIELD_VIII3;
})();
