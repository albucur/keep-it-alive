// tests/katex_check.js - strict-compiles every LIFE CODE equation (stdin: JSON cards) with the vendored KaTeX + mhchem.
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..'); const ctx = { console }; ctx.window = ctx; ctx.self = ctx; vm.createContext(ctx);
['assets/vendor/katex/katex.min.js', 'assets/vendor/katex/contrib/mhchem.min.js'].forEach(f => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f }));
const cards = JSON.parse(fs.readFileSync(0, 'utf8')), bad = [];
for (const c of cards) { if (!c.eq) continue; try { ctx.katex.renderToString(c.eq, { throwOnError: true, displayMode: true }); } catch (e) { bad.push(c.id + ': ' + String(e.message).slice(0, 90)); } }
console.log(JSON.stringify({ version: ctx.katex.version, checked: cards.filter(c => c.eq).length, bad }));
