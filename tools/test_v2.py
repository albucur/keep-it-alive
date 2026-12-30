#!/usr/bin/env python3
"""Keep It Alive · tools/test_v1.py · 4-viewport Playwright QA (build v1.2; file name kept from v1).
Run from anywhere: python3 tools/test_v1.py [--root DIR] [--quick]
Serves the site root (default: this file's parent's parent) on 127.0.0.1, drives Chromium and asserts:
 console/page errors, broken images, HTTP status, external requests, horizontal overflow (tools/overflow.js),
 >=44 px touch targets, Toy win+fail, Field Trials, Mutation Log, Checkride 4 tiers + splash skip + cloaked Deep Vent,
 Professor/Demo banners + --banner-h docking + SHOW ANSWERS / PLUG THEM IN, ?from= return links, KaTeX render,
 0 .katex-error, and an offline (service worker) reload with KaTeX fonts.
Full-page screenshots go to tools/shots/<viewport>/ (never shipped). Exit code 0 only when every check passes."""
import os, sys, json, threading, functools, re, time, argparse
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright

ap = argparse.ArgumentParser(); ap.add_argument('--root'); ap.add_argument('--quick', action='store_true'); args = ap.parse_args()
ROOT = os.path.abspath(args.root or os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SHOTS = os.path.join(ROOT, 'tools', 'shots')
OVERFLOW_JS = open(os.path.join(ROOT, 'tools', 'overflow.js'), encoding='utf-8').read()
VIEWPORTS = [('1180x820', 1180, 820, False), ('1180x740', 1180, 740, True), ('1024x768', 1024, 768, True), ('1024x690', 1024, 690, True), ('768x1024', 768, 1024, True), ('1440x900', 1440, 900, False)]
SWSRC = open(os.path.join(ROOT, 'sw.js'), encoding='utf-8').read()
CACHE = re.search(r"const CACHE = '([^']+)'", SWSRC).group(1)
BUILD = re.search(r"const KIA_BUILD = '([^']+)'", SWSRC).group(1)

class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store'); super().end_headers()
srv = ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=ROOT))
threading.Thread(target=srv.serve_forever, daemon=True).start()
BASE = 'http://127.0.0.1:%d/' % srv.server_address[1]

RESULTS = []  # (viewport, check, ok, detail)
def check(vp, name, ok, detail=''):
    RESULTS.append((vp, name, bool(ok), detail))
    if not ok: print('  FAIL [%s] %s %s' % (vp, name, detail))

PAGES = [('hub', 'index.html'), ('toys', 'toys.html?from=hub'), ('checkrides', 'checkrides.html?from=hub'), ('ch1', 'chapters/ch1/index.html'),
         ('deck', 'deck/index.html?from=hub'), ('archive', 'archive/index.html?from=hub'), ('admin', 'admin/index.html')]
for f in ('f1', 'f2', 'f3'):
    for t in ('story', 'toy', 'code', 'field', 'log'):
        PAGES.append(('%s-%s' % (f, t), 'chapters/ch1/%s/index.html#%s' % (f, t)))
PAGES.append(('ride', 'chapters/ch1/ride.html'))
for f in ('f1', 'f2', 'f3'):
    PAGES.append(('%s-notes' % f, 'chapters/ch1/%s/index.html#notes' % f))

TARGET_JS = r"""() => { const bad = [];
 document.querySelectorAll('button, .btn, [role=tab], a.tile, a.ret-link, select, input[type=checkbox], input[type=radio], input[type=number], input[type=text]').forEach(e => {
  if (e.closest('.katex')) return; const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden') return;
  if (e.closest('[hidden]')) return; const r = e.getBoundingClientRect(); if (!r.width || !r.height) return;
  let w = r.width, h = r.height; if ((e.type === 'checkbox' || e.type === 'radio') && e.closest('label')) { const lr = e.closest('label').getBoundingClientRect(); w = Math.max(w, lr.width); h = Math.max(h, lr.height); }
  if (w < 43.5 || h < 43.5) bad.push((e.tagName + '.' + (typeof e.className === 'string' ? e.className.trim().replace(/\s+/g, '.') : '') + ' "' + (e.textContent || e.value || '').trim().slice(0, 24) + '" ' + Math.round(w) + 'x' + Math.round(h)));
 }); return bad.slice(0, 10); }"""
CONTRAST_JS = r"""() => {
 function rgb(s) { const m = s.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[ ,\/]+/).filter(Boolean).map(Number); return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 }; }
 function lum(c) { return [c.r, c.g, c.b].map(v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }).reduce((a, v, i) => a + v * [.2126, .7152, .0722][i], 0); }
 function bgOf(e) { const stack = []; for (let n = e; n; n = n.parentElement) { const c = rgb(getComputedStyle(n).backgroundColor); if (c && c.a > 0) { stack.push(c); if (c.a >= .95) break; } }
   let base = { r: 7, g: 12, b: 34 }; for (let i = stack.length - 1; i >= 0; i--) { const c = stack[i]; base = { r: c.r * c.a + base.r * (1 - c.a), g: c.g * c.a + base.g * (1 - c.a), b: c.b * c.a + base.b * (1 - c.a) }; } return base; }
 const bad = []; const sel = 'p, li, dd, .muted, .t-sub, .t-title, .t-code, .cap-s, .cap-n, .lc-plain, .lc-title, .btn, .ltabs a, .apptabs a, .chip, .tb-name, .tb-zone, .q-text, .stage-q, .opt, .mlog-row, h1, h2, h3';
 [...document.querySelectorAll(sel)].slice(0, 400).forEach(e => { const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden' || e.closest('[hidden], .tile.locked, .locked, .lc-card.locked, svg, canvas, .splash, .intro, .kia-banner, .dr-thumb') || !e.textContent.trim()) return;
   if (parseFloat(cs.opacity) < 1) return; const r = e.getBoundingClientRect(); if (!r.width || !r.height) return;
   const fg = rgb(cs.color); if (!fg) return; const bg = bgOf(e); const L1 = lum(fg), L2 = lum(bg); const ratio = (Math.max(L1, L2) + .05) / (Math.min(L1, L2) + .05);
   const big = parseFloat(cs.fontSize) >= 24 || (parseFloat(cs.fontSize) >= 18.66 && +cs.fontWeight >= 700); const need = big ? 3 : 4.5;
   if (ratio < need) bad.push(e.tagName + '.' + String(e.className).slice(0, 20) + ' "' + e.textContent.trim().slice(0, 18) + '" ' + ratio.toFixed(2)); });
 return [...new Set(bad)].slice(0, 10); }"""
IMG_JS = r"""async () => { const imgs = [...document.images]; imgs.forEach(i => { i.loading = 'eager'; });
 await Promise.all(imgs.map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; setTimeout(r, 4000); })));
 return imgs.filter(i => !i.complete || i.naturalWidth === 0).map(i => i.getAttribute('src')); }"""

def new_ctx(browser, w, h, touch, mode=None, state=None, sw='block'):
    ctx = browser.new_context(viewport={'width': w, 'height': h}, has_touch=touch, is_mobile=False, service_workers=sw, device_scale_factor=1)
    init = "try{sessionStorage.setItem('kia.skipIntro','1');}catch(e){}"
    if mode: init += "try{sessionStorage.setItem('kia.mode',%s);}catch(e){}" % json.dumps(mode)
    ctx.add_init_script(init)
    return ctx

class Watch:
    def __init__(self, page):
        self.console, self.errors, self.bad, self.external = [], [], [], []
        page.on('console', lambda m: m.type == 'error' and self.console.append(m.text[:200]))
        page.on('pageerror', lambda e: self.errors.append(str(e)[:200]))
        page.on('response', lambda r: r.status >= 400 and self.bad.append('%d %s' % (r.status, r.url)))
    def reset(self): self.console.clear(); self.errors.clear(); self.bad.clear()

def guard(ctx, watch):
    def handler(route):
        u = route.request.url
        if u.startswith(BASE) or u.startswith('data:') or u.startswith('blob:'): route.continue_()
        else: watch.external.append(u); route.abort()
    ctx.route('**/*', handler)

def goto(page, url):
    page.goto(BASE + url, wait_until='load'); page.wait_for_timeout(350)

FONT_JS = r"""() => { const st = document.getElementById('stage'); const k = window.__kiaScale || 1; let min = 999, who = '', kmin = 999; const bad = [];
 const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
 while ((n = tw.nextNode())) { const e = n.parentElement; if (!n.nodeValue.replace(/[\u200b\s]/g, '') || !e || /^(SCRIPT|STYLE|OPTION|TITLE)$/.test(e.tagName)) continue;
   const cs = getComputedStyle(e); if (cs.visibility === 'hidden' || !e.getClientRects().length || e.closest('.sr-only,.katex-mathml,[hidden]')) continue;
   if (e.closest('details:not([open])') && !e.closest('summary')) continue;
   let px = parseFloat(cs.fontSize); const svg = e.closest('svg');
   if (svg && e.getScreenCTM) { const m = e.getScreenCTM(); px *= Math.hypot(m.a, m.b); } else if (st && st.contains(e)) px *= k;
   if (e.closest('.katex')) { kmin = Math.min(kmin, px); continue; }
   if (px < min) { min = px; who = e.tagName + '.' + e.className + ' ' + n.nodeValue.trim().slice(0, 24); }
   if (px < 15.95) bad.push(e.tagName + '.' + e.className + ' "' + n.nodeValue.trim().slice(0, 20) + '" ' + px.toFixed(1)); }
 return { min: min, who: who, kmin: kmin, canvas: window.__kiaCanvasMin, bad: [...new Set(bad)].slice(0, 6) }; }"""
