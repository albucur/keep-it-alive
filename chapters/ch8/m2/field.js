/* Keep It Alive · VIII.2 · Field Trial: ENDOSYMBIOSIS CASE. */
(function(){
  'use strict';
  var root = document.getElementById('field-root');
  if(!root || !window.KIACH) return;
  var cfg = window.KIA_LESSON;
  var tries = 0;

  var refs = KIACH.fieldShell(root, cfg, {
    w:640, h:400,
    form:
      '<div class="frow"><label for="f1">1. How many membranes surround a mitochondrion (inner bacterial + outer engulfment)?</label>' +
      '<input id="f1" type="number" step="1" placeholder="e.g. 2"></div>' +
      '<div class="frow"><label for="f2">2. Which ribosome size inside mitochondria matches bacteria?</label>' +
      '<select id="f2"><option value="">— choose —</option>' +
      '<option value="70S">70S ribosomes (bacterial size)</option>' +
      '<option value="80S">80S ribosomes (eukaryotic cytosol)</option></select></div>' +
      '<div class="frow"><label for="f3">3. Chloroplasts descend from which ancient bacterial group?</label>' +
      '<select id="f3"><option value="">— choose —</option>' +
      '<option value="cyano">Photosynthetic cyanobacteria</option>' +
      '<option value="archaea">Methanogenic archaea</option>' +
      '<option value="virus">Bacteriophage viruses</option></select></div>' +
      '<div class="tctrl"><button class="btn pri" id="f-go" type="button">LOCK IN</button></div>' +
      '<div id="f-msg" class="muted" style="margin-top:.5rem"></div>'
  });

  var cv = refs.canvas, ctx = cv.getContext('2d');
  function draw(msg, ok){
    ctx.fillStyle = '#061820'; ctx.fillRect(0,0,640,400);
    ctx.fillStyle = '#0b2531'; ctx.fillRect(20,20,600,360);
    ctx.strokeStyle = ok ? '#5be08c' : '#f2b84b'; ctx.lineWidth = 2; ctx.strokeRect(20,20,600,360);
    ctx.fillStyle = '#f2b84b'; ctx.font = 'bold 20px "Plex Mono",monospace';
    ctx.fillText('FIELD TRIAL · ENDOSYMBIOSIS CASE', 40, 64);
    ctx.fillStyle = '#eaf4f4'; ctx.font = 'bold 18px "Plex Mono",monospace';
    ctx.fillText('• Double membrane + circular DNA', 40, 122);
    ctx.fillText('• Bacterial 70S ribosomes + binary fission', 40, 164);
    ctx.fillText('• Mitochondria (α-proteobacteria) · Chloroplasts (cyano)', 40, 206);
    ctx.fillStyle = '#3fe0cf'; ctx.font = 'bold 17px "Plex Mono",monospace';
    ctx.fillText(msg || 'Lock in all three lines of endosymbiosis evidence.', 40, 286);
  }
  draw('', false);

  root.querySelector('#f-go').onclick = function(){
    tries++;
    var r1 = Number(root.querySelector('#f1').value) === 2;
    var r2 = root.querySelector('#f2').value === '70S';
    var r3 = root.querySelector('#f3').value === 'cyano';
    var n = (r1?1:0) + (r2?1:0) + (r3?1:0);
    var stars = n === 3 ? (tries === 1 ? 3 : 2) : (n >= 1 ? 1 : 0);
    var txt = n + '/3 right: 2 membranes, 70S bacterial ribosomes, cyanobacteria → chloroplasts.';
    root.querySelector('#f-msg').textContent = txt;
    draw(txt, n === 3);
    if(n >= 2) KIACH.fieldDone(cfg.id, stars, refs);
  };

  window.KIA_FIELD_VIII2 = { id:'m2', answers:{ membranes:2, ribosomes:'70S', chloro_ancestor:'cyano' } };
  window.KIA_QZ = window.KIA_QZ || {}; window.KIA_QZ.field = window.KIA_FIELD_VIII2;
})();
