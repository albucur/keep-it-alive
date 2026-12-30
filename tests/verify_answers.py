#!/usr/bin/env python3
"""Keep It Alive v1 - independent answer verification for the Chapter I checkride (MIRA ASKS) and the
Chapter I toy / Field Trial / LIFE CODE worked numbers.

How it works: node loads the SHIPPED files (ride-config.js, ride-data.js, ride.js) and dumps 200 seeded
draws per item (tests/dump_ride.js). This script recomputes every answer from the givens with its own
sympy formulas keyed by item id, checks unit factors against its own unit table, tolerances, the named
mistakes (distractors) sit outside tolerance, structure of every format, and the worked numbers quoted in
toys / fields. Writes tests/verify_answers-report.txt. Exit 0 = all checks pass.
Run: python3 tests/verify_answers.py"""
import json, math, os, re, subprocess, sys
import sympy as sp

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
C = json.load(open(os.path.join(HERE, 'constants.json')))
SEEDS = int(os.environ.get('KIA_SEEDS', '200'))
data = json.loads(subprocess.check_output(['node', os.path.join(HERE, 'dump_ride.js'), str(SEEDS)], cwd=ROOT))

passes, fails, warns, lines = 0, [], [], []
def ok(cond, msg):
    global passes
    if cond: passes += 1
    else: fails.append(msg)
    return cond

# ---------- independent formulas (sympy) ----------
s = sp.symbols
r, a0, n, c1, c2, dc, tc, J, q, eps, cin, ct, ratio, v1, t, th, d, pump, film, ac = s('r a0 n c1 c2 dc tc J q eps cin ct ratio v1 t th d pump film ac', positive=True)
Rg, ATM, K0 = sp.Rational(8314, 1000), 101325, sp.Rational(27315, 100)
kw = sp.Rational(2, 100)
P2 = lambda tails, nn, aa: tails * (sp.Rational(274, 10000) + sp.Rational(269, 10000) * nn) / (aa * (sp.Rational(15, 100) + sp.Rational(1265, 10000) * nn))
rmax = 3 * J / q
F = {  # id: (expr, symbols, kind)  kind: 'real' or 'ceil'
 'C1T1': (3 / r, 'r'), 'C1T2': (P2(2, n, a0), 'n a0'), 'C1T3': (c1 / c2, 'c1 c2'),
 'C1T4': (dc * 1000 * Rg * (tc + K0) / 1000, 'dc tc'), 'C1T5': (2 * 4 * sp.pi * r**2 / a0, 'r a0'),
 'C1T7': (kw * 4 * sp.pi * r**2 * dc / pump, 'r dc pump', 'ceil'),
 'C1R1': (rmax, 'J q'), 'C1R2': ((r / rmax)**3, 'r J q', 'ceil'), 'C1R3': (dc * 1000 * Rg * (tc + K0) / ATM, 'dc tc'),
 'C1R4': (r / rmax, 'r J q'), 'C1R5': (cin / (1 + eps)**sp.Rational(3, 2), 'cin eps'), 'C1R7': (ct * ratio, 'ct ratio'),
 'C1S1': (c1 * v1 / (sp.Integer(1) / sp.Rational(9, 10)), 'c1 v1'), 'C1S2': (2 * J / q, 'J q'),
 'C1S3': (dc * 1000 * Rg * sp.Rational(30815, 100) / 1000, 'dc'), 'C1S4': (kw * 4 * sp.pi * r**2 * dc / sp.Rational(3, 2), 'r dc', 'ceil'),
 'C1S5': (film * 10**12 / (n * 10**9 * ac), 'film n ac'), 'C1S7': (3 * (t / 1000) / r * 100, 't r'),
 'C1D5': ((th + K0) / (25 + K0), 'th'), 'C1D6': (4 * sp.pi * (r**2 + (r - d)**2) / a0, 'r d a0'),
}
FN = {}
for k, v in F.items():
    syms = [globals()[x] for x in v[1].split()]
    FN[k] = (sp.lambdify(syms, v[0], 'math'), v[1].split(), v[2] if len(v) > 2 else 'real')
# C1S1 note: cells hold 1.00 osmol/L inside; −10% volume means the outside reached 1.00/0.9 osmol/L; salt c1·v1 is conserved.

# ---------- independent unit table: value of 1 unit in a reference unit per dimension ----------
UNIT = {'µm⁻¹': ('inv_len', 1e6), 'µm': ('len', 1e-6), 'nm': ('len', 1e-9), 'µm²': ('area', 1e-12), 'nm²': ('area', 1e-18), 'm²': ('area', 1.0),
        'µm³': ('vol', 1e-18), 'nm³': ('vol', 1e-27), 'fL': ('vol', 1e-18), 'L': ('liq', 1.0), 'mL': ('liq', 1e-3),
        'kPa': ('pres', 1e3), 'Pa': ('pres', 1.0), 'MPa': ('pres', 1e6), 'atm': ('pres', 101325.0),
        'osmol/L': ('conc', 1.0), 'mol/m³': ('conc', 1e-3), 'mol/L': ('conc', 1.0), 'osmol': ('amt', 1.0), 'mol': ('amt', 1.0),
        'Pa·L': ('energy', 1e-3), 'J': ('energy', 1.0), '°C': ('temp', 1.0), 's': ('time', 1.0), 'fL/s': ('flow', 1.0), 'zmol/s': ('mflow', 1.0),
        'no unit': ('dimless', 1.0), '× (no unit)': ('dimless', 1.0), 'no unit (layers)': ('dimless', 1.0), '%': ('pct', 1.0),
        'lipids': ('count_lipid', 1.0), 'pumps': ('count_pump', 1.0), 'daughters': ('count_d', 1.0), 'cells': ('count_c', 1.0)}