BANNED_UI = r"\b(lessons?|quiz(zes)?|checkrides?|fuel|all-up|main deck|kay|avram|toys?|break[- ]one[- ]rule)\b"
MINS = {}
def stage_gates(vp, page, name, w, h):
    f = page.evaluate(FONT_JS)
    m = MINS.setdefault(vp, {'dom': 999, 'katex': 999, 'canvas': 999})
    m['dom'] = min(m['dom'], f['min']); m['katex'] = min(m['katex'], f['kmin']); m['canvas'] = min(m['canvas'], f['canvas'])
    check(vp, name + ': text >= 16px', not f['bad'] and f['canvas'] >= 15.95, '; '.join(f['bad'][:4]) + ' canvas %.2f' % f['canvas'])
    if w > h:
        d = page.evaluate("() => { window.scrollTo(0, 500); const r = [window.scrollY, document.documentElement.scrollHeight, innerHeight]; window.scrollTo(0, 0); return r; }")
        check(vp, name + ': no page scroll', d[0] == 0 and d[1] <= d[2] + 1, str(d))
    txt = page.evaluate("() => document.body.innerText")
    hit = re.search(BANNED_UI, txt, re.I)
    check(vp, name + ': in-world wording', not hit, txt[max(0, hit.start() - 40):hit.end() + 30].replace('\n', ' ') if hit else '')
    check(vp, name + ': name filled', '{P}' not in txt)

def page_checks(vp, page, watch, name, url, shotdir):
    watch.reset(); goto(page, url)
    if '#' in url and ('/f' in url or '/g' in url):
        tab = url.split('#')[1]; page.evaluate("t => window.KIACH && KIACH.show(t, true)", tab); page.wait_for_timeout(250)
    broken = page.evaluate(IMG_JS)
    check(vp, name + ': images', not broken, str(broken[:5]))
    ov = page.evaluate(OVERFLOW_JS)
    check(vp, name + ': overflow', not ov, json.dumps(ov[:4]))
    tg = page.evaluate(TARGET_JS)
    check(vp, name + ': touch>=44', not tg, '; '.join(tg[:5]))
    noico = page.evaluate("() => [...document.querySelectorAll('.ltabs a')].filter(a => !a.querySelector('svg')).map(a => a.textContent.trim().slice(0, 20))")
    check(vp, name + ': tab icons', not noico, str(noico[:5]))
    lowc = page.evaluate(CONTRAST_JS)
    check(vp, name + ': contrast AA spot-check', not lowc, '; '.join(lowc[:4]))
    ke = page.evaluate("document.querySelectorAll('.katex-error').length")
    check(vp, name + ': 0 katex-error', ke == 0, str(ke))
    if name.startswith('demo-') and (name.endswith('-code') or name.endswith('deck')):
        kn = page.evaluate("document.querySelectorAll('.katex').length")
        check(vp, name + ': katex rendered', kn > 0, 'katex nodes=%d' % kn)
    stage_gates(vp, page, name, page.viewport_size['width'], page.viewport_size['height'])
    page.screenshot(path=os.path.join(shotdir, name + '.png'))
    check(vp, name + ': console/page errors', not watch.console and not watch.errors, str((watch.console + watch.errors)[:3]))
    check(vp, name + ': http status', not watch.bad, str(watch.bad[:3]))

