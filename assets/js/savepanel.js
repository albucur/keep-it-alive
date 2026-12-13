/* Keep It Alive · savepanel.js · SAVE / RESTORE dialog (COPY · RESTORE · UNDO · SHARE…) */
(function () {
  'use strict';
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function open() {
    var K = window.KIA, S = window.KIA_SAVE;
    var code = S.encode(K.state);
    var ov = el('div', 'kia-modal'); ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', 'Save or restore');
    var box = el('div', 'kia-modal-box save-box');
    box.innerHTML = '<button class="btn-x" aria-label="Close" data-x>✕</button>' +
      '<h2>SAVE / RESTORE</h2><p class="muted">Your progress lives on this device. Copy the code to move it to another device or keep a backup. Restoring merges the best of both saves.</p>' +
      '<label class="lbl" for="kia-save-code">YOUR SAVE CODE</label><textarea id="kia-save-code" class="code-area" readonly rows="3"></textarea>' +
      '<div class="row gap"><button class="btn" data-copy>COPY</button><button class="btn ghost" data-share>SHARE…</button></div>' +
      '<label class="lbl" for="kia-restore-code">PASTE A CODE TO RESTORE</label><textarea id="kia-restore-code" class="code-area" rows="3" placeholder="KIA1.…"></textarea>' +
      '<div class="row gap"><button class="btn" data-restore>RESTORE</button><button class="btn ghost" data-undo hidden>UNDO RESTORE</button></div>' +
      '<p class="save-msg" aria-live="polite"></p>';
    ov.appendChild(box); document.body.appendChild(ov);
    var ta = box.querySelector('#kia-save-code'), msg = box.querySelector('.save-msg'), undo = box.querySelector('[data-undo]');
    ta.value = code;
    if (K.ui('undo')) undo.hidden = false;
    function say(t, bad) { msg.textContent = t; msg.className = 'save-msg' + (bad ? ' bad' : ' good'); }
    function close() { ov.remove(); document.removeEventListener('keydown', onKey); }
    function onKey(e) { if (e.key === 'Escape') close(); }
    document.addEventListener('keydown', onKey);
    ov.addEventListener('click', function (e) { if (e.target === ov || e.target.hasAttribute('data-x')) close(); });
    function copy(text) {
      if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return fallback(); });
      return Promise.resolve(fallback());
      function fallback() { ta.removeAttribute('readonly'); ta.select(); var ok = false; try { ok = document.execCommand('copy'); } catch (e) { } ta.setAttribute('readonly', ''); return ok; }
    }
    box.querySelector('[data-copy]').onclick = function () { copy(code).then(function (ok) { say(ok ? 'Copied. Paste it somewhere safe.' : 'Select the code and copy it by hand.', !ok); }); };
    box.querySelector('[data-share]').onclick = function () {
      if (navigator.share) { navigator.share({ title: 'Keep It Alive save code', text: code }).then(function () { say('Shared.'); }, function () { say('Share cancelled.'); }); }
      else copy(code).then(function (ok) { say(ok ? 'No share sheet here, so the code was copied instead.' : 'No share sheet here: select the code and copy it.', !ok); });
    };
    box.querySelector('[data-restore]').onclick = function () {
      if (K.readOnly) { say('Preview mode is read-only. Exit Professor/Demo Mode to restore a save.', true); return; }
      var r = S.decode(box.querySelector('#kia-restore-code').value);
      if (!r.ok) { say(r.err, true); return; }
      K.ui('undo', JSON.stringify(K.state));
      K.replace(S.merge(K.state, r.state));
      ta.value = code = S.encode(K.state); undo.hidden = false;
      say('Restored: the best of both saves is now on this device.');
    };
    undo.onclick = function () {
      var prev = K.ui('undo'); if (!prev) return;
      try { K.replace(JSON.parse(prev)); K.ui('undo', ''); undo.hidden = true; ta.value = code = S.encode(K.state); say('Restore undone.'); } catch (e) { say('Nothing to undo.', true); }
    };
    box.querySelector('[data-copy]').focus();
  }
  window.KIA_SAVEPANEL = { open: open };
})();