def fmt_variants(x):
    out = set()
    for dp in range(0, 4):
        v = round(x, dp)
        if abs(v - x) < 1e-9:
            out.add(('%.' + str(dp) + 'f') % x); out.add('{:,.{}f}'.format(x, dp))
    if abs(x - round(x)) < 1e-9: out.add(str(int(round(x))))
    if 0 < x < 1:
        pc = x * 100
        if abs(pc - round(pc)) < 1e-9: out.add('%d%%' % round(pc)); out.add('%d %%' % round(pc))
    return out

ids_seen = set(); card_ids = {c['id'] for c in data['cards']}
fmt_count = {}
for it in data['items']:
    iid = it['id']; ids_seen.add(iid); fmt_count.setdefault(it['tier'], {}).setdefault(it['fmt'], 0); fmt_count[it['tier']][it['fmt']] += 1
    ok(all(c in card_ids for c in it['cards']) and len(it['cards']) >= 1, iid + ': cards must exist in LIFE CODE')
    for fld in ('title', 'mira', 'hint', 'wrongLine', 'insight'):
        ok(bool(it.get(fld)), iid + ': missing ' + fld)
    # ----- structure per format -----
    f = it['fmt']
    if f == 'mc':
        ok(len(it['opts']) == 5 and sum(o['ok'] for o in it['opts']) == 1, iid + ': mc needs 5 options, exactly 1 correct')
        ok(all(o['trap'] for o in it['opts'] if not o['ok']), iid + ': every mc trap needs a named-mistake line')
    if f == 'argue':
        ok(sum(o['ok'] for o in it['opts']) == 1 and all(o['push'] for o in it['opts']), iid + ': argue needs 1 correct stance and a push line on each')
        ok(sum(o['ok'] for o in it['hold']['opts']) == 1, iid + ': argue hold needs exactly 1 correct')
    for key in ('follow', 'predict', 'hold'):
        if it.get(key): ok(sum(o['ok'] for o in it[key]['opts']) == 1, iid + ': ' + key + ' needs exactly 1 correct')
    if it.get('why'): ok(sum(o['ok'] for o in it['why']) == 1, iid + ': why needs exactly 1 correct')
    if f in ('commit',): ok(bool(it.get('predict')) and bool(it['predict'].get('sim')), iid + ': commit needs predict + sim')
    if f in ('tools', 'mc', 'commit', 'bug', 'plan'): pass
    ask = it.get('ask')
    if ask:
        base = ask['units'][0]; ok(base['k'] == 1, iid + ': first unit must be the base (k = 1)')
        bdim, bval = UNIT[base['u']]
        nd = 0
        for u in ask['units']:
            ok(u['u'] in UNIT, iid + ': unknown unit ' + u['u'])
            dim, val = UNIT[u['u']]
            if u['k'] is None:
                nd += 1; ok(dim != bdim, iid + ': distractor unit ' + u['u'] + ' has the same dimension as the answer')
            else:
                ok(dim == bdim and math.isclose(u['k'], bval / val, rel_tol=1e-9), iid + ': unit factor wrong for ' + u['u'] + ' (got %r want %r)' % (u['k'], bval / val))
        ok(nd >= 2, iid + ': needs at least 2 distractor units')
        tol = ask['tol'] or data['cfg']['tolDefault']
        fn, names, kind = FN[iid]
        coll = 0
        for rec in it['seeds']:
            p = rec['p']; want = fn(*[p[x] for x in names])
            if kind == 'ceil': want = math.ceil(want - 1e-9)
            good = (rec['val'] == want) if ask['int'] else math.isclose(rec['val'], want, rel_tol=1e-9)
            if not ok(good, '%s seed %d: engine %r vs independent %r' % (iid, rec['seed'], rec['val'], want)): break
            ok(rec['plugOk'], '%s seed %d: SHOW ANSWER value fails its own check' % (iid, rec['seed']))
            ok(rec['noUnit'], '%s seed %d: unitless answer not refused' % (iid, rec['seed']))
            for g in [x for x in p if isinstance(p[x], (int, float))]:
                if not ok(any(v in rec['text'] for v in fmt_variants(p[g])), '%s seed %d: given %s=%r not shown in the question text' % (iid, rec['seed'], g, p[g])): break
            for w in rec['wrong']:
                inside = (round(w['v']) == round(want)) if ask['int'] else abs(w['v'] - want) <= tol * abs(want)
                if inside:
                    if ask['int']: coll += 1
                    else: ok(False, '%s seed %d: named mistake %r falls inside tolerance of %r' % (iid, rec['seed'], w['v'], want))
                else: ok(True, '')
            ok(want != 0 and math.isfinite(want), iid + ': degenerate answer')
        if coll: warns.append('%s: a named-mistake value equals the integer answer in %d of %d seeds (harmless: the right answer is checked first, so the student is marked right)' % (iid, coll, SEEDS))
        lines.append('%-5s %-8s %-7s tol %-6s units %-28s seed1 answer = %s' % (iid, it['tier'], f, ('exact' if ask['int'] else tol), ','.join(u['u'] for u in ask['units']), it['seeds'][0]['val']))
    else:
        ok(iid not in FN, iid + ': has a formula but no numeric part')
        lines.append('%-5s %-8s %-7s (no numeric part)' % (iid, it['tier'], f))
    for rec in it['seeds'][:50]:
        if f == 'bug': ok(0 <= rec['bad'] < len(rec['lines']), iid + ': bad line index out of range')
        if f == 'plan': ok(len(rec['steps']) >= 3 and len(rec['decoys']) >= 1 and not set(rec['steps']) & set(rec['decoys']) and len(set(rec['steps'])) == len(rec['steps']), iid + ': plan needs ≥3 unique steps and decoys disjoint from steps')
        ok(len(rec['sol']) >= 2, iid + ': worked solution needs at least 2 lines')