def functional(vp, browser, w, h, touch, shotdir):
    # ---- student path: toys (fail + win), field trials, mutation log ----
    ctx = new_ctx(browser, w, h, touch); watch = Watch(ctx.new_page()); page = ctx.pages[0]; guard(ctx, watch)
    goto(page, 'chapters/ch1/f2/index.html#toy')
    for f, n in (('f1', 1), ('f2', 2), ('f3', 3)):
        goto(page, 'chapters/ch1/%s/index.html#toy' % f)
        page.evaluate("t => KIACH.show(t, true)", 'toy')
        hook = 'KIA_TOY_I%d' % n
        fail = page.evaluate("h => { const s = window[h].fail(); return { done: KIA.lessonDone(KIACH.cfg.id), win: !!document.querySelector('#toy .win-card:not([hidden])') }; }", hook)
        check(vp, '%s toy fail path' % f, not fail['done'] and not fail['win'], json.dumps(fail))
        ms = page.evaluate("() => KIA_QZ.toy.missions.map(m => m.id)")
        for m in ms: page.evaluate("([h, m]) => window[h].solve(m)", [hook, m])
        win = page.evaluate("() => ({ done: KIA.lessonDone(KIACH.cfg.id), stars: KIA.les(KIACH.cfg.id).toy.stars, win: !!document.querySelector('.win-card:not([hidden])') })")
        check(vp, '%s toy win (%s)' % (f, ','.join(ms)), win['done'] and win['stars'] >= 1 and win['win'], json.dumps(win))
        if f == 'f1': page.screenshot(path=os.path.join(shotdir, 'func-f1-toy-win.png'), full_page=True)
        page.evaluate("t => KIACH.show(t, true)", 'field')
        r = page.evaluate("n => window['KIA_FIELD_I' + n].solve()", n)
        fs = page.evaluate("() => KIA.les(KIACH.cfg.id).field.stars")
        check(vp, '%s field trial solve' % f, r and r.get('stars') == 3 and fs == 3, 'result stars=%s saved=%s' % (r and r.get('stars'), fs))
        if f == 'f1': page.screenshot(path=os.path.join(shotdir, 'func-f1-field.png'), full_page=True)
        page.evaluate("t => KIACH.show(t, true)", 'log'); page.wait_for_timeout(150)
        lg = page.evaluate("() => document.querySelector('#log-root').innerText")
        check(vp, '%s mutation log unlocked' % f, 'SYSTEM ONLINE' in lg or 'ONLINE' in lg.upper(), lg[:80].replace('\n', ' '))
    check(vp, 'student toys/fields: console/page errors', not watch.console and not watch.errors, str((watch.console + watch.errors)[:3]))
    # ---- ?from= return navigation (v2.2: no in-workspace return row; the top bar ◂ BACK honours ?from=) ----
    goto(page, 'chapters/ch1/f1/index.html?from=toys#toy')
    rl = page.evaluate("() => ({ rows: document.querySelectorAll('.ret-link').length, back: !!document.querySelector('.sh-ctrl .c-back'), label: (document.querySelector('.sh-ctrl .c-back') || {}).getAttribute ? document.querySelector('.sh-ctrl .c-back').getAttribute('aria-label') : null })")
    check(vp, '?from=toys: no in-workspace return row, top bar BACK present', rl['rows'] == 0 and rl['back'], json.dumps(rl))
    if rl['back']:
        page.click('.sh-ctrl .c-back'); page.wait_for_load_state('load')
        check(vp, '?from=toys BACK navigates back', page.url.split('?')[0].endswith('/toys.html'), page.url)
    goto(page, 'chapters/ch1/ride.html?from=checkrides')
    rl = page.evaluate("() => ({ rows: document.querySelectorAll('.ret-link').length, back: !!document.querySelector('.sh-ctrl .c-back') })")
    check(vp, '?from=checkrides: no in-workspace return row, top bar BACK present', rl['rows'] == 0 and rl['back'], json.dumps(rl))
    # ---- checkride: 4 tiers, splash skip, cloaked Deep Vent ----
    goto(page, 'chapters/ch1/ride.html')
    cl = page.evaluate("() => { const b = document.querySelector('.tier-btn[data-tier=vent]'); return { txt: b.innerText, locked: b.classList.contains('locked') }; }")
    check(vp, 'Deep Vent cloaked before Savanna Deck is passed', cl['locked'] and 'CLOAKED' in cl['txt'] and 'Deep Vent' not in cl['txt'], json.dumps(cl))
    def run_tier(tier, good=True, splash=True):
        goto(page, 'chapters/ch1/ride.html')
        page.click('.tier-btn[data-tier=%s]' % tier)
        page.click('[data-begin]')
        if not splash:
            page.wait_for_selector('.splash', timeout=3000); page.click('.splash .sp-skip')
        if splash:
            page.wait_for_selector('.splash', timeout=3000)
            page.click('.splash .sp-skip'); page.wait_for_timeout(200)
            check(vp, '%s splash skip' % tier, page.evaluate("() => !document.querySelector('.splash')"))
        page.wait_for_function("() => KIA_RIDE.state() && !KIA_RIDE.state().over", timeout=5000)
        for _ in range(12):
            st = page.evaluate("() => KIA_RIDE.state()")
            if st['over']: break
            page.evaluate("g => g ? KIA_RIDE.plug() : KIA_RIDE.wrong()", good)
            page.wait_for_function("() => KIA_RIDE.state().done", timeout=8000)
            page.evaluate("() => KIA_RIDE.next()"); page.wait_for_timeout(60)
        res = page.evaluate("() => { const r = document.querySelector('.ride-results'); return r ? r.innerText : ''; }")
        return res
    res = run_tier('tide', good=False, splash=False)
    check(vp, 'tide fail run -> NOT TODAY', 'NOT TODAY' in res, res[:60].replace('\n', ' '))
    for tier in ('tide', 'reef', 'savanna'):
        res = run_tier(tier)
        check(vp, '%s cleared' % tier, 'CLEARED' in res, res[:60].replace('\n', ' '))
        if tier == 'savanna': check(vp, 'savanna certifies VIABLE', 'VIABLE' in res)
    goto(page, 'chapters/ch1/ride.html')
    cl = page.evaluate("() => { const b = document.querySelector('.tier-btn[data-tier=vent]'); return { txt: b.innerText, locked: b.classList.contains('locked') }; }")
    check(vp, 'Deep Vent unlocked after passing Savanna Deck', not cl['locked'] and 'Deep Vent' in cl['txt'], json.dumps(cl))
    page.screenshot(path=os.path.join(shotdir, 'func-ride-home-unlocked.png'), full_page=True)
    ok = page.evaluate("() => { KIA.state.ride.savanna.perfect = 0; KIA.state.ride.savanna.cleared = 1; const a = KIA.tierOpen('vent'); KIA.state.ride.savanna.cleared = 0; const b = KIA.tierOpen('vent'); KIA.state.ride.savanna.cleared = 1; KIA.save(); return a && !b; }")
    check(vp, 'Deep Vent gate = pass (not perfect) Savanna Deck', ok)
    for tk in ('tide', 'reef', 'savanna', 'vent'):
        goto(page, 'chapters/ch1/ride.html'); page.click('.tier-btn[data-tier=%s]' % tk)
        check(vp, '%s zone intro art slot' % tk, page.evaluate("k => !!document.querySelector('[data-art-slot=zone-' + k + ']')", tk))
        stage_gates(vp, page, 'zone-' + tk, w, h)
        page.click('[data-begin]'); page.wait_for_selector('.splash'); page.click('.splash .sp-skip'); page.wait_for_timeout(150)
        stage_gates(vp, page, 'question-' + tk, w, h)
        tg = page.evaluate(TARGET_JS); check(vp, 'question-%s touch>=44' % tk, not tg, '; '.join(tg[:4]))
        ov = page.evaluate(OVERFLOW_JS); check(vp, 'question-%s overflow' % tk, not ov, json.dumps(ov[:3]))
        if tk == 'savanna': page.screenshot(path=os.path.join(shotdir, 'func-question.png'))
    res = run_tier('vent')
    check(vp, 'vent cleared', 'CLEARED' in res, res[:60].replace('\n', ' '))
    page.screenshot(path=os.path.join(shotdir, 'func-ride-results.png'), full_page=True)
    check(vp, 'checkride: console/page errors', not watch.console and not watch.errors, str((watch.console + watch.errors)[:3]))
    check(vp, 'student: 0 external requests', not watch.external, str(watch.external[:3]))
    ctx.close()
    # ---- Professor + Demo: compact top-bar buttons (no banner), SHOW ANSWERS + PLUG THEM IN ----
    for mode, label in (('prof', 'PROF ON'), ('demo', 'DEMO ON')):
        ctx = new_ctx(browser, w, h, touch, mode=mode); watch = Watch(ctx.new_page()); page = ctx.pages[0]; guard(ctx, watch)
        goto(page, 'chapters/ch1/f2/index.html#toy'); page.wait_for_timeout(300)
        b = page.evaluate("""() => { const t = document.querySelector('#stage .sh-ctrl .c-test'); const a = document.querySelector('#stage .sh-ctrl [data-tool=answers]');
            const v = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--banner-h')) || 0; const tb = document.querySelector('#stage').getBoundingClientRect().top;
            return { banner: !!document.getElementById('kia-banner'), text: t ? t.textContent.trim() : null, on: t ? t.classList.contains('on') : false, answers: a ? a.textContent.trim() : null, v: v, tb: tb }; }""")
        check(vp, '%s: no banner, top-bar %s button' % (mode, label), not b['banner'] and b['text'] == label and b['on'], json.dumps(b))
        check(vp, '%s: stage starts at top (no banner height)' % mode, b['v'] == 0 and b['tb'] <= 1, json.dumps(b))
        check(vp, '%s: compact ANSWERS button in top bar' % mode, b['answers'] == 'ANSWERS', json.dumps(b))
        page.wait_for_selector('[data-tool=answers]', timeout=4000); page.click('[data-tool=answers]')
        page.wait_for_selector('.prof-panel'); page.screenshot(path=os.path.join(shotdir, 'func-%s-answers.png' % mode), full_page=False)
        ov = page.evaluate(OVERFLOW_JS); check(vp, '%s answers panel overflow' % mode, not ov, json.dumps(ov[:3]))
        page.click('.prof-panel [data-plug-all]'); page.wait_for_timeout(200)
        ok = page.evaluate("() => !!document.querySelector('.win-card:not([hidden])') && Object.keys(KIA.les('f2').toy.m).length >= 3")
        check(vp, '%s PLUG ALL MISSIONS wins toy' % mode, ok)
        if page.query_selector('.prof-panel [data-plug-field]') is None: page.click('[data-tool=answers]')
        page.click('.prof-panel [data-plug-field]'); page.wait_for_timeout(200)
        check(vp, '%s PLUG FIELD TRIAL' % mode, page.evaluate("() => KIA.les('f2').field.stars") == 3)
        check(vp, '%s nothing written to student save' % mode, page.evaluate("() => localStorage.getItem('kia.v1') === null"))
        goto(page, 'chapters/ch1/ride.html')
        page.click('.tier-btn[data-tier=vent]'); page.click('[data-begin]'); page.wait_for_selector('.splash'); page.keyboard.press('Escape'); page.wait_for_timeout(200)
        check(vp, '%s splash Esc skip + vent open in preview' % mode, page.evaluate("() => !document.querySelector('.splash') && KIA_RIDE.state() && KIA_RIDE.state().tier === 'vent'"))
        page.wait_for_selector('[data-tool=answers]'); page.click('[data-tool=answers]'); page.wait_for_selector('.prof-panel [data-plug-ride]')
        page.click('.prof-panel [data-plug-ride]'); page.wait_for_function("() => KIA_RIDE.state().done", timeout=8000)
        check(vp, '%s PLUG IT IN on MIRA ASKS' % mode, page.evaluate("() => KIA_RIDE.state().credits[0] === 1"))
        check(vp, '%s: console/page errors' % mode, not watch.console and not watch.errors, str((watch.console + watch.errors)[:3]))
        check(vp, '%s: 0 external requests' % mode, not watch.external, str(watch.external[:3]))
        ctx.close()

WETLAB_JS = """() => { const bad = []; const root = document.querySelector('#toy-root');
  if (document.querySelectorAll('.ret-link').length) bad.push('in-workspace return row');
  if (root.querySelector('.wl-head, details, .mission-card')) bad.push('old title/briefing/mission card in column');
  const boxes = [document.querySelector('main'), root, root.querySelector('.two'), root.querySelector('.col-l'), root.querySelector('.col-r'), ...root.querySelectorAll('.sc-box')];
  boxes.forEach(e => { if (e && (e.scrollHeight > e.clientHeight + 1 || e.scrollWidth > e.clientWidth + 1)) bad.push((e.id || e.className) + ' ' + e.scrollHeight + '/' + e.clientHeight); });
  [...root.querySelectorAll('.sc-btn')].forEach(b => { if (!b.hidden && b.getClientRects().length) bad.push('MORE pill visible'); });
  const col = root.querySelector('.col-r').getBoundingClientRect();
  root.querySelectorAll('.col-r button, .col-r input, .col-r select, .col-r [data-jar], .wl-actions button, .mission-bar button').forEach(b => { if (!b.getClientRects().length) return; const r = b.getBoundingClientRect();
    if (r.bottom > col.bottom + 1 && b.closest('.col-r')) bad.push('clipped ' + (b.textContent || b.id).trim().slice(0, 16)); });
  const acts = [...root.querySelectorAll('.wl-actions button')].filter(b => b.getClientRects().length);
  if (!acts.length && [...root.querySelectorAll('[data-divide]')].some(b => b.getClientRects().length)) { /* I.2 M3 acts with DIVIDE in its control row */ } else if (!acts.length) bad.push('no docked action button');
  return bad; }"""
