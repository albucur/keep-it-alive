/* Keep It Alive · VIII.2 · Wet Lab: EVIDENCE TABLE (640x440, >=16px). */
(function(){
  'use strict';
  var root = document.getElementById('toy-root');
  if(!root || !window.KIACH) return;
  var cfg = window.KIA_LESSON;
  var st = { id:'m2', org:'mito', clues:[true,false,false,false,false], won:false, pass:{}, last:'' };

  var CLUES = [
    '1. Double membrane (engulfment)',
    '2. Circular naked bacterial DNA',
    '3. Bacterial 70S ribosomes',
    '4. Divides by binary fission',
    '5. Bacterial rRNA sequence match'
  ];

  var refs = KIACH.toyShell(root, cfg, {
    w:640, h:440,
    controls:
      '<div class="tctrl">' +
      '<button class="btn" id="b-org" type="button">ORGANELLE: MITOCHONDRION</button>' +
      '<button class="btn" id="b-all" type="button">TOGGLE ALL 5</button>' +
      '<button class="btn" id="b-one" type="button">ONLY 1 CLUE</button>' +
      '<button class="btn pri" id="b-go" type="button">EVALUATE</button>' +
      '<button class="btn" id="b-lock" type="button">LOCK IN</button>' +
      '</div>'
  });

  var cv = refs.canvas, ctx = cv.getContext('2d');
  var bOrg = root.querySelector('#b-org'), bAll = root.querySelector('#b-all');
  var bOne = root.querySelector('#b-one'), bGo = root.querySelector('#b-go'), bLock = root.querySelector('#b-lock');

  function countOn(){ var n=0; for(var i=0;i<5;i++) if(st.clues[i]) n++; return n; }

  function draw(){
    ctx.fillStyle = '#061820'; ctx.fillRect(0,0,640,440);
    var n = countOn(), pct = n * 20;
    var isMito = st.org === 'mito';
    var acc = isMito ? '#f2b84b' : '#5be08c';

    // Header
    ctx.fillStyle = '#0b2531'; ctx.fillRect(16,14,608,48);
    ctx.strokeStyle = acc; ctx.lineWidth = 2; ctx.strokeRect(16,14,608,48);
    ctx.fillStyle = acc; ctx.font = 'bold 18px "Plex Mono",monospace';
    ctx.fillText(isMito ? 'MITOCHONDRION · α-PROTEOBACTERIA' : 'CHLOROPLAST · CYANOBACTERIA', 28, 44);

    // Evidence cards (clickable on canvas too)
    for(var i=0;i<5;i++){
      var y = 76 + i*48;
      var on = st.clues[i];
      ctx.fillStyle = on ? '#103442' : '#081d26';
      ctx.fillRect(16, y, 396, 40);
      ctx.strokeStyle = on ? '#3fe0cf' : '#1f4454'; ctx.lineWidth = 2;
      ctx.strokeRect(16, y, 396, 40);
      ctx.fillStyle = on ? '#eaf4f4' : '#7e99a2';
      ctx.font = 'bold 16px "Plex Mono",monospace';
      ctx.fillText((on ? '[✓] ' : '[ ] ') + CLUES[i], 28, y + 26);
    }

    // Strength meter panel
    ctx.fillStyle = '#0b2531'; ctx.fillRect(426, 76, 198, 232);
    ctx.strokeStyle = pct === 100 ? '#5be08c' : (pct <= 20 ? '#ff6b6b' : '#f2b84b');
    ctx.lineWidth = 2; ctx.strokeRect(426, 76, 198, 232);
    ctx.fillStyle = '#93aeb6'; ctx.font = 'bold 16px "Plex Mono",monospace';
    ctx.fillText('CASE STRENGTH', 452, 108);
    ctx.fillStyle = pct === 100 ? '#5be08c' : (pct <= 20 ? '#ff6b6b' : '#f2b84b');
    ctx.font = 'bold 34px "Plex Mono",monospace';
    ctx.fillText(pct + '%', 484, 158);

    // Bar
    ctx.fillStyle = '#061820'; ctx.fillRect(446, 180, 158, 24);
    ctx.fillStyle = pct === 100 ? '#5be08c' : (pct <= 20 ? '#ff6b6b' : '#f2b84b');
    ctx.fillRect(446, 180, Math.round(158 * pct / 100), 24);

    ctx.fillStyle = '#eaf4f4'; ctx.font = 'bold 16px "Plex Mono",monospace';
    ctx.fillText(pct === 100 ? 'AIRTIGHT' : (pct <= 20 ? 'WEAK (1 CLUE)' : 'PARTIAL'), 454, 240);
    ctx.fillStyle = '#93aeb6'; ctx.font = 'bold 16px "Plex Mono",monospace';
    ctx.fillText(n + ' / 5 CLUES', 470, 274);

    // Click hint + status
    ctx.fillStyle = '#0b2531'; ctx.fillRect(16, 326, 608, 98);
    ctx.strokeStyle = '#1f5468'; ctx.strokeRect(16, 326, 608, 98);
    ctx.fillStyle = '#3fe0cf'; ctx.font = 'bold 16px "Plex Mono",monospace';
    ctx.fillText('TIP: Click any clue row or use buttons, then EVALUATE.', 28, 358);
    ctx.fillStyle = '#eaf4f4'; ctx.font = 'bold 16px "Plex Mono",monospace';
    ctx.fillText(st.last || 'Five independent lines of evidence lock the endosymbiosis case.', 28, 396);
  }

  cv.addEventListener('click', function(e){
    var r = cv.getBoundingClientRect();
    var x = (e.clientX - r.left) * (640 / r.width);
    var y = (e.clientY - r.top) * (440 / r.height);
    if(x >= 16 && x <= 412){
      for(var i=0;i<5;i++){
        var ry = 76 + i*48;
        if(y >= ry && y <= ry+40){ st.clues[i] = !st.clues[i]; draw(); break; }
      }
    }
  });

  bOrg.onclick = function(){
    st.org = st.org === 'mito' ? 'chloro' : 'mito';
    bOrg.textContent = 'ORGANELLE: ' + (st.org === 'mito' ? 'MITOCHONDRION' : 'CHLOROPLAST');
    draw();
  };
  bAll.onclick = function(){
    var allOn = countOn() === 5;
    st.clues = [!allOn,!allOn,!allOn,!allOn,!allOn];
    draw();
  };
  bOne.onclick = function(){
    st.clues = [true,false,false,false,false];
    draw();
  };
  bGo.onclick = function(){
    var n = countOn();
    if(n === 1){
      st.pass.M2 = true; refs.pass('M2');
      st.last = 'WEAK CASE (20%): One clue alone never proves endosymbiosis.';
    } else if(n === 5 && st.org === 'mito'){
      st.pass.M1 = true; refs.pass('M1');
      st.pass.M4 = true; refs.pass('M4');
      st.last = '100% LOCKED: Mitochondria descend from aerobic α-proteobacteria!';
    } else if(n === 5 && st.org === 'chloro'){
      st.pass.M3 = true; refs.pass('M3');
      st.pass.M4 = true; refs.pass('M4');
      st.last = '100% LOCKED: Chloroplasts descend from photosynthetic cyanobacteria!';
    } else {
      st.last = n + '/5 clues active (' + (n*20) + '%). Gather all 5 for an airtight case!';
    }
    draw();
  };
  bLock.onclick = function(){
    if(st.pass.M1){
      KIACH.win(st, refs, 'Endosymbiosis proven with 5 independent structural + molecular clues!');
    } else {
      st.last = 'Evaluate all 5 clues on MITOCHONDRION (M1) first.';
      draw();
    }
  };
  draw();
})();
