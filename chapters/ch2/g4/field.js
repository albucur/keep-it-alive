/* Keep It Alive · II.4 · FIELD TRIAL (window.KIA_FIELD_II4). Deterministic applied challenge. */
(function () {
  'use strict';
  var C = KIACH.cfg, K = KIA;
  var R = KIACH.fieldShell({ fx: 'log' });
  var cv = KIACH.canvas(R.stage, 640, 400, 'Field Trial bench');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }
  function bg() { var g = ctx.createLinearGradient(0, 0, 0, 400); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820'); ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 400); }
  var c = KIACH.el('div', 'panel'); R.ctrl.appendChild(c);

  /* SUGAR-POOR POOL: inside sugar higher than outside, so entry is uphill: pumps. Each pump moves 3 units and costs 1 ATP. Demand 12 units. */
  var DEMAND = 12, PER = 3;
  var S = { door: null, pumps: 0, hot: false };
  c.innerHTML = '<div class="ctrl-row"><label>DOOR</label><div class="seg wrapseg"><button type="button" data-d="holes">OPEN HOLES</button><button type="button" data-d="carrier">CARRIER</button><button type="button" data-d="pump">PUMP</button></div></div>' +
    '<div class="ctrl-row"><label>PUMPS</label><span class="stepper"><button type="button" class="btn ghost small" data-n="-1" aria-label="Fewer pumps">−</button><output data-o="n">0</output><button type="button" class="btn ghost small" data-n="1" aria-label="More pumps">+</button></span></div>' +
    '<div class="ctrl-row"><label>BAY</label><button type="button" class="btn ghost small" data-hot aria-pressed="false">TEMPERATURE: NORMAL</button></div>' +
    '<div class="ctrl-row readout" data-read></div>' +
    '<div class="ctrl-row"><button type="button" class="btn amber" data-lock>RUN / LOCK IN</button></div>';
  c.querySelectorAll('[data-d]').forEach(function (b) { b.onclick = function () { S.door = b.getAttribute('data-d'); sync(); }; });
  c.querySelectorAll('[data-n]').forEach(function (b) { b.onclick = function () { S.pumps = Math.max(0, Math.min(8, S.pumps + (+b.getAttribute('data-n')))); sync(); }; });
  c.querySelector('[data-hot]').onclick = function () { S.hot = !S.hot; sync(); };
  function need() { return Math.ceil(DEMAND / (S.hot ? 2 : PER)); }
  function sync() {
    c.querySelectorAll('[data-d]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-d') === S.door ? 'true' : 'false'); });
    c.querySelector('[data-o="n"]').textContent = S.pumps;
    c.querySelector('[data-hot]').textContent = 'TEMPERATURE: ' + (S.hot ? 'HIGH (MEMBRANE LEAKY)' : 'NORMAL');
    c.querySelector('[data-read]').textContent = 'Demand ' + DEMAND + ' units · each pump moves ' + (S.hot ? 2 : PER) + ' · ATP = pumps × 1';
    draw();
  }
  function draw() {
    bg();
    ctx.strokeStyle = '#D97706'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(320, 200, 120, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = 'rgba(23,143,134,.6)'; ctx.beginPath(); ctx.arc(320, 200, 114, 0, Math.PI * 2); ctx.fill();
    for (var i = 0; i < S.pumps; i++) { var a = -Math.PI / 2 + i * Math.PI * 2 / Math.max(1, S.pumps); ctx.fillStyle = S.door === 'pump' ? '#3fe0cf' : '#93aeb6'; ctx.fillRect(320 + Math.cos(a) * 120 - 8, 200 + Math.sin(a) * 120 - 12, 16, 24); }
    txt('INSIDE: SUGAR HIGH', 320, 205, '#eaf4f4', 16, 'center');
    txt('OUTSIDE: SUGAR POOR', 320, 40, '#93aeb6', 16, 'center');
    txt('PUMPS ' + S.pumps + ' · ATP ' + S.pumps, 320, 370, '#3fe0cf', 18, 'center');
  }
  c.querySelector('[data-lock]').onclick = function () { finish(false); };
  function finish(auto) {
    if (auto) { S.door = 'pump'; S.pumps = need(); }
    var ok = S.door === 'pump' && S.pumps >= need();
    var stars = !ok ? 0 : S.pumps === need() ? 3 : 2;
    KIACH.fieldDone(stars, R, ok ? 'Pumps move sugar uphill. ' + S.pumps + ' pumps spend ' + S.pumps + ' ATP.' : S.door === 'pump' ? 'Too few pumps: need at least ' + need() + '.' : 'Downhill doors cannot bring sugar in against its gradient. Use pumps.', 'Minimum pumps = ⌈' + DEMAND + ' / ' + (S.hot ? 2 : PER) + '⌉ = ' + need() + '.');
    sync();
  }
  window.KIA_FIELD_II4 = { need: need, solve: function () { finish(true); } };
  window.KIA_QZ = window.KIA_QZ || {};
  window.KIA_QZ.field = { hook: 'KIA_FIELD_II4', answer: 'Pumps: ⌈12 / 3⌉ = 4 pumps, 4 ATP. If the membrane is leaky (2 units per pump), ⌈12 / 2⌉ = 6 pumps.' };
  sync();

})();
