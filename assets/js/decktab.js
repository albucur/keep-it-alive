/* Keep It Alive · decktab.js · the lesson LIFE CODE tab: encrypted until the lesson completes, then decrypts with a Mira hologram + FILE IT */
(function () {
  'use strict';
  var LINES = ['Decoded. File these before Pip sticks a note on them.', 'Decoded. These are the rules your Wet Lab was obeying the whole time.', 'Decoded. Read them. MIRA ASKS will.'];
  function mount(lessonId, root, ids, opts) {
    opts = opts || {};
    var K = window.KIA, DK = window.KIA_DECK, R = K.root();
    var cards = ids.map(function (id) { return DK.byId[id]; }).filter(Boolean);
    function render(anim) {
      var open = K.unlockedCards(lessonId), l = K.les(lessonId);
      root.innerHTML = '';
      var head = document.createElement('div'); head.className = 'lc-head';
      head.innerHTML = '<h2>LIFE CODE · ' + cards[0].code + '</h2>';
      head.appendChild(DK.modeToggle(function () { render(false); }));
      var a = document.createElement('a'); a.className = 'btn ghost small'; a.href = R + 'deck/index.html?from=' + (/^s/.test(lessonId) ? 'fin' : /^r/.test(lessonId) ? 'ch13' : /^q/.test(lessonId) ? 'ch12' : /^p/.test(lessonId) ? 'ch11' : /^o/.test(lessonId) ? 'ch10' : /^n/.test(lessonId) ? 'ch9' : /^m/.test(lessonId) ? 'ch8' : /^l/.test(lessonId) ? 'ch7' : /^k/.test(lessonId) ? 'ch6' : /^j/.test(lessonId) ? 'ch5' : /^i/.test(lessonId) ? 'ch4' : /^h/.test(lessonId) ? 'ch3' : /^g/.test(lessonId) ? 'ch2' : 'ch1') + lessonId; a.textContent = 'OPEN VAULT'; a.onclick = function () { window.KIA_ADMIN && KIA_ADMIN.remember((/^s/.test(lessonId) ? 'fin' : /^r/.test(lessonId) ? 'ch13' : /^q/.test(lessonId) ? 'ch12' : /^p/.test(lessonId) ? 'ch11' : /^o/.test(lessonId) ? 'ch10' : /^n/.test(lessonId) ? 'ch9' : /^m/.test(lessonId) ? 'ch8' : /^l/.test(lessonId) ? 'ch7' : /^k/.test(lessonId) ? 'ch6' : /^j/.test(lessonId) ? 'ch5' : /^i/.test(lessonId) ? 'ch4' : /^h/.test(lessonId) ? 'ch3' : /^g/.test(lessonId) ? 'ch2' : 'ch1') + lessonId); };
      head.appendChild(a); root.appendChild(head);
      if (open && anim) {
        var holo = document.createElement('div'); holo.className = 'mira-holo';
        holo.innerHTML = '<img src="' + R + 'assets/art/cast/mira.jpg" alt="Mira, as a hologram"><p>MIRA: ' + LINES[(cards.length + lessonId.charCodeAt(1)) % LINES.length] + '</p>';
        root.appendChild(holo);
      } else if (!open) {
        var p = document.createElement('p'); p.className = 'muted'; p.textContent = 'Sealed. Pass the Wet Lab (★) to decode this Shift\u2019s ' + cards.length + ' cards.'; root.appendChild(p);
      }
      var list = document.createElement('div'); list.className = 'lc-list'; root.appendChild(list);
      cards.forEach(function (c, i) {
        var el = DK.renderCard(c, { locked: !open });
        list.appendChild(el);
        if (!open) return;
        var foot = el.querySelector('.lc-foot');
        var link = document.createElement('a'); link.className = 'btn ghost small'; link.href = R + 'deck/index.html?from=' + (/^s/.test(lessonId) ? 'fin' : /^r/.test(lessonId) ? 'ch13' : /^q/.test(lessonId) ? 'ch12' : /^p/.test(lessonId) ? 'ch11' : /^o/.test(lessonId) ? 'ch10' : /^n/.test(lessonId) ? 'ch9' : /^m/.test(lessonId) ? 'ch8' : /^l/.test(lessonId) ? 'ch7' : /^k/.test(lessonId) ? 'ch6' : /^j/.test(lessonId) ? 'ch5' : /^i/.test(lessonId) ? 'ch4' : /^h/.test(lessonId) ? 'ch3' : /^g/.test(lessonId) ? 'ch2' : 'ch1') + lessonId + '#' + c.id; link.textContent = 'IN VAULT ↗';
        link.onclick = function () { window.KIA_ADMIN && KIA_ADMIN.remember((/^s/.test(lessonId) ? 'fin' : /^r/.test(lessonId) ? 'ch13' : /^q/.test(lessonId) ? 'ch12' : /^p/.test(lessonId) ? 'ch11' : /^o/.test(lessonId) ? 'ch10' : /^n/.test(lessonId) ? 'ch9' : /^m/.test(lessonId) ? 'ch8' : /^l/.test(lessonId) ? 'ch7' : /^k/.test(lessonId) ? 'ch6' : /^j/.test(lessonId) ? 'ch5' : /^i/.test(lessonId) ? 'ch4' : /^h/.test(lessonId) ? 'ch3' : /^g/.test(lessonId) ? 'ch2' : 'ch1') + lessonId); };
        if (l.filed[c.id]) { var t = document.createElement('span'); t.className = 'filed-tag'; t.textContent = 'FILED ✓'; foot.appendChild(t); }
        else {
          var b = document.createElement('button'); b.type = 'button'; b.className = 'btn teal small'; b.textContent = 'FILE IT';
          b.onclick = function () { el.classList.add('filing'); setTimeout(function () { K.file(lessonId, c.id); el.classList.remove('filing'); b.replaceWith(Object.assign(document.createElement('span'), { className: 'filed-tag', textContent: 'FILED ✓' })); }, 650); };
          foot.appendChild(b);
        }
        foot.appendChild(link);
        if (anim) decrypt(el, i);
      });
      if (window.KIA_MATH) KIA_MATH.render(root);
    }
    function decrypt(el, i) {
      var targets = el.querySelectorAll('.lc-title, .lc-plain');
      el.classList.add('decrypting');
      targets.forEach(function (t) {
        var final = t.innerHTML, txt = t.textContent, n = 0, steps = 14;
        var tm = setInterval(function () {
          n++; var keep = Math.floor(txt.length * n / steps);
          t.textContent = txt.slice(0, keep) + DK.scramble(Math.max(0, Math.min(40, txt.length - keep)), n * 13 + i);
          if (n >= steps) { clearInterval(tm); t.innerHTML = final; el.classList.remove('decrypting'); if (window.KIA_MATH) KIA_MATH.render(el); }
        }, 45 + i * 6);
      });
    }
    render(false);
    window.addEventListener('kia:lessondone', function (e) { if (e.detail === lessonId) render(true); });
    return { render: render };
  }
  window.KIA_DECKTAB = { mount: mount };
})();
