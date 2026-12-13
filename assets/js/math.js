/* Keep It Alive · math.js · one KaTeX render helper. Delimiters: \( … \) inline, \[ … \] display. Never dollar signs. */
(function () {
  'use strict';
  var OPTS = {
    delimiters: [{ left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }],
    throwOnError: false,
    ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code', 'option', 'input']
  };
  function render(root) {
    root = root || document.body;
    if (!root || typeof window.renderMathInElement !== 'function') return;
    try { window.renderMathInElement(root, OPTS); } catch (e) { }
  }
  function tex(src, display) {
    if (!window.katex) return src;
    try { return window.katex.renderToString(src, { throwOnError: false, displayMode: !!display }); } catch (e) { return src; }
  }
  window.KIA_MATH = { render: render, tex: tex, opts: OPTS };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { render(document.body); });
  else render(document.body);
})();
