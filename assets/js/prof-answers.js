/* Keep It Alive · prof-answers.js · Professor/Demo ribbon: SHOW ANSWERS + PLUG THEM IN (reads window.KIA_QZ, calls KIA_TOY_I1..I3 / KIA_FIELD_I1..I3; on MIRA ASKS uses KIA_RIDE). Loaded only in preview modes. */
(function () {
  'use strict';
  if (window.KIA_PROF) return;
  var A = window.KIA_ADMIN, panel = null;
  function esc(s) { return String(s).replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); }
  function close() { if (panel) { panel.remove(); panel = null; } A.ribbon('answers', 'SHOW ANSWERS + PLUG THEM IN', toggle, true); }
  function toggle() { if (panel) return close(); open(); }
  function open() {
    panel = document.createElement('div'); panel.className = 'prof-panel'; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Answer key');
    var h = '<button class="btn-x" aria-label="Close" data-x>✕</button><h3>ANSWER KEY · PLUG THEM IN</h3>';
    if (window.KIA_RIDE && KIA_RIDE.key) {
      var k = KIA_RIDE.key();
      h += k ? '<div class="ans"><b>' + esc(k.id) + '</b> ' + k.html + '</div><div class="row gap"><button class="btn amber small" data-plug-ride>PLUG IT IN</button></div>' : '<p>No question on screen.</p>';
    } else {
      var Q = window.KIA_QZ || {};
      if (Q.toy) {
        h += '<p><b>WET LAB</b> (' + esc(Q.toy.hook) + ')</p>';
        Q.toy.missions.forEach(function (m) { h += '<div class="ans"><b>' + m.id + '</b> ' + esc(m.answer) + '<div class="row gap" style="margin-top:.3rem"><button class="btn amber small" data-plug="' + m.id + '">PLUG ' + m.id + '</button></div></div>'; });
        h += '<div class="row gap"><button class="btn small" data-plug-all>PLUG ALL MISSIONS</button></div>';
      }
      if (Q.field) h += '<p style="margin-top:.8rem"><b>FIELD TRIAL</b> (' + esc(Q.field.hook) + ')</p><div class="ans">' + esc(Q.field.answer) + '<div class="row gap" style="margin-top:.3rem"><button class="btn amber small" data-plug-field>PLUG FIELD TRIAL</button></div></div>';
    }
    panel.innerHTML = h; document.body.appendChild(panel);
    A.ribbon('answers', 'HIDE ANSWERS', toggle, true);
    panel.querySelector('[data-x]').onclick = close;
    var Qz = window.KIA_QZ || {}, toy = Qz.toy && window[Qz.toy.hook], fld = Qz.field && window[Qz.field.hook];
    function goTab(t) { if (window.KIACH) { history.replaceState(history.state, '', '#' + t); KIACH.show(t, true); } }
    panel.querySelectorAll('[data-plug]').forEach(function (b) { b.onclick = function () { goTab('toy'); toy.solve(b.getAttribute('data-plug')); }; });
    var all = panel.querySelector('[data-plug-all]'); if (all) all.onclick = function () { goTab('toy'); Qz.toy.missions.forEach(function (m) { toy.solve(m.id); }); };
    var pf = panel.querySelector('[data-plug-field]'); if (pf) pf.onclick = function () { goTab('field'); fld.solve(); };
    var pr = panel.querySelector('[data-plug-ride]'); if (pr) pr.onclick = function () { KIA_RIDE.plug(); close(); };
  }
  window.KIA_PROF = { open: open, close: close, toggle: toggle };
  A.ribbon('answers', 'SHOW ANSWERS + PLUG THEM IN', toggle, true);
})();
