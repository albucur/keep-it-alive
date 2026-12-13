/* Keep It Alive · icons.js · inline SVG icon set (no external files) */
(function () {
  'use strict';
  var S = function (p) { return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + p + '</svg>'; };
  var I = {
    story: S('<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 14l5-4 4 3 3-2 6 4"/><circle cx="16" cy="8" r="1.5"/>'),
    toy: S('<circle cx="12" cy="12" r="8"/><circle cx="9" cy="10" r="1.6"/><circle cx="14.5" cy="13.5" r="2.2"/><circle cx="14" cy="8.5" r="1"/>'),
    code: S('<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>'),
    field: S('<path d="M3 20h18"/><path d="M6 20V9l6-5 6 5v11"/><path d="M10 20v-5h4v5"/>'),
    log: S('<path d="M5 4h14v16H5z"/><path d="M8 8h3M8 12h8M8 16h6"/><circle cx="16" cy="8" r="1"/>'),
    lock: S('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),
    unlock: S('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.5-2"/>'),
    star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z"/></svg>',
    tank: S('<rect x="6" y="2" width="12" height="20" rx="5"/><path d="M6 7h12M6 17h12"/><circle cx="12" cy="12" r="2.5"/>'),
    drawer: S('<rect x="3" y="4" width="18" height="7" rx="1.5"/><rect x="3" y="13" width="18" height="7" rx="1.5"/><path d="M10 7.5h4M10 16.5h4"/>'),
    ride: S('<path d="M2 18c3-2 5-2 8 0s5 2 8 0 3-1 4-1"/><circle cx="12" cy="9" r="4"/><path d="M12 3v2"/>'),
    grip: S('<circle cx="9" cy="6" r="1"/><circle cx="15" cy="6" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="18" r="1"/><circle cx="15" cy="18" r="1"/>')
  };
  function paint(root) {
    (root || document).querySelectorAll('[data-icon]').forEach(function (el) {
      if (el.getAttribute('data-iconed')) return; var k = el.getAttribute('data-icon');
      if (I[k]) { el.insertAdjacentHTML('afterbegin', I[k]); el.setAttribute('data-iconed', '1'); }
    });
  }
  window.KIA_ICONS = { get: function (k) { return I[k] || ''; }, paint: paint, all: I };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { paint(); }); else paint();
})();