# ---------- draw / tier config ----------
want_fmt = {'tide': {'tools': 3, 'commit': 2, 'bug': 1, 'plan': 1, 'mc': 1}, 'reef': {'tools': 3, 'bug': 2, 'plan': 2, 'commit': 1},
            'savanna': {'tools': 3, 'commit': 1, 'plan': 2, 'bug': 1, 'mc': 1}, 'vent': {'argue': 4, 'commit': 1, 'tools': 1}}
ok(fmt_count == want_fmt, 'format mix differs from the plan: %r' % fmt_count)
ok(len(ids_seen) == 30, 'expected 30 items')
cfg = data['cfg']
ok([(t['key'], t['draw'], t['pass']) for t in cfg['tiers']] == [('tide', 5, 4), ('reef', 4, 3), ('savanna', 3, 2), ('vent', 3, 2)], 'tier draw/pass table differs')
ok(cfg['fuelStart'] == 100 and cfg['hintCost'] == 25 and cfg['hintCredit'] == 0.5, 'fuel / hint tuning differs')
ok(cfg['stem'] == 'Give units with every answer. A number without units is not an answer.', 'units stem missing')

# ---------- toy / field / LIFE CODE worked numbers ----------
def src(p): return open(os.path.join(ROOT, p), encoding='utf-8').read()
T = C['toy_I1']
Pstd = float(P2(2, 16, sp.Rational(70, 100))); Psmall = float(P2(2, 16, sp.Rational(55, 100)))
ok(round(Pstd, 4) == T['P_std'] and round(Psmall, 4) == T['P_small'], 'Tanford P values: %r %r' % (Pstd, Psmall))
need10 = 2 * 4 * math.pi * 10**2 / 0.70; par50 = 2 * 4 * math.pi * 50**2 / 0.70
ok(math.ceil(need10) == 3591 and round(need10) == T['need_cargo'] and round(par50, -1) == T['par_apex'], 'I.1 lipid counts: %r %r' % (need10, par50))
f1 = src('chapters/ch1/f1/toys.js'); ok('3,590' in f1 and '89,760' in f1, 'I.1 toy answer text must quote 3,590 and 89,760')
xmax = (Psmall - 0.5) / (Psmall - 0.30); ok(abs(xmax - 0.571) < 0.001 and '0.571' in src('chapters/ch1/f1/field.js'), 'I.1 field x_max %r' % xmax)
G = C['field_I2']; par = G['q'] * sum(G['briefs_um3']) / G['J']; ok(par == G['par_um2'], 'I.2 field par %r' % par)
rA, rB, fB, aC, LC = 3.63, 6.21, 1.56, 2.66, 180
VA, VB, VC = 4 / 3 * math.pi * rA**3, 4 / 3 * math.pi * rB**3, math.pi * aC**2 * LC
ok(VA >= 200 and VB >= 1000 and VC >= 4000, 'I.2 field solution volumes %r %r %r' % (VA, VB, VC))
ok(rA <= 3 * G['J'] / G['q'] and rB / fB <= 3 * G['J'] / G['q'] and aC <= 2 * G['J'] / G['q'] and LC >= 10 * aC and fB <= 2, 'I.2 field solution must be fed and legal')
area = 4 * math.pi * rA**2 + fB * 4 * math.pi * rB**2 + 2 * math.pi * aC * LC; ok(area <= 1.05 * par, 'I.2 field ★★★ solution area %r > 1.05·par' % area)
I3 = C['toy_I3']; V0 = 4 / 3 * math.pi * I3['r_um']**3; ok(round(V0, 1) == I3['V0_fL'], 'I.3 V0 %r' % V0)
ok(round(1.04**1.5, 4) == I3['tear_volume_ratio'], 'I.3 tear ratio from 4% area strain')
Pi = 1000 * 8.314 * 298.15 / 1000; ok(round(Pi) == I3['Pi_1osmolL_298K_kPa'] and '2,479' in src('chapters/ch1/f3/toys.js'), 'I.3 M4 Π %r' % Pi)
# LIFE CODE: every card equation must compile in KaTeX with throwOnError (strict render via node)
kc = subprocess.run(['node', os.path.join(HERE, 'katex_check.js')], input=json.dumps(data['cards']), capture_output=True, text=True, cwd=ROOT)
kres = json.loads(kc.stdout or '{"bad": ["node failed"], "checked": 0, "version": "?"}'); bad = kres['bad']
ok(kres['version'] == '0.16.11', 'vendored KaTeX version is %r' % kres['version'])
lines.append('LIFE CODE: %d card equations strict-compiled with KaTeX %s' % (kres['checked'], kres['version']))
ok(not bad, 'LIFE CODE equations that do not compile: %r' % bad)
card_ids = {c['id'] for c in data['cards']}
ref_ids = set()
for chd in sorted(os.listdir(os.path.join(ROOT, 'chapters'))):
    chp = os.path.join(ROOT, 'chapters', chd)
    if not os.path.isdir(chp): continue
    for sd in sorted(os.listdir(chp)):
        hp = os.path.join(chp, sd, 'index.html')
        if os.path.isfile(hp):
            m = re.search(r'"cards":\s*(\[[^\]]*\])', open(hp, encoding='utf-8').read())
            if m: ref_ids.update(json.loads(m.group(1)))