def wetlab_checks(vp, browser, w, h, touch):
    """v2.2: Chapter I Wet Lab control column fits with zero vertical overflow on landscape viewports."""
    if h > w: return
    ctx = new_ctx(browser, w, h, touch, mode='demo'); page = ctx.new_page(); watch = Watch(page); guard(ctx, watch)
    for ch, f in (('ch1', 'f1'), ('ch1', 'f2'), ('ch1', 'f3'), ('ch2', 'g1'), ('ch2', 'g2'), ('ch2', 'g3'), ('ch2', 'g4'), ('ch3', 'h1'), ('ch3', 'h2'), ('ch3', 'h3'), ('ch3', 'h4')):
        goto(page, 'chapters/%s/%s/index.html?from=hub#toy' % (ch, f)); page.wait_for_timeout(400)
        for m in page.evaluate("() => KIA_QZ.toy.missions.map(m => m.id)"):
            page.evaluate("m => { const b = [...document.querySelectorAll('#toy-root [data-mission]')].find(x => x.getAttribute('data-mission') === m); if (b.getAttribute('aria-pressed') !== 'true') b.click(); }", m)
            page.wait_for_timeout(250)
            bad = page.evaluate(WETLAB_JS)
            check(vp, 'wet lab %s %s: controls fit with zero scroll, no MORE pill, no return row' % (f, m), not bad, '; '.join(bad[:4]))
        page.evaluate("() => { const c = document.querySelector('#toy-root [data-break]'); c.click(); }"); page.wait_for_timeout(300)
        bad = page.evaluate(WETLAB_JS)
        check(vp, 'wet lab %s what-if-it-fails on: zero scroll' % f, not bad, '; '.join(bad[:4]))
    check(vp, 'wet labs: console/page errors', not watch.console and not watch.errors, str((watch.console + watch.errors)[:3]))
    ctx.close()

OVERLAY_CLIP_JS = r"""() => { const svg = document.querySelector('.story-overlay svg'); if (!svg) return null;
  const sr = svg.getBoundingClientRect(); if (!sr.width) return ['overlay not rendered'];
  const vb = svg.viewBox.baseVal;
  const rects = [...svg.querySelectorAll('rect')].map(e => { const b = e.getBBox(); return { x: b.x, y: b.y, w: b.width, h: b.height }; });
  const area = r => r.w * r.h;
  const outer = rects.slice().sort((a, b) => area(b) - area(a))[0];
  const bad = [];
  const parts = [];
  svg.querySelectorAll('text').forEach(t => { const ts = [...t.querySelectorAll('tspan')]; (ts.length ? ts : [t]).forEach(e => parts.push([e, t])); });
  parts.forEach(([e, t]) => {
    const b = e.getBBox(); if (!b.width) return;
    const cx = b.x + b.width / 2, cy = b.y + b.height / 2;
    const tb = t.getBBox(), tcx = tb.x + tb.width / 2, tcy = tb.y + tb.height / 2;
    let host = rects.filter(r => r !== outer && cx >= r.x && cx <= r.x + r.w && cy >= r.y && cy <= r.y + r.h).sort((a, b) => area(a) - area(b))[0]
      || rects.filter(r => r !== outer && tcx >= r.x && tcx <= r.x + r.w && tcy >= r.y && tcy <= r.y + r.h).sort((a, b) => area(a) - area(b))[0]
      || outer;
    const rr = e.getBoundingClientRect();
    const why = [];
    if (host && (b.x < host.x + 1 || b.x + b.width > host.x + host.w - 1)) why.push('spills out of its box');
    if (b.x < vb.x + 1 || b.x + b.width > vb.x + vb.width - 1 || b.y < vb.y - 1 || b.y + b.height > vb.y + vb.height + 1) why.push('outside viewBox');
    if (rr.right > sr.right + 0.5 || rr.left < sr.left - 0.5 || rr.bottom > sr.bottom + 0.5 || rr.top < sr.top - 0.5) why.push('outside overlay');
    if (why.length) bad.push((e.textContent || '').trim().slice(0, 40) + ' (' + why.join(', ') + ')');
  });
  return bad; }"""
def overlay_clip_checks(vp, browser, w, h, touch):
    """v2.23: every story overlay box keeps all of its text inside the overlay on every viewport."""
    import glob as _glob
    ctx = new_ctx(browser, w, h, touch, mode='demo'); page = ctx.new_page(); watch = Watch(page); guard(ctx, watch)
    files = sorted(_glob.glob(os.path.join(ROOT, 'chapters', '*', '*', 'story.js')))
    n = 0; bad = []
    for f in files:
        rel = os.path.relpath(os.path.dirname(f), ROOT).replace(os.sep, '/')
        goto(page, rel + '/index.html?s=2#story'); page.wait_for_timeout(250)
        k = page.evaluate("() => (window.KIA_STORY || []).length")
        for i in range(k):
            if i:
                page.keyboard.press('ArrowRight'); page.wait_for_timeout(160)
            page.wait_for_timeout(120)
            r = page.evaluate(OVERLAY_CLIP_JS)
            if r is None: continue
            n += 1
            if r: bad.append('%s p%d: %s' % (rel, i + 1, ' | '.join(r[:3])))
    check(vp, 'story overlays: %d overlay boxes, no text clipped at the edges or spilling out of its inner box (%d lessons)' % (n, len(files)), not bad and n > 0, '; '.join(bad[:5]))
    ctx.close()

def fit_checks(vp, browser, w, h, touch, shotdir):
    ctx = new_ctx(browser, w, h, touch, mode='demo'); page = ctx.new_page(); watch = Watch(page); guard(ctx, watch)
    n = 0; bad = []
    for f in ('f1', 'f2', 'f3'):
        goto(page, 'chapters/ch1/%s/index.html#story' % f)
        for i in range(page.evaluate("() => KIA_STORY.length")):
            page.evaluate("i => KIACH.storyAt(i)", i); page.wait_for_timeout(60); n += 1
            out = page.evaluate("""() => { const o = []; const vh = innerHeight; ['.sh-title', '.story-fig', '[data-prev]', '[data-next]', '.sh-bot', '.story-side'].forEach(s => { const e = document.querySelector(s); const r = e && e.getBoundingClientRect(); if (!r || !r.height || r.top < -1 || r.bottom > vh + 1) o.push(s); }); const i = document.querySelector('.story-fig img'); if (getComputedStyle(i).objectFit !== 'contain') o.push('cropped'); if (document.querySelector('.story-fig').getBoundingClientRect().height < 165) o.push('art small'); return o; }""")
            if out: bad.append('%s p%d: %s' % (f, i + 1, out))
            stage_gates(vp, page, 'story-%s-p%d' % (f, i + 1), w, h)
        for tab in ('toy', 'field'):
            page.evaluate("t => KIACH.show(t, true)", tab); page.wait_for_timeout(200)
            stage_gates(vp, page, '%s-%s' % (f, tab), w, h)
            tg = page.evaluate(TARGET_JS); check(vp, '%s-%s touch>=44' % (f, tab), not tg, '; '.join(tg[:4]))
            ov = page.evaluate(OVERFLOW_JS); check(vp, '%s-%s overflow' % (f, tab), not ov, json.dumps(ov[:3]))
            page.screenshot(path=os.path.join(shotdir, '%s-%s.png' % (f, tab)))
    check(vp, 'story fit: %d panels on screen, art uncropped' % n, not bad, '; '.join(bad[:4]))
    # v2.1: story gallery navigation (chevrons on the image, swipe, single-row dots, no ←/→ under the image)
    goto(page, 'chapters/ch1/f1/index.html#story'); page.wait_for_timeout(300)
    g = page.evaluate("""() => { const nav = document.querySelector('.story-nav'); const fig = document.querySelector('.story-fig').getBoundingClientRect();
        const dots = [...nav.querySelectorAll('.dots button')].map(b => Math.round(b.getBoundingClientRect().top));
        const prev = document.querySelector('.story-fig .sg-prev'), next = document.querySelector('.story-fig .sg-next');
        const inside = e => { const r = e.getBoundingClientRect(); return r.left >= fig.left - 1 && r.right <= fig.right + 1 && r.top >= fig.top - 1 && r.bottom <= fig.bottom + 1; };
        return { arrowsBelow: nav.querySelectorAll('[data-prev],[data-next]').length, rows: new Set(dots).size, chevrons: !!(prev && next), inside: !!(prev && next && inside(prev) && inside(next)), prevDim: prev && prev.classList.contains('dim'), nextDim: next && next.classList.contains('dim') }; }""")
    check(vp, 'story gallery: no ←/→ under the image, dots on one row', g['arrowsBelow'] == 0 and g['rows'] == 1, json.dumps(g))
    check(vp, 'story gallery: chevrons inside image, left dimmed on panel 1', g['chevrons'] and g['inside'] and g['prevDim'] and not g['nextDim'], json.dumps(g))
    page.click('.story-fig .sg-next'); page.wait_for_timeout(150)
    p2 = page.evaluate("() => ({ pg: document.querySelector('#story-root .pg').textContent, prevDim: document.querySelector('.sg-prev').classList.contains('dim') })")
    check(vp, 'story gallery: right chevron advances', p2['pg'].startswith('2 ') and not p2['prevDim'], json.dumps(p2))
    page.click('.story-fig .sg-prev'); page.wait_for_timeout(150)
    check(vp, 'story gallery: left chevron goes back', page.evaluate("() => document.querySelector('#story-root .pg').textContent").startswith('1 '))
    box = page.locator('.story-fig').bounding_box(); cx, cy = box['x'] + box['width'] / 2, box['y'] + box['height'] / 2
    def drag(dx, dy):
        page.mouse.move(cx, cy); page.mouse.down(); page.mouse.move(cx + dx, cy + dy, steps=8); page.mouse.up(); page.wait_for_timeout(150)
        return page.evaluate("() => document.querySelector('#story-root .pg').textContent")
    r1 = drag(-120, 6); r2 = drag(120, -6); r3 = drag(-30, 0); r4 = drag(-60, 70)
    check(vp, 'story gallery: swipe left advances, swipe right goes back, short/vertical drags ignored', r1.startswith('2 ') and r2.startswith('1 ') and r3.startswith('1 ') and r4.startswith('1 '), str([r1, r2, r3, r4]))
    goto(page, 'deck/index.html')
    nc = page.evaluate("() => document.querySelectorAll('.lc-card').length"); check(vp, '17 LIFE CODE cards', nc == 17, str(nc))
    ni = page.evaluate("async () => 0")
    page.evaluate("() => { KIA.scmode('deep'); }"); page.reload(); page.wait_for_timeout(500)
    stage_gates(vp, page, 'deck-deep', w, h)
    ov = page.evaluate(OVERFLOW_JS); check(vp, 'DEEP CODE: no horizontal overflow', not ov, str(ov[:2]))
    check(vp, 'DEEP CODE present', page.evaluate("() => document.querySelectorAll('.lc-deep').length") > 0)
    goto(page, 'chapters/ch1/ride.html')
    ni = page.evaluate("() => KIA_RIDE_DATA.items.length"); check(vp, '30 MIRA ASKS items', ni == 30, str(ni))
    ran = page.evaluate("""() => { const ids = KIA_RIDE_DATA.items.map(i => i.id); let okn = 0; for (const it of KIA_RIDE_DATA.items) { KIA_RIDE.start(it.tier, 7, [it.id]); KIA_RIDE.plug(); const s = KIA_RIDE.state(); if (s.done && s.credits[0] === 1) okn++; } return okn; }""")
    check(vp, 'all 30 MIRA ASKS items play to full credit', ran == 30, str(ran))
    goto(page, 'index.html')
    for d in ('slides', 'files', 'notes'):
        page.click('[data-drawer=%s]' % d); page.wait_for_selector('.sh-pop'); stage_gates(vp, page, 'drawer-' + d, w, h)
        tg = page.evaluate(TARGET_JS); check(vp, 'drawer-%s touch>=44' % d, not tg, '; '.join(tg[:4]))
        page.keyboard.press('Escape'); check(vp, 'drawer-%s Esc closes' % d, not page.query_selector('.sh-pop'))
    page.click('[data-drawer=notes]'); page.fill('#p-name', 'Robin'); page.click('.name-form button'); page.wait_for_load_state('load'); page.wait_for_timeout(300)
    check(vp, 'player name: drawer updates', "Robin" in page.inner_text('#hub-drawers'))
    goto(page, 'chapters/ch1/f1/index.html#story'); check(vp, 'player name: story dialogue', 'ROBIN' in page.inner_text('.story-cap').upper())
    goto(page, 'chapters/ch1/f1/index.html#field'); page.click('#field .unit'); check(vp, 'Measures pop-up with CLOSE', page.evaluate("() => /CLOSE/.test((document.querySelector('.sh-pop [data-x]') || {}).textContent || '')"))
    stage_gates(vp, page, 'measure-pop', w, h); page.click('.sh-pop [data-x]')
    check(vp, 'fit: console/page errors', not watch.console and not watch.errors, str((watch.console + watch.errors)[:3]))
    check(vp, 'fit: 0 external requests', not watch.external, str(watch.external[:3]))
    ctx.close()

