/* Keep It Alive · save.js · save codes KIA1.<base64url JSON>.<6-hex CRC-32> */
(function () {
  'use strict';
  var T = null;
  function table() { if (T) return T; T = []; for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; T[n] = c >>> 0; } return T; }
  function crc32(str) { var t = table(), c = 0xFFFFFFFF; for (var i = 0; i < str.length; i++) c = t[(c ^ str.charCodeAt(i)) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
  function crc6(str) { var h = crc32(str).toString(16); while (h.length < 8) h = '0' + h; return h.slice(0, 6); }
  function b64u(s) { return btoa(unescape(encodeURIComponent(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function unb64u(s) { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; return decodeURIComponent(escape(atob(s))); }
  function encode(state) { var p = b64u(JSON.stringify(state)); return 'KIA1.' + p + '.' + crc6(p); }
  function decode(code) {
    code = String(code || '').replace(/\s+/g, '');
    var m = /^KIA1\.([A-Za-z0-9_-]+)\.([0-9a-f]{6})$/.exec(code);
    if (!m) return { ok: false, err: 'That does not look like a KIA1 save code.' };
    if (crc6(m[1]) !== m[2]) return { ok: false, err: 'Checksum mismatch: a character got lost in the copy.' };
    try { var s = JSON.parse(unb64u(m[1])); if (!s || s.v !== 1) throw 0; return { ok: true, state: s }; }
    catch (e) { return { ok: false, err: 'The code decoded, but the save inside is not readable.' }; }
  }
  function merge(a, b) {
    if (typeof a === 'number' || typeof b === 'number') return Math.max(+a || 0, +b || 0);
    if (typeof a === 'boolean' || typeof b === 'boolean') return !!(a || b);
    if (a && b && typeof a === 'object' && typeof b === 'object') {
      var out = {}, k;
      for (k in a) if (Object.prototype.hasOwnProperty.call(a, k)) out[k] = (k in b) ? merge(a[k], b[k]) : a[k];
      for (k in b) if (Object.prototype.hasOwnProperty.call(b, k) && !(k in a)) out[k] = b[k];
      return out;
    }
    return b != null ? b : a;
  }
  window.KIA_SAVE = { encode: encode, decode: decode, merge: merge, crc32: crc32, crc6: crc6 };
})();