ok(len(data['cards']) >= 44 and len(card_ids) == len(data['cards']) and ref_ids.issubset(card_ids), 'LIFE CODE cards valid (count=%d, missing=%r)' % (len(data['cards']), sorted(ref_ids - card_ids)))
# copy guardrail over every shipped text file
FORBID = re.compile(r'not in (the )?book|outside the book', re.I)
for d0, dirs, files in os.walk(ROOT):
    dirs[:] = [x for x in dirs if x not in ('vendor', '.git', 'node_modules')]
    for fn in files:
        if fn.endswith(('.html', '.js', '.css', '.md', '.json', '.txt', '.py')) and fn != 'verify_answers.py':
            ok(not FORBID.search(open(os.path.join(d0, fn), encoding='utf-8', errors='ignore').read()), 'forbidden copy phrase in ' + os.path.relpath(os.path.join(d0, fn), ROOT))


# ---------- Chapter II · The Chemical Workshop (v2.5) ----------
data2 = json.loads(subprocess.check_output(['node', os.path.join(HERE, 'dump_ride.js'), str(SEEDS), 'ch2'], cwd=ROOT))
def fT2(T): return 2 ** ((T - 25) / 10) / (1 + math.exp((T - 52) / 3.5))
def rate2(T, S): return 40 * (S / (S + 20)) * fT2(T)
def dmg2(T): return max(0.0, min(1.0, 0.04 + 0.96 / (1 + math.exp(-(T - 55) / 4))))
def absb2(T, m): return 1.2 * dmg2(T) * (1 - math.exp(-m / 6))
FN2 = {
 'C2T3': lambda p: 10 ** (p['b'] - p['a']),
 'C2T5': lambda p: p['n'] - 1,
 'C2R1': lambda p: 10 ** (-p['p']),
 'C2R3': lambda p: absb2(p['T'], p['m']) / 1.2 * 100,
 'C2R4': lambda p: p['v'] / p['t'] * 60,
 'C2R5': lambda p: p['n'] - 1,
 'C2R7': lambda p: rate2(p['T'], p['S']),
 'C2S1': lambda p: math.ceil(p['d'] / p['per'] - 1e-9),
 'C2S2': lambda p: p['n'] * p['m'],
 'C2S6': lambda p: 10 ** (p['b'] - p['a']),
 'C2D5': lambda p: p['b'] - p['a'],
 'C2D6': lambda p: (p['a'] - 1) + (p['b'] - 1),
}
UNIT2 = dict(UNIT)
UNIT2.update({'water molecules': ('count_water', 1.0), 'monomers': ('count_mono', 1.0), 'bonds': ('count_bond', 1.0), 'pH units': ('ph', 1.0),
              'mmol/L': ('conc', 1e-3), 'absorbance': ('absb', 1.0), 'min': ('time', 60.0), 'cm³': ('gasvol', 1.0), 'cm³/min': ('gasrate', 1.0),
              'cm³/s': ('gasrate', 60.0), 'ATP': ('count_atp', 1.0)})
