/* Keep It Alive · VIII.1 · Wet Lab: SCALE COMPARISON (640x440, >=16px). */
(function(){
  'use strict';
  var root = document.getElementById('toy-root');
  if(!root || !window.KIACH) return;
  var cfg = window.KIA_LESSON;
  var st = { id:'m1', cal:true, cell:'bact', measured:false, won:false, pass:{}, last:'' };

  var CELLS = {
    bact:  { name:'BACTERIUM (2 µm)',   diam:2,  sav:3.0,  epg:'1× (OPTIMAL)',  ok:true,  col:'#3fe0cf', desc:'Outer membrane powers ~4,000 genes cleanly.' },
    giant: { name:'GIANT BACT (20 µm)', diam:20, sav:0.3,  epg:'0.1× (STARVED)',ok:false, col:'#ff6b6b', desc:'10× wider → 1,000× volume, only 100× membrane!' },
    euk:   { name:'EUKARYOTE (20 µm)',  diam:20, sav:18.0, epg:'5,000× (RICH)', ok:true,  col:'#5be08c', desc:'Internal mitochondria fold huge cristae area!' }
  };

  var refs = KIACH.toyShell(root, cfg, {
    w:640, h:440,
    controls:
      '<div class="tctrl">' +
      '<button class="btn" id="b-cal" type="button">CALIBRATE: ON</button>' +
      '<button class="btn" id="b-cell" type="button">CELL: BACTERIUM (2 µm)</button>' +
      '<button class="btn pri" id="b-go" type="button">MEASURE</button>' +
      '<button class="btn" id="b-lock" type="button">LOCK IN</button>' +
      '</div>'
  });

  var cv = refs.canvas, ctx = cv.getContext('2d');
  var bCal = root.querySelector('#b-cal'), bCell = root.querySelector('#b-cell');
  var bGo = root.querySelector('#b-go'), bLock = root.querySelector('#b-lock');
  var ORDER = ['bact','giant','euk'];

  function draw(){
    ctx.fillStyle = '#061820'; ctx.fillRect(0,0,640,440);
    var c = CELLS[st.cell];
    var shownDiam = st.cal ? c.diam : c.diam * 10;

    ctx.fillStyle = '#0b2531'; ctx.fillRect(16,16,608,52);
    ctx.strokeStyle = '#1f5468'; ctx.lineWidth = 2; ctx.strokeRect(16,16,608,52);
    ctx.fillStyle = '#3fe0cf'; ctx.font = 'bold 18px "Plex Mono",monospace';
    ctx.fillText('GRATICULE SCALE LAB', 30, 48);
    ctx.fillStyle = st.cal ? '#5be08c' : '#ff6b6b';
    ctx.fillText(st.cal ? 'CAL: 1 UNIT = 2.5 µm' : 'UNCALIBRATED (10× ERR)', 325, 48);

    // Microscope field circle
    ctx.save();
    ctx.beginPath(); ctx.arc(176, 224, 126, 0, Math.PI*2);
    ctx.fillStyle = '#071f29'; ctx.fill();
    ctx.strokeStyle = '#2c6d84'; ctx.lineWidth = 3; ctx.stroke();
    ctx.clip();

    // Graticule ticks
    ctx.strokeStyle = '#3fe0cf66'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(50, 224); ctx.lineTo(302, 224); ctx.stroke();
    for(var i=0;i<=10;i++){
      var gx = 76 + i*20;
      ctx.beginPath(); ctx.moveTo(gx, 214); ctx.lineTo(gx, 234); ctx.stroke();
    }

    // Cell graphic
    if(st.cell === 'bact'){
      ctx.fillStyle = '#3fe0cf44'; ctx.strokeStyle = '#3fe0cf'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.roundRect(154, 212, 44, 24, 12); ctx.fill(); ctx.stroke();
    } else if(st.cell === 'giant'){
      ctx.fillStyle = '#ff6b6b28'; ctx.strokeStyle = '#ff6b6b'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(176, 224, 82, 0, Math.PI*2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ff6b6b'; ctx.font = 'bold 16px "Plex Mono",monospace';
      ctx.fillText('LOW SA:V', 132, 230);
    } else {
      ctx.fillStyle = '#5be08c22'; ctx.strokeStyle = '#5be08c'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(176, 224, 82, 0, Math.PI*2); ctx.fill(); ctx.stroke();
      // Nucleus + mitochondria
      ctx.fillStyle = '#f2b84b44'; ctx.strokeStyle = '#f2b84b'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(154, 206, 24, 0, Math.PI*2); ctx.fill(); ctx.stroke();
      var mpos = [[212,188],[216,246],[150,264],[124,234],[196,216]];
      for(var k=0;k<mpos.length;k++){
        ctx.fillStyle = '#ff6b6b88'; ctx.strokeStyle = '#f2b84b'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.ellipse(mpos[k][0], mpos[k][1], 14, 7, 0.4*k, 0, Math.PI*2); ctx.fill(); ctx.stroke();
      }
    }
    ctx.restore();

    // Readout box on right
    ctx.fillStyle = '#0b2531'; ctx.fillRect(326, 92, 298, 260);
    ctx.strokeStyle = c.col; ctx.lineWidth = 2; ctx.strokeRect(326, 92, 298, 260);

    ctx.fillStyle = '#eaf4f4'; ctx.font = 'bold 18px "Plex Mono",monospace';
    ctx.fillText(c.name, 342, 126);

    ctx.fillStyle = '#93aeb6'; ctx.font = 'bold 16px "Plex Mono",monospace';
    ctx.fillText('MEASURED DIAMETER:', 342, 166);
    ctx.fillStyle = st.cal ? '#eaf4f4' : '#ff6b6b';
    ctx.font = 'bold 22px "Plex Mono",monospace';
    ctx.fillText(shownDiam + ' µm' + (st.cal ? '' : ' (10× OFF!)'), 342, 194);

    ctx.fillStyle = '#93aeb6'; ctx.font = 'bold 16px "Plex Mono",monospace';
    ctx.fillText('EFFECTIVE MEMBRANE SA:V:', 342, 232);
    ctx.fillStyle = c.col; ctx.font = 'bold 20px "Plex Mono",monospace';
    ctx.fillText(c.sav.toFixed(1) + ' µm⁻¹', 342, 258);

    ctx.fillStyle = '#93aeb6'; ctx.font = 'bold 16px "Plex Mono",monospace';
    ctx.fillText('ENERGY PER GENE:', 342, 296);
    ctx.fillStyle = c.col; ctx.font = 'bold 20px "Plex Mono",monospace';
    ctx.fillText(c.epg, 342, 324);

    // Status bar
    ctx.fillStyle = '#0b2531'; ctx.fillRect(16, 370, 608, 54);
    ctx.strokeStyle = '#1f5468'; ctx.strokeRect(16, 370, 608, 54);
    ctx.fillStyle = '#eaf4f4'; ctx.font = 'bold 16px "Plex Mono",monospace';
    ctx.fillText(st.last || c.desc, 28, 403);
  }

  bCal.onclick = function(){
    st.cal = !st.cal;
    bCal.textContent = 'CALIBRATE: ' + (st.cal ? 'ON' : 'OFF');
    draw();
  };
  bCell.onclick = function(){
    var idx = (ORDER.indexOf(st.cell) + 1) % ORDER.length;
    st.cell = ORDER[idx];
    bCell.textContent = 'CELL: ' + CELLS[st.cell].name;
    draw();
  };
  bGo.onclick = function(){
    st.measured = true;
    if(!st.cal){
      st.pass.M4 = true; refs.pass('M4');
      st.last = 'FAULT CAUGHT: Uncalibrated graticule is off by 10×!';
    } else if(st.cell === 'bact'){
      st.pass.M1 = true; refs.pass('M1');
      st.last = 'CALIBRATED: 2 µm bacterium keeps high SA:V and full ATP/gene.';
    } else if(st.cell === 'giant'){
      st.pass.M2 = true; refs.pass('M2');
      st.last = 'WALL HIT: 20 µm bacterium drops SA:V 10× — energy/gene starves!';
    } else {
      st.pass.M3 = true; refs.pass('M3');
      st.last = 'WALL BROKEN: Internal mitochondria deliver 5,000× energy/gene!';
    }
    draw();
  };
  bLock.onclick = function(){
    if(st.pass.M1){
      KIACH.win(st, refs, 'Scale & energy-per-gene ceiling mapped! Internal mitochondria break the SA:V wall.');
    } else {
      st.last = 'Measure calibrated BACTERIUM (M1) first before locking in.';
      draw();
    }
  };
  draw();
})();
