// tests/dump_ride.js - loads the shipped checkride files in a stub window and dumps params/answers for N seeds as JSON.
const path = require('path'), fs = require('fs'), vm = require('vm');
const root = path.join(__dirname, '..'), N = +(process.argv[2] || 200), CH = ['ch1', 'ch2', 'ch3'].includes(process.argv[3]) ? process.argv[3] : 'ch1';
const ctx = { window: {}, document: { getElementById: () => null }, console, Math, JSON, Date, performance: { now: () => 0 } };
ctx.window = ctx; vm.createContext(ctx);
['assets/js/ride-config.js', 'chapters/' + CH + '/ride-data.js', 'assets/js/ride.js'].forEach(f => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f }));
const D = ctx.KIA_RIDE_DATA, E = ctx.KIA_RIDE_ENGINE, CFG = ctx.KIA_RIDE_CFG;
const out = { cfg: { tiers: CFG.tiers.map(t => ({ key: t.key, draw: t.draw, pass: t.pass })), fuelStart: CFG.fuelStart, hintCost: CFG.hintCost, hintCredit: CFG.hintCredit, tolDefault: CFG.tolDefault, stem: CFG.stem }, items: [] };
for (const it of D.items) {
  const o = { id: it.id, tier: it.tier, fmt: it.fmt, cards: it.cards, stages: E.stagesFor(it), title: it.title, mira: it.mira, hint: it.hint, wrongLine: it.wrong, insight: it.insight, seeds: [] };
  if (it.ask) o.ask = { q: it.ask.q, units: it.ask.units.map(u => ({ u: u.u, k: u.k == null ? null : u.k })), tol: it.ask.tol || null, int: !!it.ask.int };
  if (it.opts) o.opts = it.opts.map(x => ({ t: x.t, ok: !!x.ok, trap: x.trap || null, push: x.push || null }));
  if (it.follow) o.follow = { q: it.follow.q, opts: it.follow.opts.map(x => ({ t: x.t, ok: !!x.ok })) };
  if (it.predict) o.predict = { q: it.predict.q, opts: it.predict.opts.map(x => ({ t: x.t, ok: !!x.ok })), reveal: it.predict.reveal, sim: it.sim || null };
  if (it.why) o.why = it.why.map(x => ({ t: x.t, ok: !!x.ok }));
  if (it.hold) o.hold = { q: it.hold.q, opts: it.hold.opts.map(x => ({ t: x.t, ok: !!x.ok })) };
  for (let s = 1; s <= N; s++) {
    const p = E.params(it, s), rec = { seed: s, p: p, text: it.text(p), sol: it.sol(p) };
    if (it.ask) { rec.val = it.ask.val(p); rec.wrong = it.ask.wrong ? it.ask.wrong(p).map(w => ({ v: w.v, why: w.why })) : []; const c = E.correctFor(it, p, 'num'); rec.plug = c; rec.plugOk = E.checkNum(it, p, c.v, c.u).ok; rec.noUnit = !!E.checkNum(it, p, c.v, '').refuse; }
    if (it.fmt === 'bug') { rec.lines = it.lines(p); rec.bad = it.bad; }
    if (it.fmt === 'plan') { rec.steps = it.steps(p); rec.decoys = it.decoys(p); }
    if (s === 1) rec.key = E.keyFor(it, 1).html;
    o.seeds.push(rec);
  }
  out.items.push(o);
}
const deck = {}; vm.runInContext(fs.readFileSync(path.join(root, 'assets/js/deck-data.js'), 'utf8'), ctx);
out.cards = ctx.KIA_DECK_DATA.cards.map(c => ({ id: c.id, lesson: c.lesson, eq: c.eq, title: c.title }));
process.stdout.write(JSON.stringify(out));
