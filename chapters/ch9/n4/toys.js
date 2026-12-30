/* Keep It Alive · IX.4 · SPECIMEN COMPARISON (window.KIA_TOY_IX4). */
(function () {
  'use strict';
  var E = { mission: 'M1', spec: 'mushroom', sort: 'fungi', didMush: false, didFern: false, didAnim: false, didPip: false };
  var SPECS = {
    mushroom:  { name: 'MUSHROOM',  want: 'fungi',  nut: 'External digest + absorb', wall: 'Chitin',    sym: 'Mycelium',   col: '#f2b84b' },
    fern:      { name: 'FERN',      want: 'plant',  nut: 'Photosynthesis (light)',   wall: 'Cellulose', sym: 'Vascular',   col: '#5be08c' },
    jellyfish: { name: 'JELLYFISH', want: 'animal', nut: 'Ingest + internal digest', wall: 'None',      sym: 'Radial',     col: '#3fe0cf' },
    insect:    { name: 'INSECT',    want: 'animal', nut: 'Ingest + internal digest', wall: 'None (exo)',sym: 'Bilateral',  col: '#3fe0cf' }
  };

  var refs = KIACH.toyShell({
    fx: 'lin',
    onMission: function (id) { E.mission = id; sync(); },
    onBreak: function (on) {
      if (on) { E.spec = 'mushroom'; E.sort = 'plant'; }
      else { E.spec = 'mushroom'; E.sort = 'fungi'; }
      sync();
      refs.console(on ? 'PIP’S TRAP: Mushrooms are NOT plants — zero chlorophyll, chitin walls!' : 'Mushroom sorted back to Kingdom Fungi.', on ? 'bad' : 'good');
    }
  });
  var cv = KIACH.canvas(refs.stage, 640, 440, 'Specimen comparison table for Fungi, Plants, and Animals');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }

  var c = refs.controls;
  c.innerHTML =
    '<div class="ctrl-row"><label>SPECIMEN</label><div class="seg"><button type="button" data-sp="mushroom">MUSHROOM</button><button type="button" data-sp="fern">FERN</button><button type="button" data-sp="jellyfish">JELLYFISH</button><button type="button" data-sp="insect">INSECT</button></div></div>' +
    '<div class="ctrl-row"><label>SORT AS</label><div class="seg"><button type="button" data-so="fungi">FUNGI</button><button type="button" data-so="plant">PLANT</button><button type="button" data-so="animal">ANIMAL</button></div></div>' +
    '<div class="ctrl-row readout" data-read></div>' +
    '<div class="ctrl-row"><button type="button" class="btn teal" data-run>CHECK</button><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  c.querySelectorAll('[data-sp]').forEach(function (b) { b.onclick = function () { E.spec = b.getAttribute('data-sp'); sync(); }; });
  c.querySelectorAll('[data-so]').forEach(function (b) {
    b.onclick = function () { E.sort = b.getAttribute('data-so'); refs.breakInput.checked = (E.spec === 'mushroom' && E.sort === 'plant'); sync(); };
  });

  c.querySelector('[data-run]').onclick = function () {
    KIA.toyRun(KIACH.cfg.id);
    var sp = SPECS[E.spec];
    if (E.spec === 'mushroom' && E.sort === 'plant') {
      E.didPip = true; refs.pass('M4');
      refs.console('MISMATCH CAUGHT: Fungi lack chlorophyll and are closer kin to animals!', 'bad');
    } else if (E.sort !== sp.want) {
      refs.console('MISMATCH: Check nutrition mode (' + sp.nut + ') and cell wall (' + sp.wall + ').', 'bad');
    } else if (E.spec === 'mushroom') {
      E.didMush = true; refs.pass('M1');
      refs.console('FUNGI VERIFIED: External digestion + chitin walls (sister clade to animals).', 'good');
    } else if (E.spec === 'fern') {
      E.didFern = true; refs.pass('M2');
      refs.console('PLANT VERIFIED: Photosynthesis + cellulose cell walls.', 'good');
    } else {
      E.didAnim = true; refs.pass('M3');
      refs.console('ANIMAL VERIFIED: Internal ingestion · Symmetry = ' + sp.sym.toUpperCase() + '!', 'good');
    }
    sync();
  };

  c.querySelector('[data-lock]').onclick = function () {
    var st = (E.didMush && E.didFern && E.didAnim && E.didPip) ? 3 : (E.didMush && E.didFern && E.didAnim) ? 2 : E.didMush ? 1 : 0;
    if (st > 0) KIACH.win(st, refs, 'Specimens sorted! Nutrition mode and body plan beat surface looks.');
    else refs.console('Sort MUSHROOM as FUNGI (M1) first.', 'bad');
  };

  function draw() {
    ctx.fillStyle = '#061820'; ctx.fillRect(0, 0, 640, 440);
    var sp = SPECS[E.spec], match = E.sort === sp.want;
    var bCol = match ? '#5be08c' : '#ff6b6b';

    ctx.fillStyle = '#0b2531'; ctx.fillRect(16, 14, 608, 48);
    ctx.strokeStyle = sp.col; ctx.lineWidth = 2; ctx.strokeRect(16, 14, 608, 48);
    txt('SPECIMEN: ' + sp.name + '  →  SORTED: ' + E.sort.toUpperCase(), 28, 44, sp.col, 18);

    // Table panel
    ctx.fillStyle = '#0b2531'; ctx.fillRect(16, 78, 608, 260);
    ctx.strokeStyle = bCol; ctx.lineWidth = 2; ctx.strokeRect(16, 78, 608, 260);

    txt('NUTRITION MODE:', 34, 124, '#93aeb6', 16);
    txt(sp.nut, 232, 124, '#eaf4f4', 17);

    txt('CELL WALL:', 34, 174, '#93aeb6', 16);
    txt(sp.wall, 232, 174, '#eaf4f4', 17);

    txt('BODY PLAN / SYM:', 34, 224, '#93aeb6', 16);
    txt(sp.sym, 232, 224, sp.col, 17);

    txt('MATCH STATUS:', 34, 286, '#93aeb6', 16);
    txt(match ? '✓ CONSISTENT WITH KINGDOM ' + sp.want.toUpperCase() : '✗ CONFLICT — RE-CHECK NUTRITION!', 232, 286, bCol, 17);

    ctx.fillStyle = '#0b2531'; ctx.fillRect(16, 356, 608, 68);
    ctx.strokeStyle = '#1f5468'; ctx.strokeRect(16, 356, 608, 68);
    txt('Whittaker (1969): Plants (light) · Fungi (absorb) · Animals (ingest).', 28, 396, '#eaf4f4', 16);
  }

  function sync() {
    c.querySelectorAll('[data-sp]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-sp') === E.spec ? 'true' : 'false'); });
    c.querySelectorAll('[data-so]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-so') === E.sort ? 'true' : 'false'); });
    c.querySelector('[data-read]').textContent = SPECS[E.spec].name + ' → ' + E.sort.toUpperCase();
    draw();
  }
  window.KIA_TOY_IX4 = { state: E, sync: sync };
  sync();
})();