def offline(vp, browser, w, h, touch, shotdir):
    ctx = new_ctx(browser, w, h, touch, mode='demo', sw='allow'); page = ctx.new_page(); watch = Watch(page); guard(ctx, watch)
    goto(page, 'chapters/ch1/f1/index.html#code')
    page.evaluate("() => navigator.serviceWorker.ready")
    n = page.evaluate(r"""async () => { const want = (await (await fetch('../../../sw.js')).text()).match(/const PRE = (\[[\s\S]*?\]);/)[1]; const pre = JSON.parse(want);
        for (let i = 0; i < 80; i++) { const ks = await caches.has('%s') ? await (await caches.open('%s')).keys() : []; if (ks.length >= pre.length) return [ks.length, pre.length]; await new Promise(r => setTimeout(r, 250)); }
        const ks = await (await caches.open('%s')).keys(); return [ks.length, pre.length]; }""".replace('%s', CACHE))
    check(vp, 'offline: SW precached every PRE entry', n[0] >= n[1], 'cached %d / PRE %d' % tuple(n))
    page.reload(wait_until='load')  # now controlled by the SW
    ctx.set_offline(True); watch.reset()
    page.reload(wait_until='load'); page.evaluate("t => KIACH.show(t, true)", 'code'); page.wait_for_timeout(300)
    r = page.evaluate("""async () => { await document.fonts.ready; const faces = [...document.fonts].filter(f => f.family.replace(/["']/g, '') === 'KaTeX_Main');
        return { check: document.fonts.check('1em KaTeX_Main'), loaded: faces.filter(f => f.status === 'loaded').length, katex: document.querySelectorAll('.katex').length, err: document.querySelectorAll('.katex-error').length, ctl: !!navigator.serviceWorker.controller }; }""")
    check(vp, 'offline reload: KaTeX_Main font', r['check'] and r['loaded'] >= 1 and r['ctl'], json.dumps(r))
    check(vp, 'offline reload: KaTeX renders, 0 errors', r['katex'] > 0 and r['err'] == 0, json.dumps(r))
    for u in ('index.html', 'chapters/ch1/ride.html'):
        page.goto(BASE + u, wait_until='load'); page.wait_for_timeout(200)
        broken = page.evaluate(IMG_JS); check(vp, 'offline %s loads' % u, not broken and page.evaluate("document.body.innerText.length") > 50, str(broken[:3]))
    page.screenshot(path=os.path.join(shotdir, 'offline-ride.png'))
    check(vp, 'offline: page errors', not watch.errors, str(watch.errors[:3]))
    ctx.close()

def static_checks():
    import hashlib
    ph = json.load(open(os.path.join(ROOT, 'tools', 'placeholder-hashes.json')))
    still = [rel for rel, hsh in ph.items() if os.path.exists(os.path.join(ROOT, 'assets', 'art', rel)) and hashlib.sha256(open(os.path.join(ROOT, 'assets', 'art', rel), 'rb').read()).hexdigest() == hsh]
    check('static', 'no placeholder art shipped', not still, str(still[:5]))
    sw = open(os.path.join(ROOT, 'sw.js'), encoding='utf-8').read()
    pre = json.loads(re.search(r'const PRE = (\[.*?\]);', sw, re.S).group(1))
    miss = [x for x in pre if x != './' and not os.path.exists(os.path.join(ROOT, x[2:]))]
    check('static', 'sw.js PRE paths all exist (%d)' % len(pre), not miss, str(miss[:5]))
    check('static', "sw.js CACHE '%s' + KIA_BUILD '%s' + media skip" % (CACHE, BUILD), CACHE == 'kia-v2-23' and BUILD == 'v2.23' and '/video/' in sw and '/audio/' in sw)
    check('static', 'local fonts precached', sum(1 for x in pre if x.startswith('./assets/fonts/')) == 5)
    leak = [x for x in pre if x.endswith(('.js', '.html')) and 'Avram' in open(os.path.join(ROOT, x[2:] if x != './' else 'index.html'), encoding='utf-8').read()]
    check('static', 'no hardcoded name in shipped files', not leak, str(leak))
    check('static', 'handover/ is not precached (no sw.js PRE entry, no html inside)', not [x for x in pre if x.startswith('./handover')] and not [f for d, ds, fs in os.walk(os.path.join(ROOT, 'handover')) for f in fs if f.endswith('.html')])
    import subprocess
    sc = subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'secret_scan.py')], capture_output=True, text=True)
    check('static', 'secret + personal-detail + banned-copy scan clean', sc.returncode == 0, sc.stdout[-300:])
    adm = open(os.path.join(ROOT, 'assets', 'js', 'admin.js'), encoding='utf-8').read()
    dh = re.search(r"var DEMO_HASH = '([0-9a-f]{64})'", adm)
    check('static', 'demo passcode hash is set (not the v1 placeholder) and stored as SHA-256 only', dh and dh.group(1) != 'd88896ddd7be84f850a575351ec2a870e88c936e8a6199897a1fb53da00d27b8')
    ah = re.search(r"var ADMIN_HASH = '([0-9a-f]{64})'", adm)
    check('static', 'both mode hashes identical', ah and dh and ah.group(1) == dh.group(1))