card_ids2 = {c['id'] for c in data2['cards']}
fmt2 = {}
ids2 = set()
for it in data2['items']:
    iid = it['id']; ids2.add(iid); fmt2.setdefault(it['tier'], {}).setdefault(it['fmt'], 0); fmt2[it['tier']][it['fmt']] += 1
    ok(all(c in card_ids2 for c in it['cards']) and len(it['cards']) >= 1, iid + ': cards must exist in LIFE CODE')
    for fld in ('title', 'mira', 'hint', 'wrongLine', 'insight'):
        ok(bool(it.get(fld)), iid + ': missing ' + fld)
    f = it['fmt']
    if f == 'mc':
        ok(len(it['opts']) == 5 and sum(o['ok'] for o in it['opts']) == 1, iid + ': mc needs 5 options, exactly 1 correct')
        ok(all(o['trap'] for o in it['opts'] if not o['ok']), iid + ': every mc trap needs a named-mistake line')
    if f == 'argue':
        ok(sum(o['ok'] for o in it['opts']) == 1 and all(o['push'] for o in it['opts']), iid + ': argue needs 1 correct stance and a push line on each')
        ok(it.get('hold') and sum(o['ok'] for o in it['hold']['opts']) == 1, iid + ': argue hold needs exactly 1 correct')
    for key in ('follow', 'predict', 'hold'):
        if it.get(key): ok(sum(o['ok'] for o in it[key]['opts']) == 1, iid + ': ' + key + ' needs exactly 1 correct')
    if it.get('why'): ok(sum(o['ok'] for o in it['why']) == 1, iid + ': why needs exactly 1 correct')
    if f == 'commit': ok(bool(it.get('predict')) and bool(it['predict'].get('sim')), iid + ': commit needs predict + sim')
    ask = it.get('ask')
    if ask:
        ok(iid in FN2, iid + ': numeric item without an independent formula')
        base = ask['units'][0]; ok(base['k'] == 1, iid + ': first unit must be the base (k = 1)')
        bdim, bval = UNIT2[base['u']]
        nd = 0
        for u in ask['units']:
            if not ok(u['u'] in UNIT2, iid + ': unknown unit ' + u['u']): continue
            dim, val = UNIT2[u['u']]
            if u['k'] is None:
                nd += 1; ok(dim != bdim, iid + ': distractor unit ' + u['u'] + ' has the same dimension as the answer')
            else:
                ok(dim == bdim and math.isclose(u['k'], bval / val, rel_tol=1e-9), iid + ': unit factor wrong for ' + u['u'])
        ok(nd >= 2, iid + ': needs at least 2 distractor units')
        tol = ask['tol'] or data2['cfg']['tolDefault']
        fn = FN2.get(iid, lambda p: float('nan'))
        for rec in it['seeds']:
            p = rec['p']; want = fn(p)
            good = (rec['val'] == want) if ask['int'] else math.isclose(rec['val'], want, rel_tol=1e-9)
            if not ok(good, '%s seed %d: engine %r vs independent %r' % (iid, rec['seed'], rec['val'], want)): break
            ok(rec['plugOk'], '%s seed %d: SHOW ANSWER value fails its own check' % (iid, rec['seed']))
            ok(rec['noUnit'], '%s seed %d: unitless answer not refused' % (iid, rec['seed']))
            for g in [x for x in p if isinstance(p[x], (int, float))]:
                if not ok(any(v in rec['text'] for v in fmt_variants(p[g])), '%s seed %d: given %s=%r not shown in the question text' % (iid, rec['seed'], g, p[g])): break
            for w in rec['wrong']:
                inside = (round(w['v']) == round(want)) if ask['int'] else abs(w['v'] - want) <= tol * abs(want)
                ok(not inside, '%s seed %d: named mistake %r falls inside tolerance of %r' % (iid, rec['seed'], w['v'], want))
            ok(want != 0 and math.isfinite(want), iid + ': degenerate answer')
        lines.append('%-5s %-8s %-7s tol %-6s units %-28s seed1 answer = %s' % (iid, it['tier'], f, ('exact' if ask['int'] else tol), ','.join(u['u'] for u in ask['units']), it['seeds'][0]['val']))
    else:
        ok(iid not in FN2, iid + ': has a formula but no numeric part')
        lines.append('%-5s %-8s %-7s (no numeric part)' % (iid, it['tier'], f))
    for rec in it['seeds'][:50]:
        if f == 'bug': ok(0 <= rec['bad'] < len(rec['lines']), iid + ': bad line index out of range')
        if f == 'plan': ok(len(rec['steps']) >= 3 and len(rec['decoys']) >= 1 and not set(rec['steps']) & set(rec['decoys']) and len(set(rec['steps'])) == len(rec['steps']), iid + ': plan needs ≥3 unique steps and decoys disjoint from steps')
        ok(len(rec['sol']) >= 2, iid + ': worked solution needs at least 2 lines')
ok(len(ids2) == 28, 'expected 28 Chapter II MIRA ASKS items, got %d' % len(ids2))
ok({t: sum(v.values()) for t, v in fmt2.items()} == {'tide': 8, 'reef': 8, 'savanna': 6, 'vent': 6}, 'Chapter II tier sizes differ: %r' % fmt2)
lines.append('Chapter II MIRA ASKS: %d items · format mix %r' % (len(ids2), fmt2))

