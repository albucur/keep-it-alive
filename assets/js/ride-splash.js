/* Keep It Alive · ride-splash.js · 2.5 s pure Canvas dive splash per tier. SKIP →, tap anywhere, Space, Enter or Esc. prefers-reduced-motion: one still frame. */
(function () {
  'use strict';
  var CFG = window.KIA_RIDE_CFG;
  function play(key, done) {
    var S = CFG.splash[key], tier = CFG.tiers.filter(function (t) { return t.key === key; })[0];
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var ov = document.createElement('div'); ov.className = 'splash'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', tier.name + ' dive');
    ov.innerHTML = '<canvas aria-hidden="true"></canvas><div class="sp-cap"><b>' + tier.name.toUpperCase() + '</b><span>' + S.depth + ' · ' + S.pressure + ' · ' + S.temp + ' °C</span></div><button type="button" class="btn sp-skip">SKIP →</button>';
    document.body.appendChild(ov);
    var cv = ov.querySelector('canvas'), x = cv.getContext('2d'), W = 0, H = 0, ended = false, raf = null, t0 = performance.now();
    function size() { var d = Math.min(2, window.devicePixelRatio || 1); W = ov.clientWidth; H = ov.clientHeight; cv.width = W * d; cv.height = H * d; x.setTransform(d, 0, 0, d, 0, 0); }
    size();
    function lerp(a, b, f) { return a + (b - a) * f; }
    function frame(f) {
      var p = S.palette, light = lerp(1, S.light, f);
      var g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, p[0]); g.addColorStop(1, p[1]); x.fillStyle = g; x.fillRect(0, 0, W, H);
      x.fillStyle = 'rgba(7,25,34,' + Math.max(0, Math.min(0.92, 1 - light)) + ')'; x.fillRect(0, 0, W, H);
      if (light > 1) { x.fillStyle = 'rgba(255,240,200,' + (light - 1) * 1.5 + ')'; x.fillRect(0, 0, W, H); }
      var cx = W / 2, cy = H / 2 + (key === 'tide' ? Math.sin(f * 20) * 4 : 0) + (key === 'savanna' ? lerp(-H * 0.3, 0, Math.min(1, f * 2)) : 0), r = Math.min(W, H) * 0.12;
      if (key === 'tide') for (var i = 0; i < 8; i++) { x.strokeStyle = 'rgba(255,255,255,.18)'; x.lineWidth = 3; x.beginPath(); x.ellipse((i * 157 + f * 300) % W, H - 40 - (i % 3) * 18, 60, 8, 0, 0, 7); x.stroke(); }
      if (key === 'vent') { for (var k = 0; k < 14; k++) { var pf = (f * 1.4 + k / 14) % 1; x.fillStyle = 'rgba(' + (30 + k * 4) + ',' + (20 + k * 2) + ',20,' + (0.8 - pf * 0.6) + ')'; x.beginPath(); x.arc(W * 0.72 + Math.sin(k + f * 6) * 30 * pf, H - pf * H * 0.9, 20 + pf * 60, 0, 7); x.fill(); } x.fillStyle = 'rgba(234,88,12,.5)'; x.beginPath(); x.arc(W * 0.72, H - 10, 40, 0, 7); x.fill(); }
      if (key === 'savanna') { x.fillStyle = '#d9c08f'; x.fillRect(0, H * 0.72, W, H * 0.28); x.strokeStyle = 'rgba(255,255,255,.85)'; x.lineWidth = 6; x.beginPath(); x.ellipse(cx, H * 0.78, lerp(W * 0.4, r * 1.6, f), 18, 0, 0, 7); x.stroke(); }
      for (var q = 0; q < S.rings; q++) { var rr = r * (1.6 + q * 0.5) * lerp(1.3, 1, f); x.strokeStyle = 'rgba(255,255,255,' + (0.35 - q * 0.04) + ')'; x.lineWidth = 2; x.beginPath(); x.arc(cx, cy, rr, 0, 7); x.stroke(); }
      if (key === 'reef') { var gr = r * 0.6 * Math.cbrt(lerp(1, 0.25, f)); x.fillStyle = 'rgba(255,255,255,.55)'; x.beginPath(); x.arc(cx + r * 2.4, cy, gr, 0, 7); x.fill(); }
      var og = x.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.1, cx, cy, r); og.addColorStop(0, '#7ff0dd'); og.addColorStop(0.7, '#178f86'); og.addColorStop(1, '#0b5f58');
      x.fillStyle = og; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.lineWidth = r * 0.08; x.strokeStyle = '#D97706'; x.stroke();
      for (var s = 0; s < 9; s++) { var a = s * 2.4, rad = r * 0.6 * Math.sqrt((s + 0.5) / 9); x.fillStyle = ['#E8735A', '#FBBF24', '#a7f3d0'][s % 3]; x.beginPath(); x.arc(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad, r * 0.06, 0, 7); x.fill(); }
      var gx = W - 46, gy = 40, gh = Math.min(220, H * 0.4), temp = lerp(15, S.temp, f), frac = Math.min(1, (temp - 0) / 360);
      x.fillStyle = 'rgba(255,255,255,.2)'; x.fillRect(gx, gy, 16, gh); x.fillStyle = S.temp > 100 ? '#EA580C' : '#FBBF24'; x.fillRect(gx, gy + gh * (1 - frac), 16, gh * frac);
      x.font = '700 12px ui-monospace,monospace'; x.fillStyle = '#eaf4f4'; x.textAlign = 'right'; x.fillText(Math.round(temp) + ' °C', gx - 6, gy + gh * (1 - frac) + 4); x.textAlign = 'left';
    }
    function end() { if (ended) return; ended = true; cancelAnimationFrame(raf); ov.remove(); document.removeEventListener('keydown', onKey); if (done) done(); }
    function onKey(e) { if (e.key === ' ' || e.key === 'Enter' || e.key === 'Escape') { e.preventDefault(); end(); } }
    document.addEventListener('keydown', onKey);
    ov.addEventListener('pointerup', end);
    if (reduce) { frame(1); setTimeout(end, 1500); }
    else (function loop(now) { var f = Math.min(1, (now - t0) / CFG.durationMs); frame(f); if (f < 1) raf = requestAnimationFrame(loop); else setTimeout(end, 150); })(t0);
    return { end: end };
  }
  window.KIA_SPLASH = { play: play };
})();