def demo_passcode(browser):
    import hashlib, os
    vp = 'demo-unlock'
    pw = os.environ.get('KIA_DEMO_PW')
    adm = open(os.path.join(ROOT, 'assets', 'js', 'admin.js'), encoding='utf-8').read()
    stored = re.search(r"var DEMO_HASH = '([0-9a-f]{64})'", adm).group(1)
    if pw:
        check(vp, 'stored demo hash equals sha256 of the chosen passcode (trimmed, lowercase)', hashlib.sha256(pw.strip().lower().encode()).hexdigest() == stored)
    ctx = browser.new_context(viewport={'width': 1180, 'height': 820}, service_workers='block'); page = ctx.new_page(); watch = Watch(page); guard(ctx, watch)
    goto(page, 'index.html')
    def attempt(text):
        page.click('.c-test'); page.wait_for_selector('#kia-pass')
        page.fill('#kia-pass', text); page.click('.pass-box button[type=submit]'); page.wait_for_timeout(400)
        return page.evaluate("() => ({ mode: sessionStorage.getItem('kia.mode'), banner: !!document.querySelector('#kia-banner'), on: (document.querySelector('.sh-ctrl .c-test') || {}).textContent === 'DEMO ON', msg: (document.querySelector('.pass-msg') || {}).textContent || '' })")
    r = attempt('definitely-wrong'); check(vp, 'wrong demo passcode rejected', not r['banner'] and not r['on'] and r['mode'] != 'demo', str(r))
    page.evaluate("() => { localStorage.removeItem('kia.lock'); document.querySelectorAll('.kia-modal').forEach(m => m.remove()); }")
    if pw:
        r = attempt('  ' + pw.strip().upper() + ' '); page.wait_for_timeout(300)
        check(vp, 'chosen demo passcode unlocks DEMO MODE (case/space tolerant) and top bar shows DEMO ON, no banner', r['mode'] == 'demo' and r['on'] and not r['banner'], str(r))
        page.evaluate("() => { sessionStorage.removeItem('kia.mode'); }")
        goto(page, 'index.html?demo=' + pw.strip())
        check(vp, '?demo= magic link unlocks DEMO MODE', page.evaluate("() => sessionStorage.getItem('kia.mode')") == 'demo')
    else:
        print('    KIA_DEMO_PW not set: unlock-by-value skipped; static hash check only')
    check(vp, 'demo unlock: console/page errors', not watch.console and not watch.errors, str((watch.console + watch.errors)[:3]))
    ctx.close()


def ch2_checks(vp, browser, w, h, touch, shotdir):
    """v2.5: Chapter II progression, Wet Labs, Field Trials, Margin Notes, Mutation Log, MIRA ASKS ladder, hub unlock."""
    # locked for a fresh student
    ctx = new_ctx(browser, w, h, touch); page = ctx.new_page(); watch = Watch(page); guard(ctx, watch)
    goto(page, 'chapters/ch2/g1/index.html#toy'); page.wait_for_timeout(200)
    sealed = page.evaluate("() => document.body.innerText")
    check(vp, 'ch2 II.1 sealed for a fresh student', 'sealed' in sealed.lower(), sealed[:80].replace('\n', ' '))
    st = page.evaluate("() => ({ open: KIA.chapter2Open(), g1: KIA.lessonOpen('g1') })")
    check(vp, 'ch2 locked before Chapter I is done', not st['open'] and not st['g1'], json.dumps(st))
    goto(page, 'index.html'); page.wait_for_timeout(300)
    hub = page.evaluate("() => document.querySelector('#hub-detail') ? document.querySelector('#hub-detail').innerText : document.body.innerText")
    check(vp, 'hub: Chapter II not playable before Chapter I', 'The Strange Liquid' not in hub, hub[:100].replace('\n', ' '))
    ctx.close()
    # demo: everything open
    ctx = new_ctx(browser, w, h, touch, mode='demo'); page = ctx.new_page(); watch = Watch(page); guard(ctx, watch)
    for g, n in (('g1', 1), ('g2', 2), ('g3', 3), ('g4', 4)):
        goto(page, 'chapters/ch2/%s/index.html#toy' % g); page.evaluate("() => KIACH.show('toy', true)"); page.wait_for_timeout(200)
        hook = 'KIA_TOY_II%d' % n
        ms = page.evaluate("() => KIA_QZ.toy.missions.map(m => m.id)")
        for m in ms: page.evaluate("([h, m]) => window[h].solve(m)", [hook, m])
        win = page.evaluate("(g) => ({ done: KIA.lessonDone(g), stars: KIA.les(g).toy.stars, win: !!document.querySelector('.win-card:not([hidden])') })", g)
        check(vp, '%s wet lab win (%s)' % (g, ','.join(ms)), win['done'] and win['stars'] >= 1 and win['win'], json.dumps(win))
        page.evaluate("() => KIACH.show('field', true)")
        page.evaluate("n => window['KIA_FIELD_II' + n].solve()", n)
        fs = page.evaluate("(g) => KIA.les(g).field.stars", g)
        check(vp, '%s field trial solve' % g, fs == 3, 'saved=%s' % fs)
        page.evaluate("() => KIACH.show('notes', true)"); page.wait_for_timeout(150)
        nt = page.evaluate("() => (document.querySelector('#notes') || document.body).innerText")
        check(vp, '%s margin notes: discovery story + margin notes' % g, 'MARGIN' in nt.upper() and len(nt) > 400, nt[:80].replace('\n', ' '))
        page.evaluate("() => KIACH.show('log', true)"); page.wait_for_timeout(150)
        lg = page.evaluate("() => document.querySelector('#log-root').innerText")
        check(vp, '%s mutation log unlocked' % g, 'ONLINE' in lg.upper(), lg[:80].replace('\n', ' '))
        page.evaluate("() => KIACH.show('code', true)"); page.wait_for_timeout(150)
        cd = page.evaluate("() => document.querySelectorAll('.katex-error').length")
        check(vp, '%s life code renders' % g, cd == 0)
    # hub shows chapter II in demo
    goto(page, 'index.html'); page.wait_for_timeout(400)
    rows = page.evaluate("() => [...document.querySelectorAll('.ch-row')].map(b => b.innerText.replace(/\\n/g, ' '))")
    if len(rows) > 1:
        page.evaluate("() => document.querySelectorAll('.ch-row')[1].click()"); page.wait_for_timeout(300)
    hub = page.evaluate("() => ({ txt: document.body.innerText, imgs: [...document.querySelectorAll('#hub-detail img')].map(i => i.getAttribute('src')), shifts: document.querySelectorAll('#hub-detail .shift-card').length })")
    check(vp, 'hub demo: Chapter II selected with hero + 4 shift thumbnails', hub['shifts'] == 4 and any('ch02-open' in (x or '') or 'ch02-close' in (x or '') for x in hub['imgs']) and sum(1 for x in hub['imgs'] if 'ch02-s' in (x or '')) == 4, json.dumps(hub)[:300])
    # MIRA ASKS chapter II
    # Deep Vent cloak is a student-progression rule (Demo Mode opens every tier), so check it as a student who finished Chapter II
    sctx = new_ctx(browser, w, h, touch); sp = sctx.new_page(); sw_ = Watch(sp); guard(sctx, sw_)
    goto(sp, 'index.html')
    sp.evaluate("() => { const s = KIA.state; ['f1','f2','f3','g1','g2','g3','g4'].forEach(g => { s.les[g].done = 1; }); KIA.save(); }")
    goto(sp, 'chapters/ch2/ride.html'); sp.wait_for_timeout(300)
    vt0 = sp.evaluate("() => { const b = document.querySelector('.tier-btn[data-tier=vent]'); return { txt: b.innerText, locked: b.classList.contains('locked') }; }")
    check(vp, 'ch2 Deep Vent cloaked before Savanna Deck is passed', vt0['locked'] and 'CLOAKED' in vt0['txt'] and 'Deep Vent' not in vt0['txt'], json.dumps(vt0))
    sp.evaluate("() => { KIA.state.ride2.savanna.cleared = 1; KIA.save(); }")
    goto(sp, 'chapters/ch2/ride.html'); sp.wait_for_timeout(300)
    vt1 = sp.evaluate("() => { const b = document.querySelector('.tier-btn[data-tier=vent]'); return { txt: b.innerText, locked: b.classList.contains('locked') }; }")
    check(vp, 'ch2 Deep Vent unlocked right after passing Savanna Deck (student)', not vt1['locked'] and 'Deep Vent' in vt1['txt'], json.dumps(vt1))
    check(vp, 'ch2 student ride: console/page errors', not sw_.console and not sw_.errors, str((sw_.console + sw_.errors)[:3]))
    sctx.close()
    goto(page, 'chapters/ch2/ride.html'); page.wait_for_timeout(300)
    tiers = page.evaluate("() => [...document.querySelectorAll('.tier-btn')].map(b => [b.getAttribute('data-tier'), b.classList.contains('locked'), b.innerText.replace(/\\n/g, ' ')])")
    check(vp, 'ch2 MIRA ASKS: 4 zones listed', len(tiers) == 4, json.dumps(tiers)[:300])
    def run_tier(tier, good=True):
        goto(page, 'chapters/ch2/ride.html')
        page.click('.tier-btn[data-tier=%s]' % tier)
        page.click('[data-begin]')
        page.wait_for_selector('.splash', timeout=3000); page.click('.splash .sp-skip'); page.wait_for_timeout(200)
        page.wait_for_function("() => KIA_RIDE.state() && !KIA_RIDE.state().over", timeout=5000)
        for _ in range(12):
            st = page.evaluate("() => KIA_RIDE.state()")
            if st['over']: break
            page.evaluate("g => g ? KIA_RIDE.plug() : KIA_RIDE.wrong()", good)
            page.wait_for_function("() => KIA_RIDE.state().done", timeout=8000)
            page.evaluate("() => KIA_RIDE.next()"); page.wait_for_timeout(60)
        return page.evaluate("() => { const r = document.querySelector('.ride-results'); return r ? r.innerText : ''; }")
    res = run_tier('tide', good=False)
    check(vp, 'ch2 tide fail run -> NOT TODAY', 'NOT TODAY' in res, res[:60].replace('\n', ' '))
    for tier in ('tide', 'reef', 'savanna'):
        res = run_tier(tier)
        check(vp, 'ch2 %s cleared' % tier, 'CLEARED' in res, res[:80].replace('\n', ' '))
        if tier == 'savanna': check(vp, 'ch2 savanna certifies STABLE', 'STABLE' in res, res[:120].replace('\n', ' '))
    goto(page, 'chapters/ch2/ride.html')
    vt = page.evaluate("() => { const b = document.querySelector('.tier-btn[data-tier=vent]'); return { txt: b.innerText, locked: b.classList.contains('locked') }; }")
    check(vp, 'ch2 Deep Vent unlocked after passing Savanna Deck', not vt['locked'] and 'Deep Vent' in vt['txt'], json.dumps(vt))
    res = run_tier('vent')
    check(vp, 'ch2 vent cleared', 'CLEARED' in res, res[:80].replace('\n', ' '))
    sep = page.evaluate("() => ({ r1: KIA.state.ride && KIA.state.ride.vent, r2: KIA.state.ride2 })")
    check(vp, 'ch2 MIRA ASKS progress stored apart from Chapter I', bool(sep['r2']), json.dumps(sep)[:200])
    check(vp, 'ch2 checks: console/page errors', not watch.console and not watch.errors, str((watch.console + watch.errors)[:3]))
    ctx.close()


