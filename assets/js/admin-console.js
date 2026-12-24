/* Keep It Alive · admin-console.js · Professor console (admin/index.html) */
(function () {
  'use strict';
  var K = window.KIA, A = window.KIA_ADMIN, host = document.getElementById('console');
  function esc(s) { return String(s).replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); }
  if (!A.isProf()) {
    host.innerHTML = '<div class="panel"><h2>PROFESSOR MODE REQUIRED</h2><p class="muted">Long-press the <b>build v1.2</b> label on THE TANK for 3 seconds, or enter the passcode here.</p><button class="btn" data-enter>ENTER PASSCODE</button></div>';
    host.querySelector('[data-enter]').onclick = function () { A.prompt('prof'); };
    return;
  }
  var real = null; try { real = JSON.parse(localStorage.getItem('kia.v1') || 'null'); } catch (e) { }
  var s = K.fix(real);
  var rows = K.REQ.map(function (id) { var l = s.les[id]; return '<tr><td>' + K.LESSONS[id].code + ' ' + K.LESSONS[id].title + '</td><td>' + (l.done ? 'DONE' : '—') + '</td><td>' + l.toy.stars + '★</td><td>' + l.field.stars + '★</td><td>' + Object.keys(l.toy.m).join(' ') + '</td></tr>'; }).join('');
  var tiers = K.TIERS.map(function (t) { var r = s.ride[t]; return '<tr><td>' + t + '</td><td>' + r.runs + '</td><td>' + r.best + '</td><td>' + (r.cleared ? '✓' : '—') + '</td><td>' + (r.perfect ? '✓' : '—') + '</td></tr>'; }).join('');
  host.innerHTML = '<div class="console-grid">' +
    '<div class="panel"><h2>STUDENT SAVE (this device)</h2><div class="key-wrap"><table class="key-table"><tr><th>SHIFT</th><th>DONE</th><th>WET LAB</th><th>FIELD</th><th>MISSIONS</th></tr>' + rows + '</table></div><p class="muted">VIABLE: ' + (s.viable ? 'yes' : 'no') + '</p></div>' +
    '<div class="panel"><h2>MIRA ASKS</h2><div class="key-wrap"><table class="key-table"><tr><th>TIER</th><th>RUNS</th><th>BEST</th><th>CLEARED</th><th>PERFECT</th></tr>' + tiers + '</table></div></div>' +
    '<div class="panel"><h2>TOOLS</h2><div class="row gap"><button class="btn" data-save>SAVE CODE…</button><button class="btn coral" data-reset>RESET STUDENT SAVE</button></div><p class="muted" style="margin-top:.6rem">Preview mode never writes to the student save; reset is the one deliberate exception and asks first.</p></div>' +
    '</div><div class="panel"><h2>CHECKRIDE ANSWER KEY (seed 1)</h2><div class="key-wrap" id="ride-key"></div></div>';
  host.querySelector('[data-save]').onclick = function () { KIA_SAVEPANEL.open(); };
  host.querySelector('[data-reset]').onclick = function () { if (confirm('Erase the student save on this device? This cannot be undone (copy a save code first).')) { localStorage.removeItem('kia.v1'); location.reload(); } };
  if (window.KIA_RIDE_DATA && window.KIA_RIDE_ENGINE) {
    var items = KIA_RIDE_DATA.items, h = '<table class="key-table"><tr><th>ID</th><th>TIER</th><th>FMT</th><th>ANSWER</th></tr>';
    items.forEach(function (it) { var k = KIA_RIDE_ENGINE.keyFor(it, 1); h += '<tr><td>' + it.id + '</td><td>' + it.tier + '</td><td>' + it.fmt + '</td><td>' + k.html + '</td></tr>'; });
    document.getElementById('ride-key').innerHTML = h + '</table>';
    if (window.KIA_MATH) KIA_MATH.render(host);
  }
})();
