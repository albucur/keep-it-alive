/* Keep It Alive · VIII.3 · Wet Lab: STAINING LAB (640x440, >=16px). */
(function(){
  'use strict';
  var root = document.getElementById('toy-root');
  if(!root || !window.KIACH) return;
  var cfg = window.KIA_LESSON;
  var st = { id:'m3', sample:'cheek', stain:'methylene', slip:'angled', won:false, pass:{}, last:'' };

  var refs = KIACH.toyShell(root, cfg, {
    w:640, h:440,
    controls:
      '<div class="tctrl">' +
      '<button class="btn" id="b-samp" type="button">SAMPLE: CHEEK</button>' +
      '<button class="btn" id="b-stain" type="button">STAIN: METHYLENE</button>' +
      '<button class="btn" id="b-slip" type="button">COVERSLIP: ANGLED</button>' +
      '<button class="btn pri" id="b-go" type="button">INSPECT</button>' +
      '<button class="btn" id="b-lock" type="button">LOCK IN</button>' +
      '</div>'
  });

  var cv = refs.canvas, ctx = cv.getContext('2d');
  var bSamp = root.querySelector('#b-samp'), bStain = root.querySelector('#b-stain');
  var bSlip = root.querySelector('#b-slip'), bGo = root.querySelector('#b-go'), bLock = root.querySelector('#b-lock');
  var STAINS = ['methylene','iodine','over'];

  function draw(){
    ctx.fillStyle = '#061820'; ctx.fillRect(0,0,640,440);
    ctx.fillStyle = '#0b2531'; ctx.fillRect(16,14,608,48);
    ctx.strokeStyle = '#3fe0cf'; ctx.lineWidth = 2; ctx.strokeRect(16,14,608,48);
    ctx.fillStyle = '#3fe0cf'; ctx.font = 'bold 18px "Plex Mono",monospace';
    ctx.fillText('EUKARYOTIC STAINING & COMPARTMENT LAB', 28, 44);

    // Microscope view
    ctx.save();
    ctx.beginPath(); ctx.arc(176, 212, 126, 0, Math.PI*2);
    ctx.fillStyle = st.stain === 'over' ? '#040a10' : (st.stain === 'iodine' ? '#241d0c' : '#0b2236');
    ctx.fill();
    ctx.strokeStyle = '#2c6d84'; ctx.lineWidth = 3; ctx.stroke();
    ctx.clip();

    if(st.stain === 'over'){
      ctx.fillStyle = '#0d141c';
      ctx.beginPath(); ctx.arc(176, 212, 76, 0, Math.PI*2); ctx.fill();
      ctx.fillStyle = '#ff6b6b'; ctx.font = 'bold 18px "Plex Mono",monospace';
      ctx.fillText('OVER-STAINED', 106, 218);
    } else if(st.sample === 'cheek'){
      // Irregular animal cheek cells
      var pts = [[142,190],[214,228],[156,256]];
      for(var i=0;i<pts.length;i++){
        ctx.fillStyle = '#3fe0cf33'; ctx.strokeStyle = '#3fe0cf'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.ellipse(pts[i][0], pts[i][1], 44, 28, i*0.5, 0, Math.PI*2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#f2b84b';
        ctx.beginPath(); ctx.arc(pts[i][0]+4, pts[i][1], 10, 0, Math.PI*2); ctx.fill();
      }
    } else {
      // Brick-like plant cells with walls + nuclei + chloroplasts
      for(var r=0;r<3;r++){
        for(var c=0;c<2;c++){
          var bx = 76 + c*100, by = 124 + r*60;
          ctx.fillStyle = '#5be08c22'; ctx.strokeStyle = '#5be08c'; ctx.lineWidth = 3;
          ctx.strokeRect(bx, by, 96, 54); ctx.fillRect(bx, by, 96, 54);
          ctx.fillStyle = '#f2b84b';
          ctx.beginPath(); ctx.arc(bx+26, by+27, 9, 0, Math.PI*2); ctx.fill();
          ctx.fillStyle = '#5be08c';
          ctx.beginPath(); ctx.ellipse(bx+68, by+18, 9, 5, 0, 0, Math.PI*2); ctx.fill();
          ctx.beginPath(); ctx.ellipse(bx+66, by+38, 9, 5, 0, 0, Math.PI*2); ctx.fill();
        }
      }
    }

    if(st.slip === 'flat'){
      // Dark-rimmed air bubbles
      var bub = [[124,154,22],[226,184,26],[186,266,19]];
      for(var b=0;b<bub.length;b++){
        ctx.fillStyle = '#eaf4f422'; ctx.strokeStyle = '#020608'; ctx.lineWidth = 7;
        ctx.beginPath(); ctx.arc(bub[b][0], bub[b][1], bub[b][2], 0, Math.PI*2); ctx.fill(); ctx.stroke();
      }
    }
    ctx.restore();

    // Right readout panel
    ctx.fillStyle = '#0b2531'; ctx.fillRect(326, 82, 298, 256);
    ctx.strokeStyle = '#1f5468'; ctx.lineWidth = 2; ctx.strokeRect(326, 82, 298, 256);
    ctx.fillStyle = '#f2b84b'; ctx.font = 'bold 18px "Plex Mono",monospace';
    ctx.fillText(st.sample === 'cheek' ? 'ANIMAL (CHEEK)' : 'PLANT (ONION/LEAF)', 342, 114);

    ctx.fillStyle = '#eaf4f4'; ctx.font = 'bold 16px "Plex Mono",monospace';
    if(st.sample === 'cheek'){
      ctx.fillText('• Flexible membrane', 342, 152);
      ctx.fillText('• Nucleus + Mito', 342, 182);
      ctx.fillText('• ER · Golgi · Lyso', 342, 212);
      ctx.fillText('• No wall / chloro', 342, 242);
    } else {
      ctx.fillText('• Rigid cell wall', 342, 152);
      ctx.fillText('• Large vacuole', 342, 182);
      ctx.fillText('• Chloroplasts + Mito', 342, 212);
      ctx.fillText('• Nucleus + ER/Golgi', 342, 242);
    }
    ctx.fillStyle = st.slip === 'flat' || st.stain === 'over' ? '#ff6b6b' : '#5be08c';
    ctx.fillText(st.stain === 'over' ? 'STATUS: OPAQUE!' : (st.slip === 'flat' ? 'STATUS: AIR BUBBLES!' : 'STATUS: CLEAR MOUNT'), 342, 302);

    // Bottom status
    ctx.fillStyle = '#0b2531'; ctx.fillRect(16, 356, 608, 68);
    ctx.strokeStyle = '#1f5468'; ctx.strokeRect(16, 356, 608, 68);
    ctx.fillStyle = '#eaf4f4'; ctx.font = 'bold 16px "Plex Mono",monospace';
    ctx.fillText(st.last || 'Lower coverslip at 45° angle; stain lightly to reveal nuclei.', 28, 396);
  }

  bSamp.onclick = function(){
    st.sample = st.sample === 'cheek' ? 'plant' : 'cheek';
    bSamp.textContent = 'SAMPLE: ' + st.sample.toUpperCase();
    draw();
  };
  bStain.onclick = function(){
    var idx = (STAINS.indexOf(st.stain) + 1) % STAINS.length;
    st.stain = STAINS[idx];
    bStain.textContent = 'STAIN: ' + st.stain.toUpperCase();
    draw();
  };
  bSlip.onclick = function(){
    st.slip = st.slip === 'angled' ? 'flat' : 'angled';
    bSlip.textContent = 'COVERSLIP: ' + st.slip.toUpperCase();
    draw();
  };
  bGo.onclick = function(){
    if(st.stain === 'over'){
      st.pass.M4 = true; refs.pass('M4');
      st.last = 'OVER-STAINED: Excess dye hides the nucleus and organelles!';
    } else if(st.slip === 'flat'){
      st.pass.M3 = true; refs.pass('M3');
      st.last = 'BUBBLE ARTIFACT: Flat coverslip traps dark-rimmed air bubbles!';
    } else if(st.sample === 'cheek' && st.stain === 'methylene'){
      st.pass.M1 = true; refs.pass('M1');
      st.last = 'CLEAN CHEEK MOUNT: Flexible membrane & blue-stained nuclei clear!';
    } else if(st.sample === 'plant' && st.stain === 'iodine'){
      st.pass.M2 = true; refs.pass('M2');
      st.last = 'CLEAN PLANT MOUNT: Rigid cell wall, vacuole & chloroplasts clear!';
    } else {
      st.last = 'Use METHYLENE for cheek or IODINE for plant with ANGLED coverslip.';
    }
    draw();
  };
  bLock.onclick = function(){
    if(st.pass.M1){
      KIACH.win(st, refs, 'Staining lab passed! Compartments keep conflicting chemistry separate.');
    } else {
      st.last = 'Inspect a clean CHEEK + METHYLENE + ANGLED mount (M1) first.';
      draw();
    }
  };
  draw();
})();