def ch3_checks(vp, browser, w, h, touch, shotdir):
    """v2.8: Chapter III progression, Wet Labs, Field Trials, Margin Notes, Mutation Log, MIRA ASKS ladder, hub unlock."""
    ctx = new_ctx(browser, w, h, touch); page = ctx.new_page(); watch = Watch(page); guard(ctx, watch)
    goto(page, 'chapters/ch3/h1/index.html#toy'); page.wait_for_timeout(200)
    sealed = page.evaluate("() => document.body.innerText")
    check(vp, 'ch3 III.1 sealed for a fresh student', 'sealed' in sealed.lower(), sealed[:80].replace('\n', ' '))
    st = page.evaluate("() => ({ open: KIA.chapter3Open(), h1: KIA.lessonOpen('h1') })")
    check(vp, 'ch3 locked before Chapter II is done', not st['open'] and not st['h1'], json.dumps(st))
    ctx.close()
    ctx = new_ctx(browser, w, h, touch, mode='demo'); page = ctx.new_page(); watch = Watch(page); guard(ctx, watch)
    for h_id, n in (('h1', 1), ('h2', 2), ('h3', 3), ('h4', 4)):
        goto(page, 'chapters/ch3/%s/index.html#toy' % h_id); page.evaluate("() => KIACH.show('toy', true)"); page.wait_for_timeout(200)
        hook = 'KIA_TOY_III%d' % n
        ms = page.evaluate("() => KIA_QZ.toy.missions.map(m => m.id)")
        for m in ms: page.evaluate("([h, m]) => window[h].solve(m)", [hook, m])
        win = page.evaluate("(id) => ({ done: KIA.lessonDone(id), stars: KIA.les(id).toy.stars, win: !!document.querySelector('.win-card:not([hidden])') })", h_id)
        check(vp, '%s wet lab win (%s)' % (h_id, ','.join(ms)), win['done'] and win['stars'] >= 1 and win['win'], json.dumps(win))
        page.evaluate("() => KIACH.show('field', true)")
        page.evaluate("n => window['KIA_FIELD_III' + n].solve()", n)
        fs = page.evaluate("(id) => KIA.les(id).field.stars", h_id)
        check(vp, '%s field trial solve' % h_id, fs == 3, 'saved=%s' % fs)
        page.evaluate("() => KIACH.show('notes', true)"); page.wait_for_timeout(150)
        nt = page.evaluate("() => (document.querySelector('#notes') || document.body).innerText")
        check(vp, '%s margin notes: discovery story + margin notes' % h_id, 'MARGIN' in nt.upper() and len(nt) > 350, nt[:80].replace('\n', ' '))
        page.evaluate("() => KIACH.show('log', true)"); page.wait_for_timeout(150)
        lg = page.evaluate("() => document.querySelector('#log-root').innerText")
        check(vp, '%s mutation log unlocked' % h_id, 'ONLINE' in lg.upper(), lg[:80].replace('\n', ' '))
        page.evaluate("() => KIACH.show('code', true)"); page.wait_for_timeout(150)
        cd = page.evaluate("() => document.querySelectorAll('.katex-error').length")
        check(vp, '%s life code renders' % h_id, cd == 0)
    goto(page, 'index.html'); page.wait_for_timeout(400)
    rows = page.evaluate("() => [...document.querySelectorAll('.ch-row')].map(b => b.innerText)")
    if len(rows) > 2:
        page.evaluate("() => document.querySelectorAll('.ch-row')[2].click()"); page.wait_for_timeout(300)
    hub = page.evaluate("() => ({ txt: document.body.innerText, imgs: [...document.querySelectorAll('#hub-detail img')].map(i => i.getAttribute('src')), shifts: document.querySelectorAll('#hub-detail .shift-card').length })")
    check(vp, 'hub demo: Chapter III selected with hero + 4 shift thumbnails', hub['shifts'] == 4 and any('ch03-open' in (x or '') or 'ch03-close' in (x or '') for x in hub['imgs']) and sum(1 for x in hub['imgs'] if 'ch03-s' in (x or '')) == 4, json.dumps(hub)[:300])
    sctx = new_ctx(browser, w, h, touch); sp = sctx.new_page(); sw_ = Watch(sp); guard(sctx, sw_)
    goto(sp, 'index.html')
    sp.evaluate("() => { const s = KIA.state; ['f1','f2','f3','g1','g2','g3','g4','h1','h2','h3','h4'].forEach(id => { s.les[id].done = 1; }); KIA.save(); }")
    goto(sp, 'chapters/ch3/ride.html'); sp.wait_for_timeout(300)
    vt0 = sp.evaluate("() => { const b = document.querySelector('.tier-btn[data-tier=vent]'); return { txt: b.innerText, locked: b.classList.contains('locked') }; }")
    check(vp, 'ch3 Deep Vent cloaked before Savanna Deck is passed', vt0['locked'] and 'CLOAKED' in vt0['txt'] and 'Deep Vent' not in vt0['txt'], json.dumps(vt0))
    sp.evaluate("() => { KIA.state.ride3.savanna.cleared = 1; KIA.save(); }")
    goto(sp, 'chapters/ch3/ride.html'); sp.wait_for_timeout(300)
    vt1 = sp.evaluate("() => { const b = document.querySelector('.tier-btn[data-tier=vent]'); return { txt: b.innerText, locked: b.classList.contains('locked') }; }")
    check(vp, 'ch3 Deep Vent unlocked right after passing Savanna Deck (student)', not vt1['locked'] and 'Deep Vent' in vt1['txt'], json.dumps(vt1))
    check(vp, 'ch3 student ride: console/page errors', not sw_.console and not sw_.errors, str((sw_.console + sw_.errors)[:3]))
    sctx.close()
    goto(page, 'chapters/ch3/ride.html'); page.wait_for_timeout(300)
    def run_tier(tier, good=True):
        goto(page, 'chapters/ch3/ride.html')
        page.click('.tier-btn[data-tier=%s]' % tier)
        page.click('[data-begin]')
        page.wait_for_selector('.splash', timeout=3000); page.click('.splash .sp-skip'); page.wait_for_timeout(200)
        page.wait_for_function("() => KIA_RIDE.state() && !KIA_RIDE.state().over", timeout=5000)
        for _ in range(12):
            st = page.evaluate("() => KIA_RIDE.state()")
            if st['over']: break
            page.evaluate("g => g ? KIA_RIDE.plug() : KIA_RIDE.wrong()", good)
            page.wait_for_function("() => KIA_RIDE.state().done", timeout=8000)
            page.evaluate("() => KIA_RIDE.next()"); page.wait_for_timeout(60)
        return page.evaluate("() => { const r = document.querySelector('.ride-results'); return r ? r.innerText : ''; }")
    res = run_tier('tide', good=False)
    check(vp, 'ch3 tide fail run -> NOT TODAY', 'NOT TODAY' in res, res[:60].replace('\n', ' '))
    for tier in ('tide', 'reef', 'savanna', 'vent'):
        res = run_tier(tier)
        check(vp, 'ch3 %s cleared' % tier, 'CLEARED' in res, res[:80].replace('\n', ' '))
        if tier == 'savanna': check(vp, 'ch3 savanna certifies STABLE', 'STABLE' in res, res[:120].replace('\n', ' '))
    check(vp, 'ch3 checks: console/page errors', not watch.console and not watch.errors, str((watch.console + watch.errors)[:3]))
    ctx.close()

