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
ok(len(data['cards']) == 17, 'expected 17 LIFE CODE cards')
# copy guardrail over every shipped text file
FORBID = re.compile(r'not in (the )?book|outside the book', re.I)
for d0, dirs, files in os.walk(ROOT):
    dirs[:] = [x for x in dirs if x not in ('vendor', '.git', 'node_modules')]
    for fn in files:
        if fn.endswith(('.html', '.js', '.css', '.md', '.json', '.txt', '.py')) and fn != 'verify_answers.py':
            ok(not FORBID.search(open(os.path.join(d0, fn), encoding='utf-8', errors='ignore').read()), 'forbidden copy phrase in ' + os.path.relpath(os.path.join(d0, fn), ROOT))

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