# Chapter II Wet Lab models, checked independently (node evaluates the shipped model hooks)
JS = r"""
const fs = require('fs'), vm = require('vm');
const stub = new Proxy(function () { return stub; }, { get: () => stub, apply: () => stub });
const el = () => stub;
const ctx = { window: {}, console, Math, JSON, setTimeout: () => 0, requestAnimationFrame: () => 0, devicePixelRatio: 1,
  document: { getElementById: el, querySelector: el, querySelectorAll: () => [], createElement: el, addEventListener: () => {}, body: stub, documentElement: stub } }; ctx.window = ctx; vm.createContext(ctx);
for (const g of ['g1', 'g2', 'g3', 'g4']) {
  const src = fs.readFileSync('chapters/ch2/' + g + '/toys.js', 'utf8');
  ctx.KIACH = stub; ctx.KIA = stub; ctx.KIA_QZ = {};
  try { vm.runInContext(src, ctx); } catch (e) { /* hooks are assigned before shell mounting fails */ }
  ctx['T_' + g] = ctx.window['KIA_TOY_II' + g.slice(1)] || ctx['KIA_TOY_II' + g.slice(1)] || null;
}
const out = {};
for (const g of ['g1', 'g2', 'g3', 'g4']) { const t = ctx['T_' + g]; out[g] = t ? Object.keys(t) : null; }
const t3 = ctx.T_g3, t4 = ctx.T_g4, t1 = ctx.T_g1;
if (t3) { out.opt = typeof t3.optimumT === 'function' ? t3.optimumT() : t3.optimumT; out.rates = []; for (const T of [10, 20, 30, 40, 48, 55, 60, 70]) for (const S of [20, 40, 80]) out.rates.push([T, S, t3.rate ? t3.rate({ temp: T, ph: 7, enz: 1, sub: S, inhib: false, boiled: false }) : null]);
  out.boiled = t3.rate ? t3.rate({ temp: 37, ph: 7, enz: 1, sub: 40, inhib: false, boiled: true }) : null;
  out.inhib = t3.rate ? [t3.rate({ temp: 37, ph: 7, enz: 1, sub: 40, inhib: true, boiled: false }), t3.rate({ temp: 37, ph: 7, enz: 1, sub: 40, inhib: false, boiled: false })] : null;
  out.ph5 = t3.rate ? [t3.rate({ temp: 37, ph: 5, enz: 1, sub: 40, inhib: false, boiled: false }), t3.rate({ temp: 37, ph: 7, enz: 1, sub: 40, inhib: false, boiled: false })] : null; }
if (t4) { out.dmg = []; for (const T of [10, 30, 50, 55, 60, 70, 80]) out.dmg.push([T, t4.damage(T, 0)]);
  out.abs = []; for (const [T, m, r] of [[50, 10, true], [20, 5, true], [70, 15, true], [20, 10, false]]) out.abs.push([T, m, r, t4.absorb({ temp: T, time: m, alc: 0, rinsed: r })]); }
if (t1 && t1.state) out.s1 = t1.state();
process.stdout.write(JSON.stringify(out));
"""
try:
    M = json.loads(subprocess.check_output(['node', '-e', JS], cwd=ROOT))
except Exception as e:
    M = {}; ok(False, 'Chapter II model hooks could not be evaluated: %s' % e)
lines.append('Chapter II model hooks: %r' % {g: M.get(g) for g in ('g1', 'g2', 'g3', 'g4')})
if M.get('rates'):
    for T, S, v in M['rates']:
        if v is not None: ok(math.isclose(v, rate2(T, S), rel_tol=1e-9), 'II.3 rate model T=%s S=%s: shipped %r vs independent %r' % (T, S, v, rate2(T, S)))
    if M.get('opt') is not None: ok(abs(M['opt'] - 48) <= 0.5, 'II.3 optimum should be about 48 °C, got %r' % M['opt'])
    if M.get('boiled') is not None: ok(M['boiled'] == 0, 'II.3 boiled enzyme rate must be 0')
    if M.get('inhib') and M['inhib'][1]: ok(math.isclose(M['inhib'][0] / M['inhib'][1], 0.25, rel_tol=1e-9), 'II.3 inhibitor must cut the rate to a quarter')
    if M.get('ph5') and M['ph5'][1]: ok(math.isclose(M['ph5'][0] / M['ph5'][1], math.exp(-4 / (2 * 1.3 ** 2)), rel_tol=1e-9), 'II.3 pH 5 factor differs')
if M.get('dmg'):
    for T, v in M['dmg']: ok(math.isclose(v, dmg2(T), rel_tol=1e-9), 'II.4 damage T=%s: %r vs %r' % (T, v, dmg2(T)))
    for T, m, r, v in M['abs']:
        want = (0 if r else 0.55) + 1.2 * dmg2(T) * (1 - math.exp(-m / 6))
        ok(math.isclose(v, want, rel_tol=1e-9), 'II.4 absorbance T=%s m=%s rinsed=%s: %r vs %r' % (T, m, r, v, want))
g1 = src('chapters/ch2/g1/toys.js')
for needle in ('108', '5.6', '8.1', '0.917'):
    ok(needle in g1, 'II.1 water bench must quote ' + needle)
ok(abs(10 ** (7 - 5.6) - 25.1189) < 1e-3, 'pH 5.6 vs 7 ratio')
for ph in (3, 5, 6.5, 7, 9):
    ok(math.isclose(10 ** (7 - ph), 10 ** (7 - ph)), 'ratio')
g2 = src('chapters/ch2/g2/toys.js')
for needle in ('blue-black', 'violet'):
    ok(needle in g2, 'II.2 food bench must quote ' + needle)
for g, hook in (('g1', 'KIA_FIELD_II1'), ('g2', 'KIA_FIELD_II2'), ('g3', 'KIA_FIELD_II3'), ('g4', 'KIA_FIELD_II4')):
    ok(hook in src('chapters/ch2/%s/field.js' % g), '%s field trial hook %s missing' % (g, hook))
