/* tools/overflow.js - injected by tests: returns elements that stick out past the viewport width (horizontal overflow). */
(function () {
  var W = document.documentElement.clientWidth, out = [];
  if (document.documentElement.scrollWidth > W + 1) out.push({ sel: 'document', w: document.documentElement.scrollWidth, vw: W });
  document.querySelectorAll('body *').forEach(function (e) {
    var cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden' || cs.position === 'fixed') return;
    var r = e.getBoundingClientRect(); if (!r.width || !r.height) return;
    var p = e.parentElement, clipped = false; while (p && p !== document.body) { var ps = getComputedStyle(p); if (/(auto|scroll|hidden|clip)/.test(ps.overflowX)) { clipped = true; break; } p = p.parentElement; }
    if (!clipped && (r.right > W + 1 || r.left < -1)) out.push({ sel: e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (e.className && typeof e.className === 'string' ? '.' + e.className.trim().split(/\s+/).join('.') : ''), right: Math.round(r.right), vw: W });
  });
  return out.slice(0, 12);
})();
