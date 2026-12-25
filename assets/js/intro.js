/* Keep It Alive · intro.js · WATCH INTRO: a short painted slideshow (no video files). Autoplays once on a fresh device; ?demo= links skip it. */
(function () {
  'use strict';
  var SLIDES = [
    { img: 'assets/art/ch01/ch01-s1-p01.webp', k: 'TIDEWELL BIODOME', t: 'A glass dome on a warm coast. Sand, coral, sunset light. And one tall tank with brass bands: THE TANK.' },
    { img: 'assets/art/ch01/ch01-s1-p02.webp', k: 'THE ORGANISM', t: 'Inside it, every useful molecule the lab owns. Not alive yet. Not even a bag. Just soup.' },
    { img: 'assets/art/ch01/ch01-s1-p09.webp', k: 'THE LEAK', t: 'Physics wants it spread across the Pacific. The Leak is happy to help.' },
    { img: 'assets/art/ch01/ch01-s3-p08.webp', k: 'YOUR JOB', t: 'Build it one system at a time: a wall, power, a recipe, plumbing, a frame, a thermostat, defences, nerves.' },
    { img: 'assets/art/cast/mira-examiner.jpg', k: 'MIRA ASKS', t: '“Alive is a low bar. Clear it.”' }
  ];
  var ov = null, i = 0, timer = null;
  function root() { return window.KIA ? KIA.root() : ''; }
  function show(n) {
    i = n; var s = SLIDES[i];
    ov.querySelector('.in-img').innerHTML = '<img src="' + root() + s.img + '" alt="">';
    ov.querySelector('.in-k').textContent = s.k; ov.querySelector('.in-t').textContent = s.t;
    ov.querySelectorAll('.in-dots i').forEach(function (d, k) { d.className = k === i ? 'on' : ''; });
    clearTimeout(timer); timer = setTimeout(function () { if (i < SLIDES.length - 1) show(i + 1); else close(); }, 4200);
  }
  function close() { clearTimeout(timer); if (ov) { ov.remove(); ov = null; } if (window.KIA) KIA.ui('introSeen', 1); document.removeEventListener('keydown', key); }
  function key(e) { if (e.key === 'Escape') close(); if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'Enter') { e.preventDefault(); i < SLIDES.length - 1 ? show(i + 1) : close(); } }
  function play() {
    if (ov) return; ov = document.createElement('div'); ov.className = 'intro'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Intro');
    var dots = ''; SLIDES.forEach(function () { dots += '<i></i>'; });
    ov.innerHTML = '<div class="in-img"></div><div class="in-cap"><div class="in-k"></div><p class="in-t"></p><div class="in-dots">' + dots + '</div></div><button class="btn in-skip" type="button">SKIP →</button><div class="in-title">KEEP IT ALIVE</div>';
    document.body.appendChild(ov);
    ov.querySelector('.in-skip').onclick = close;
    ov.querySelector('.in-img').onclick = function () { i < SLIDES.length - 1 ? show(i + 1) : close(); };
    document.addEventListener('keydown', key);
    show(0);
  }
  function autoplay() {
    var skip = false; try { skip = !!sessionStorage.getItem('kia.skipIntro'); } catch (e) { }
    if (!skip && window.KIA && !KIA.ui('introSeen') && !KIA.preview()) play();
  }
  window.KIA_INTRO = { play: play, close: close, autoplay: autoplay, slides: SLIDES };
})();