def main():
    t0 = time.time()
    static_checks()
    with sync_playwright() as p:
        browser = p.chromium.launch()
        for vp, w, h, touch in VIEWPORTS:
            print('== viewport %s%s' % (vp, ' (touch)' if touch else ''))
            shotdir = os.path.join(SHOTS, vp); os.makedirs(shotdir, exist_ok=True)
            ctx = new_ctx(browser, w, h, touch); page = ctx.new_page(); watch = Watch(page); guard(ctx, watch)
            for name, url in PAGES: page_checks(vp, page, watch, name, url, shotdir)
            goto(page, 'archive/index.html'); recs = page.evaluate("() => (window.KIA_RECORDS || []).map(r => r.id)")
            ctx.close()
            ctx = new_ctx(browser, w, h, touch, mode='demo'); page = ctx.new_page(); watch2 = Watch(page); guard(ctx, watch2)
            for nm, u in (('demo-deck', 'deck/index.html?from=hub'), ('demo-f1-code', 'chapters/ch1/f1/index.html#code'), ('demo-f2-code', 'chapters/ch1/f2/index.html#code'), ('demo-f3-code', 'chapters/ch1/f3/index.html#code'), ('demo-f3-log', 'chapters/ch1/f3/index.html#log'), ('demo-ch1', 'chapters/ch1/index.html'), ('demo-hub', 'index.html')):
                page_checks(vp, page, watch2, nm, u, shotdir)
            for g in ('g1', 'g2', 'g3', 'g4'):
                for t in ('story', 'toy', 'code', 'field', 'notes', 'log'):
                    page_checks(vp, page, watch2, 'demo-%s-%s' % (g, t), 'chapters/ch2/%s/index.html#%s' % (g, t), shotdir)
            for nm, u in (('demo-ch2', 'chapters/ch2/index.html?from=hub'), ('demo-ride-ch2', 'chapters/ch2/ride.html?from=hub'), ('demo-ch3', 'chapters/ch3/index.html?from=hub'), ('demo-ride-ch3', 'chapters/ch3/ride.html?from=hub'), ('demo-ch4', 'chapters/ch4/index.html?from=hub'), ('demo-ride-ch4', 'chapters/ch4/ride.html?from=hub'), ('demo-ch5', 'chapters/ch5/index.html?from=hub'), ('demo-ride-ch5', 'chapters/ch5/ride.html?from=hub'), ('demo-ch6', 'chapters/ch6/index.html?from=hub'), ('demo-ride-ch6', 'chapters/ch6/ride.html?from=hub'), ('demo-ch7', 'chapters/ch7/index.html?from=hub'), ('demo-ride-ch7', 'chapters/ch7/ride.html?from=hub'), ('demo-ch8', 'chapters/ch8/index.html?from=hub'), ('demo-ride-ch8', 'chapters/ch8/ride.html?from=hub'), ('demo-ch9', 'chapters/ch9/index.html?from=hub'), ('demo-ride-ch9', 'chapters/ch9/ride.html?from=hub'), ('demo-ch10', 'chapters/ch10/index.html?from=hub'), ('demo-ride-ch10', 'chapters/ch10/ride.html?from=hub'), ('demo-ch11', 'chapters/ch11/index.html?from=hub'), ('demo-ride-ch11', 'chapters/ch11/ride.html?from=hub'), ('demo-ch12', 'chapters/ch12/index.html?from=hub'), ('demo-ride-ch12', 'chapters/ch12/ride.html?from=hub'), ('demo-ch13', 'chapters/ch13/index.html?from=hub'), ('demo-ride-ch13', 'chapters/ch13/ride.html?from=hub'), ('demo-fin', 'chapters/fin/index.html?from=hub'), ('demo-ride-fin', 'chapters/fin/ride.html?from=hub')):
                page_checks(vp, page, watch2, nm, u, shotdir)
            for h_id in ('h1', 'h2', 'h3', 'h4'):
                for t in ('story', 'toy', 'code', 'field', 'notes', 'log'):
                    page_checks(vp, page, watch2, 'demo-%s-%s' % (h_id, t), 'chapters/ch3/%s/index.html#%s' % (h_id, t), shotdir)
            for i_id in ('i1', 'i2', 'i3', 'i4'):
                for t in ('story', 'toy', 'code', 'field', 'notes', 'log'):
                    page_checks(vp, page, watch2, 'demo-%s-%s' % (i_id, t), 'chapters/ch4/%s/index.html#%s' % (i_id, t), shotdir)
            for j_id in ('j1', 'j2', 'j3', 'j4'):
                for t in ('story', 'toy', 'code', 'field', 'notes', 'log'):
                    page_checks(vp, page, watch2, 'demo-%s-%s' % (j_id, t), 'chapters/ch5/%s/index.html#%s' % (j_id, t), shotdir)
            for k_id in ('k1', 'k2', 'k3'):
                for t in ('story', 'toy', 'code', 'field', 'notes', 'log'):
                    page_checks(vp, page, watch2, 'demo-%s-%s' % (k_id, t), 'chapters/ch6/%s/index.html#%s' % (k_id, t), shotdir)
            for l_id in ('l1', 'l2', 'l3', 'l4'):
                for t in ('story', 'toy', 'code', 'field', 'notes', 'log'):
                    page_checks(vp, page, watch2, 'demo-%s-%s' % (l_id, t), 'chapters/ch7/%s/index.html#%s' % (l_id, t), shotdir)
            for m_id in ('m1', 'm2', 'm3'):
                for t in ('story', 'toy', 'code', 'field', 'notes', 'log'):
                    page_checks(vp, page, watch2, 'demo-%s-%s' % (m_id, t), 'chapters/ch8/%s/index.html#%s' % (m_id, t), shotdir)
            for n_id in ('n1', 'n2', 'n3', 'n4'):
                for t in ('story', 'toy', 'code', 'field', 'notes', 'log'):
                    page_checks(vp, page, watch2, 'demo-%s-%s' % (n_id, t), 'chapters/ch9/%s/index.html#%s' % (n_id, t), shotdir)
            for o_id in ('o1', 'o2', 'o3', 'o4'):
                for t in ('story', 'toy', 'code', 'field', 'notes', 'log'):
                    page_checks(vp, page, watch2, 'demo-%s-%s' % (o_id, t), 'chapters/ch10/%s/index.html#%s' % (o_id, t), shotdir)
            for p_id in ('p1', 'p2', 'p3', 'p4'):
                for t in ('story', 'toy', 'code', 'field', 'notes', 'log'):
                    page_checks(vp, page, watch2, 'demo-%s-%s' % (p_id, t), 'chapters/ch11/%s/index.html#%s' % (p_id, t), shotdir)
            for q_id in ('q1', 'q2', 'q3', 'q4'):
                for t in ('story', 'toy', 'code', 'field', 'notes', 'log'):
                    page_checks(vp, page, watch2, 'demo-%s-%s' % (q_id, t), 'chapters/ch12/%s/index.html#%s' % (q_id, t), shotdir)
            for r_id in ('r1', 'r2', 'r3'):
                for t in ('story', 'toy', 'code', 'field', 'notes', 'log'):
                    page_checks(vp, page, watch2, 'demo-%s-%s' % (r_id, t), 'chapters/ch13/%s/index.html#%s' % (r_id, t), shotdir)
            for s_id in ('s1', 's2', 's3', 's4'):
                for t in ('story', 'toy', 'code', 'field', 'notes', 'log'):
                    page_checks(vp, page, watch2, 'demo-%s-%s' % (s_id, t), 'chapters/fin/%s/index.html#%s' % (s_id, t), shotdir)
            for rid in recs: page_checks(vp, page, watch2, 'record-' + rid, 'archive/record.html?id=%s&from=archive' % rid, shotdir)
            check(vp, 'specimen records present', len(recs) >= 3, str(recs))
            ctx.close()
            check(vp, 'pages: 0 external requests', not watch.external and not watch2.external, str((watch.external + watch2.external)[:3]))
            functional(vp, browser, w, h, touch, shotdir)
            fit_checks(vp, browser, w, h, touch, shotdir)
            overlay_clip_checks(vp, browser, w, h, touch)
            wetlab_checks(vp, browser, w, h, touch)
            offline(vp, browser, w, h, touch, shotdir)
            ch2_checks(vp, browser, w, h, touch, shotdir)
            ch3_checks(vp, browser, w, h, touch, shotdir)
        demo_passcode(browser)
        browser.close()
    srv.shutdown()
    by = {}
    for vp, name, ok, d in RESULTS: by.setdefault(vp, [0, 0]); by[vp][0 if ok else 1] += 1
    print('\nSUMMARY (%.0fs)' % (time.time() - t0))
    for vp, (okn, bad) in by.items(): print('  %-9s %d passed, %d failed' % (vp, okn, bad))
    print('MIN RENDERED FONT px: ' + json.dumps(MINS))
    tot_bad = sum(b for _, b in by.values())
    print('RESULT: %s (%d checks, %d failed)' % ('PASS' if not tot_bad else 'FAIL', len(RESULTS), tot_bad))
    with open(os.path.join(SHOTS, 'test_v2-report.txt'), 'w') as f:
        for r in RESULTS: f.write('%s\t%s\t%s\t%s\n' % (r[0], 'PASS' if r[2] else 'FAIL', r[1], r[3]))
    sys.exit(0 if not tot_bad else 1)

main()