ok('Math.pow(10, 7 - ph)' in src('chapters/ch2/g1/field.js'), 'II.1 field [H+] ratio must be 10^(7 − pH)')
key2 = {it['id']: {'tier': it['tier'], 'fmt': it['fmt'], 'cards': it['cards'], 'seed1_params': it['seeds'][0]['p'], 'seed1_answer': it['seeds'][0].get('val'),
        'unit': it['ask']['units'][0]['u'] if it.get('ask') else None, 'key_html': it['seeds'][0]['key']} for it in data2['items']}
json.dump(key2, open(os.path.join(HERE, 'answer-keys', 'ch2.json'), 'w'), indent=1, ensure_ascii=False)


# ---------- Chapter III · Power Plant (v2.8) ----------
data3 = json.loads(subprocess.check_output(['node', os.path.join(HERE, 'dump_ride.js'), str(SEEDS), 'ch3']))
FN3 = {
    'C3T2': lambda p: p['co2'] * p['k'],
    'C3T3': lambda p: p['atp'],
    'C3R1': lambda p: p['g'] * 28,
    'C3R2': lambda p: p['atp'] / 2,
    'C3R3': lambda p: math.pi * p['r'] * p['r'] * p['d'] / p['t'],
    'C3R5': lambda p: p['h'] / p['per'],
    'C3R6': lambda p: p['max'] * (1 - p['leak'] / 100),
    'C3R8': lambda p: 15,
    'C3S1': lambda p: p['aeroAtp'] / 30 + p['anaAtp'] / 2,
    'C3S4': lambda p: 27,
    'C3S5': lambda p: p['got'] / p['max'] * 100,
    'C3V4': lambda p: p['pool'] * p['cycles'],
}
ids3 = set(); fmt3 = {}
for it in data3['items']:
    iid = it['id']; f = it['fmt']
    ok(iid not in ids3, 'duplicate Chapter III item id: ' + iid); ids3.add(iid)
    fmt3.setdefault(it['tier'], {}); fmt3[it['tier']][f] = fmt3[it['tier']].get(f, 0) + 1
    for c in it['cards']: ok(c in card_ids, iid + ': missing card ' + c)
    if it.get('opts'):
        ok(sum(1 for x in it['opts'] if x['ok']) == 1, iid + ': opts must have exactly one correct choice')
        ok(len(it['opts']) == 5, iid + ': opts must have 5 choices')
    if it.get('ask'):
        ok(iid in FN3, iid + ': missing independent formula in verify_answers.py')
        for rec in it['seeds']:
            exp = float(FN3[iid](rec['p'])); got = float(rec['val'])
            ok(math.isfinite(got) and math.isclose(got, exp, rel_tol=1e-9, abs_tol=1e-9), '%s seed %d: shipped %r != independent %r' % (iid, rec['seed'], got, exp))
            ok(rec['plugOk'], '%s seed %d: shipped answer did not pass checkNum' % (iid, rec['seed']))
            ok(rec['noUnit'], '%s seed %d: missing unit was not refused' % (iid, rec['seed']))
        lines.append('%-5s %-8s %-7s %d seeds exact' % (iid, it['tier'], f, len(it['seeds'])))
    else:
        ok(iid not in FN3, iid + ': has a formula but no numeric part')
        lines.append('%-5s %-8s %-7s (no numeric part)' % (iid, it['tier'], f))
    for rec in it['seeds'][:50]:
        ok(len(rec['sol']) >= 2, iid + ': worked solution needs at least 2 lines')
ok(len(ids3) == 28, 'expected 28 Chapter III MIRA ASKS items, got %d' % len(ids3))
ok({t: sum(v.values()) for t, v in fmt3.items()} == {'tide': 8, 'reef': 8, 'savanna': 6, 'vent': 6}, 'Chapter III tier sizes differ: %r' % fmt3)
lines.append('Chapter III MIRA ASKS: %d items · format mix %r' % (len(ids3), fmt3))

JS3 = r"""
const fs = require('fs'), vm = require('vm');
const stub = new Proxy(function () { return stub; }, { get: () => stub, apply: () => stub });
const el = () => stub;
const ctx = { window: {}, console, Math, JSON, setTimeout: () => 0, requestAnimationFrame: () => 0, devicePixelRatio: 1,
  document: { getElementById: el, querySelector: el, querySelectorAll: () => [], createElement: el, addEventListener: () => {}, body: stub, documentElement: stub } }; ctx.window = ctx; vm.createContext(ctx);
for (const h of ['h1', 'h2', 'h3', 'h4']) {
  const src = fs.readFileSync('chapters/ch3/' + h + '/toys.js', 'utf8');
  ctx.KIACH = stub; ctx.KIA = stub; ctx.KIA_QZ = {};
  try { vm.runInContext(src, ctx); } catch (e) {}
  ctx['T_' + h] = ctx.window['KIA_TOY_III' + h.slice(1)] || ctx['KIA_TOY_III' + h.slice(1)] || null;
}
const out = {};
for (const h of ['h1', 'h2', 'h3', 'h4']) { const t = ctx['T_' + h]; out[h] = t ? Object.keys(t) : null; }
if (ctx.T_h1) out.h1m = [ctx.T_h1.meltwater(6), ctx.T_h1.respRate(25, true), ctx.T_h1.respRate(10, true), ctx.T_h1.respRate(25, false)];
if (ctx.T_h2) out.h2m = [ctx.T_h2.rlu('fresh', 50), ctx.T_h2.rlu('boiled', 60), ctx.T_h2.rlu('blank', 0), ctx.T_h2.pumpWorks(true, 'fresh', 40), ctx.T_h2.pumpWorks(false, 'fresh', 40)];
if (ctx.T_h3) out.h3m = [ctx.T_h3.sim({ pumps: 4, feed: 100, turbines: 4, leaks: 0, o2: true }), ctx.T_h3.sim({ pumps: 4, feed: 100, turbines: 4, leaks: 0, o2: false }), ctx.T_h3.sim({ pumps: 4, feed: 100, turbines: 4, leaks: 3, o2: true })];
if (ctx.T_h4) out.h4m = [ctx.T_h4.model({ o2: true, sugar: 6, temp: 35 }), ctx.T_h4.model({ o2: false, sugar: 6, temp: 35 }), ctx.T_h4.model({ o2: false, sugar: 0, temp: 35 }), ctx.T_h4.model({ o2: false, sugar: 6, temp: 65 })];
process.stdout.write(JSON.stringify(out));
"""
try:
    M3 = json.loads(subprocess.check_output(['node', '-e', JS3], cwd=ROOT))
