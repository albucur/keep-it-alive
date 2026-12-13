// Lists class names used in JS/HTML that no stylesheet defines (informational).
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
function walk(d, out) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (f === 'vendor' || f === 'node_modules' || f === 'tests' || f === 'tools') continue; const s = fs.statSync(p); if (s.isDirectory()) walk(p, out); else out.push(p); } return out; }
const files = walk(root, []);
let css = ''; files.filter(f => f.endsWith('.css')).forEach(f => css += fs.readFileSync(f, 'utf8'));
const defined = new Set((css.match(/\.[a-zA-Z][\w-]*/g) || []).map(s => s.slice(1)));
const used = {};
files.filter(f => /\.(js|html)$/.test(f)).forEach(f => { const t = fs.readFileSync(f, 'utf8'); const re = /class(?:Name)?\s*=\s*\\?["']([^"'\\]+)|el\(\s*'[a-z0-9]+'\s*,\s*'([^']+)'|classList\.(?:add|toggle|remove)\('([^']+)'/g; let m; while ((m = re.exec(t))) (m[1] || m[2] || m[3]).split(/\s+/).forEach(c => { if (c && /^[a-z][\w-]*$/.test(c)) (used[c] = used[c] || new Set()).add(path.relative(root, f)); }); });
const missing = Object.keys(used).filter(c => !defined.has(c)).sort();
console.log(missing.map(c => c + ' [' + [...used[c]].join(',') + ']').join('\n'));
