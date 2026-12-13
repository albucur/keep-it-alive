/* Keep It Alive · deckpage.js · the LIFE CODE vault page (deck/index.html) */
(function () {
  'use strict';
  var K = window.KIA, DK = window.KIA_DECK, A = window.KIA_ADMIN;
  var host = document.getElementById('vault'), filter = 'ALL';
  var KINDS = ['ALL', 'LAW', 'MECHANISM', 'STRUCTURE', 'NUMBER', 'HISTORY', 'DEPRECATED'];
  function render() {
    host.innerHTML = '';
    var head = document.createElement('div'); head.className = 'lc-head'; head.innerHTML = '<h2>CHAPTER I · THE LEAKY BUBBLE</h2>';
    head.appendChild(DK.modeToggle(render));
    var fx = document.createElement('button'); fx.type = 'button'; fx.className = 'btn ghost small'; fx.textContent = 'ƒ MATH TOOLS'; fx.onclick = function () { DK.tools.toggle(); }; head.appendChild(fx);
    host.appendChild(head);
    var fl = document.createElement('div'); fl.className = 'vault-filters'; fl.setAttribute('role', 'group'); fl.setAttribute('aria-label', 'Filter by kind');
    KINDS.forEach(function (k) { var b = document.createElement('button'); b.type = 'button'; b.className = 'btn small ' + (filter === k ? '' : 'ghost'); b.textContent = k; b.setAttribute('aria-pressed', filter === k ? 'true' : 'false'); b.onclick = function () { filter = k; render(); }; fl.appendChild(b); });
    host.appendChild(fl);
    var unlocked = 0;
    ['f1', 'f2', 'f3'].forEach(function (lid) {
      var cards = DK.cards.filter(function (c) { return c.lesson === lid && (filter === 'ALL' || c.kind === filter); });
      if (!cards.length) return;
      var sec = document.createElement('section'); sec.className = 'vault-sec';
      sec.innerHTML = '<h2>' + cards[0].code + ' · ' + K.LESSONS[lid].title + '</h2>';
      var list = document.createElement('div'); list.className = 'lc-list'; sec.appendChild(list);
      var open = K.unlockedCards(lid);
      cards.forEach(function (c) { if (open) unlocked++; list.appendChild(DK.renderCard(c, { locked: !open })); });
      host.appendChild(sec);
    });
    document.getElementById('count').textContent = DK.cards.filter(function (c) { return K.unlockedCards(c.lesson); }).length + ' / ' + DK.cards.length + ' decrypted';
    if (window.KIA_MATH) KIA_MATH.render(host);
    focusHash();
  }
  function focusHash() {
    var id = (location.hash || '').slice(1); if (!id) return;
    var c = document.getElementById('card-' + id); if (!c) return;
    setTimeout(function () { c.scrollIntoView({ block: 'start' }); c.classList.add('flash'); }, 80);
  }
  var rl = A.returnLink(); if (rl) { var a = document.createElement('a'); a.className = 'ret-link'; a.href = rl.href; a.textContent = rl.label; document.getElementById('ret-slot').appendChild(a); }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && rl && !document.querySelector('.fx-drawer:not([hidden])')) location.href = rl.href; });
  window.addEventListener('hashchange', focusHash);
  render();
})();