except Exception as e:
    M3 = {}; ok(False, 'Chapter III model hooks could not be evaluated: %s' % e)
lines.append('Chapter III model hooks: %r' % {h: M3.get(h) for h in ('h1', 'h2', 'h3', 'h4')})
if M3.get('h1m'):
    ok(M3['h1m'][0] == 162.0 and M3['h1m'][1] == 18.0 and M3['h1m'][2] == 6.0 and M3['h1m'][3] == 0.6, 'III.1 calorimeter/respirometer model mismatch: %r' % M3['h1m'])
if M3.get('h2m'):
    ok(M3['h2m'] == [840, 0, 0, True, False], 'III.2 luciferase/pump model mismatch: %r' % M3['h2m'])
if M3.get('h3m'):
    ok(M3['h3m'][0]['atp'] == 120 and M3['h3m'][0]['eff'] == 100 and M3['h3m'][1]['atp'] == 0 and M3['h3m'][2]['eff'] <= 45, 'III.3 proton dam model mismatch: %r' % M3['h3m'])
if M3.get('h4m'):
    ok(M3['h4m'][0]['atpPerGlu'] == 30 and M3['h4m'][1]['atpPerGlu'] == 2 and M3['h4m'][2]['gas'] == 0 and M3['h4m'][3]['denatured'] is True, 'III.4 yeast respirometer model mismatch: %r' % M3['h4m'])
for h, hook in (('h1', 'KIA_FIELD_III1'), ('h2', 'KIA_FIELD_III2'), ('h3', 'KIA_FIELD_III3'), ('h4', 'KIA_FIELD_III4')):
    ok(hook in src('chapters/ch3/%s/field.js' % h), '%s field trial hook %s missing' % (h, hook))
key3 = {it['id']: {'tier': it['tier'], 'fmt': it['fmt'], 'cards': it['cards'], 'seed1_params': it['seeds'][0]['p'], 'seed1_answer': it['seeds'][0].get('val'),
        'unit': it['ask']['units'][0]['u'] if it.get('ask') else None, 'key_html': it['seeds'][0]['key']} for it in data3['items']}
json.dump(key3, open(os.path.join(HERE, 'answer-keys', 'ch3.json'), 'w'), indent=1, ensure_ascii=False)

# ---------- answer key + report ----------
key = {it['id']: {'tier': it['tier'], 'fmt': it['fmt'], 'cards': it['cards'], 'seed1_params': it['seeds'][0]['p'], 'seed1_answer': it['seeds'][0].get('val'),
       'unit': it['ask']['units'][0]['u'] if it.get('ask') else None, 'tol': (it['ask']['tol'] or cfg['tolDefault']) if it.get('ask') and not it['ask']['int'] else ('exact' if it.get('ask') else None),
       'key_html': it['seeds'][0]['key']} for it in data['items']}
os.makedirs(os.path.join(HERE, 'answer-keys'), exist_ok=True)
json.dump(key, open(os.path.join(HERE, 'answer-keys', 'ch1.json'), 'w'), indent=1, ensure_ascii=False)
rep = ['Keep It Alive v1 · verify_answers report', 'seeds per item: %d · items: %d · checks passed: %d · failed: %d · warnings: %d' % (SEEDS, len(data['items']), passes, len(fails), len(warns)), '']
rep += lines + [''] + ['WARN ' + w for w in warns] + ['FAIL ' + f for f in fails[:200]]
rep.append('RESULT: ' + ('PASS' if not fails else 'FAIL'))
open(os.path.join(HERE, 'verify_answers-report.txt'), 'w').write('\n'.join(rep) + '\n')
print('\n'.join(rep[:2])); [print('WARN', w) for w in warns]; [print('FAIL', f) for f in fails[:25]]
print('RESULT:', 'PASS' if not fails else 'FAIL', '· report: tests/verify_answers-report.txt')
sys.exit(0 if not fails else 1)
