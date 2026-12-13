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
VIEWPORTS = [('1024x768', 1024, 768, False), ('1180x820', 1180, 820, False), ('768x1024', 768, 1024, True), ('1440x900', 1440, 900, False)]
FIT_EXTRA = [('1180x740', 1180, 740, True), ('1024x690', 1024, 690, True)]  # iPad landscape with Safari chrome
if args.quick: VIEWPORTS = VIEWPORTS[:1]; FIT_EXTRA = FIT_EXTRA[:1]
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

def page_checks(vp, page, watch, name, url, shotdir):
    watch.reset(); goto(page, url)
    if '#' in url and '/f' in url:
        tab = url.split('#')[1]; page.evaluate("t => window.KIACH && KIACH.show(t, true)", tab); page.wait_for_timeout(250)
    broken = page.evaluate(IMG_JS)
    check(vp, name + ': images', not broken, str(broken[:5]))
    ov = page.evaluate(OVERFLOW_JS)
    check(vp, name + ': overflow', not ov, json.dumps(ov[:4]))
    tg = page.evaluate(TARGET_JS)
    check(vp, name + ': touch>=44', not tg, '; '.join(tg[:5]))
    noico = page.evaluate("() => [...document.querySelectorAll('.ltabs a, .apptabs a, .hub-buttons .btn')].filter(a => !a.querySelector('svg')).map(a => a.textContent.trim().slice(0, 20))")
    check(vp, name + ': tab icons', not noico, str(noico[:5]))
    if not name.startswith(('hub', 'demo-hub', 'f1-', 'f2-', 'f3-', 'demo-f')):
        check(vp, name + ': app tab row with icons', page.evaluate("() => document.querySelectorAll('.apptabs a svg').length") >= 6)
    lowc = page.evaluate(CONTRAST_JS)
    check(vp, name + ': contrast AA spot-check', not lowc, '; '.join(lowc[:4]))
    ke = page.evaluate("document.querySelectorAll('.katex-error').length")
    check(vp, name + ': 0 katex-error', ke == 0, str(ke))
    if name.startswith('demo-') and (name.endswith('-code') or name.endswith('deck')):
        kn = page.evaluate("document.querySelectorAll('.katex').length")
        check(vp, name + ': katex rendered', kn > 0, 'katex nodes=%d' % kn)
    page.screenshot(path=os.path.join(shotdir, name + '.png'), full_page=True)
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
    # ---- ?from= return navigation ----
    goto(page, 'chapters/ch1/f1/index.html?from=toys#toy')
    href = page.evaluate("() => { const a = document.querySelector('#ret-slot a.ret-link'); return a ? a.getAttribute('href') : null; }")
    check(vp, '?from=toys return link', href and href.endswith('toys.html'), str(href))
    if href:
        page.click('#ret-slot a.ret-link'); page.wait_for_load_state('load')
        check(vp, '?from=toys navigates back', page.url.split('?')[0].endswith('/toys.html'), page.url)
    goto(page, 'chapters/ch1/ride.html?from=checkrides')
    href = page.evaluate("() => { const a = document.querySelector('#ret-slot a.ret-link'); return a ? a.getAttribute('href') : null; }")
    check(vp, '?from=checkrides return link', href and href.endswith('checkrides.html'), str(href))
    # ---- checkride: 4 tiers, splash skip, cloaked Deep Vent ----
    goto(page, 'chapters/ch1/ride.html')
    cl = page.evaluate("() => { const b = document.querySelector('.tier-btn[data-tier=vent]'); return { txt: b.innerText, locked: b.classList.contains('locked') }; }")
    check(vp, 'Deep Vent cloaked before perfect Savanna', cl['locked'] and 'CLOAKED' in cl['txt'] and 'Deep Vent' not in cl['txt'], json.dumps(cl))
    def run_tier(tier, good=True, splash=True):
        goto(page, 'chapters/ch1/ride.html')
        page.click('.tier-btn[data-tier=%s]' % tier)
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
    check(vp, 'Deep Vent unlocked after perfect Savanna', not cl['locked'] and 'Deep Vent' in cl['txt'], json.dumps(cl))
    page.screenshot(path=os.path.join(shotdir, 'func-ride-home-unlocked.png'), full_page=True)
    res = run_tier('vent')
    check(vp, 'vent cleared', 'CLEARED' in res, res[:60].replace('\n', ' '))
    page.screenshot(path=os.path.join(shotdir, 'func-ride-results.png'), full_page=True)
    check(vp, 'checkride: console/page errors', not watch.console and not watch.errors, str((watch.console + watch.errors)[:3]))
    check(vp, 'student: 0 external requests', not watch.external, str(watch.external[:3]))
    ctx.close()
    # ---- Professor + Demo banners, --banner-h docking, SHOW ANSWERS + PLUG THEM IN ----
    for mode, label in (('prof', 'PROFESSOR MODE'), ('demo', 'DEMO MODE')):
        ctx = new_ctx(browser, w, h, touch, mode=mode); watch = Watch(ctx.new_page()); page = ctx.pages[0]; guard(ctx, watch)
        goto(page, 'chapters/ch1/f2/index.html#toy'); page.wait_for_timeout(300)
        b = page.evaluate("""() => { const b = document.getElementById('kia-banner'); if (!b) return null; const bh = Math.ceil(b.getBoundingClientRect().height);
            const v = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--banner-h')); const tb = document.querySelector('.topbar').getBoundingClientRect().top;
            return { text: b.innerText, bh: bh, v: v, tb: tb }; }""")
        check(vp, '%s banner shown' % mode, b and label in b['text'], json.dumps(b))
        if b: check(vp, '%s --banner-h docks topbar' % mode, b['bh'] > 0 and abs(b['v'] - b['bh']) <= 1 and abs(b['tb'] - b['bh']) <= 2, json.dumps(b))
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
        page.click('.tier-btn[data-tier=vent]'); page.wait_for_selector('.splash'); page.keyboard.press('Escape'); page.wait_for_timeout(200)
        check(vp, '%s splash Esc skip + vent open in preview' % mode, page.evaluate("() => !document.querySelector('.splash') && KIA_RIDE.state() && KIA_RIDE.state().tier === 'vent'"))
        page.wait_for_selector('[data-tool=answers]'); page.click('[data-tool=answers]'); page.wait_for_selector('.prof-panel [data-plug-ride]')
        page.click('.prof-panel [data-plug-ride]'); page.wait_for_function("() => KIA_RIDE.state().done", timeout=8000)
        check(vp, '%s PLUG IT IN on MIRA ASKS' % mode, page.evaluate("() => KIA_RIDE.state().credits[0] === 1"))
        check(vp, '%s: console/page errors' % mode, not watch.console and not watch.errors, str((watch.console + watch.errors)[:3]))
        check(vp, '%s: 0 external requests' % mode, not watch.external, str(watch.external[:3]))
        ctx.close()

FIT_JS = r"""() => { const vh = window.innerHeight, out = [];
 function inV(sel, all) { const els = all ? [...document.querySelectorAll(sel)] : [document.querySelector(sel)]; els.forEach(e => { if (!e) { out.push(sel + ' missing'); return; } const r = e.getBoundingClientRect(); if (r.top < -1 || r.bottom > vh + 1) out.push(sel + ' ' + Math.round(r.top) + '..' + Math.round(r.bottom) + ' vh ' + vh); }); }
 inV('.topbar .tb-title'); inV('.ltabs a', true); inV('#story .story-crisis'); inV('#story .story-fig'); inV('#story [data-prev]'); inV('#story [data-next]'); inV('#story .story-cap');
 const f = document.querySelector('#story .story-fig').getBoundingClientRect(); if (f.height < 165) out.push('panel too small ' + Math.round(f.height));
 if (Math.abs(f.width / f.height - 4 / 3) > .02) out.push('panel not 4:3 ' + (f.width / f.height).toFixed(3));
 const cap = document.querySelector('#story .story-cap'); const lines = cap.querySelectorAll('.cap-n, .cap-s'); if (lines.length && lines[0].getBoundingClientRect().height < 20) out.push('caption collapsed');
 return out; }"""

def fit_checks(vp, browser, w, h, touch, shotdir):
    ctx = new_ctx(browser, w, h, touch, mode='demo'); page = ctx.new_page(); watch = Watch(page); guard(ctx, watch)
    n = 0; bad = []
    for f in ('f1', 'f2', 'f3'):
        goto(page, 'chapters/ch1/%s/index.html#story' % f)
        cnt = page.evaluate("() => KIA_STORY.length")
        for i in range(cnt):
            page.evaluate("i => { window.scrollTo(0, 0); KIACH.storyAt(i); }", i); page.wait_for_timeout(40)
            out = page.evaluate(FIT_JS); n += 1
            if out: bad.append('%s p%d: %s' % (f, i + 1, out[0]))
            if f == 'f1' and i == 0: page.screenshot(path=os.path.join(shotdir, 'fit-f1-p1.png'))
    check(vp, 'story fit: %d panels (heading, tabs, buttons, panel, caption on screen)' % n, not bad, '; '.join(bad[:4]))
    # toy + field stage fits the screen; LIFE CODE cards fit the screen
    goto(page, 'chapters/ch1/f1/index.html#toy'); page.evaluate("t => KIACH.show(t, true)", 'toy')
    th = page.evaluate("() => document.querySelector('#toy canvas').getBoundingClientRect().height")
    check(vp, 'toy stage fits screen', th <= h - 100, 'canvas h=%d' % th)
    page.evaluate("t => KIACH.show(t, true)", 'field')
    fh = page.evaluate("() => document.querySelector('#field canvas').getBoundingClientRect().height")
    check(vp, 'field stage fits screen', fh <= h - 100, 'canvas h=%d' % fh)
    goto(page, 'deck/index.html')
    tall = page.evaluate("() => [...document.querySelectorAll('.lc-card')].filter(c => c.getBoundingClientRect().height > innerHeight - 80).map(c => c.id || c.querySelector('.lc-title').textContent.slice(0, 20))")
    check(vp, 'LIFE CODE cards fit screen', not tall, str(tall[:4]))
    check(vp, 'fit: console/page errors', not watch.console and not watch.errors, str((watch.console + watch.errors)[:3]))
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
    check('static', "sw.js CACHE '%s' + KIA_BUILD '%s' + media skip" % (CACHE, BUILD), CACHE == 'kia-v1-2' and BUILD == 'v1.2' and '/video/' in sw and '/audio/' in sw)
    stale = []
    for d, ds, fs in os.walk(ROOT):
        ds[:] = [x for x in ds if x not in ('shots', '.git', 'vendor', 'tests', 'docs', 'handover')]
        for f in fs:
            if f.endswith('.html'):
                t = open(os.path.join(d, f), encoding='utf-8').read()
                if 'build v1<' in t or 'build v1 ' in t: stale.append(f)
                if 'build-tag' in t and 'build v1.2' not in t: stale.append(f)
    check('static', 'every page shows build v1.2', not stale, str(stale[:5]))

    check('static', 'handover/ is not precached (no sw.js PRE entry, no html inside)', not [x for x in pre if x.startswith('./handover')] and not [f for d, ds, fs in os.walk(os.path.join(ROOT, 'handover')) for f in fs if f.endswith('.html')])
    import subprocess
    sc = subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'secret_scan.py')], capture_output=True, text=True)
    check('static', 'secret + personal-detail + banned-copy scan clean', sc.returncode == 0, sc.stdout[-300:])
    adm = open(os.path.join(ROOT, 'assets', 'js', 'admin.js'), encoding='utf-8').read()
    dh = re.search(r"var DEMO_HASH = '([0-9a-f]{64})'", adm)
    check('static', 'demo passcode hash is set (not the v1 placeholder) and stored as SHA-256 only', dh and dh.group(1) != 'd88896ddd7be84f850a575351ec2a870e88c936e8a6199897a1fb53da00d27b8')
    check('static', 'professor passcode stays parked (placeholder)', "var ADMIN_HASH = '67ff798ce9caab2f869f30a0e986d834586b32973abac3b209c6fcfc754ef1b6'" in adm)

def deep_fit(vp, browser, w, h, touch, shotdir):
    """v1.2: DEEP CODE cards fit the landscape screen once scrolled under the sticky heading/tabs (or scroll inside the card)."""
    for mode in (None, 'demo'):
        ctx = new_ctx(browser, w, h, touch, mode=mode); page = ctx.new_page(); watch = Watch(page); guard(ctx, watch)
        page.add_init_script("try{localStorage.setItem('kia.scmode','deep')}catch(e){}")
        page.add_init_script("try{const s={v:1,les:{},ride:{},viable:0,deckSeen:{},t:0};['f1','f2','f3'].forEach(i=>s.les[i]={story:9,read:1,toy:{m:{M3:1},runs:1,miss:0,stars:3},field:{stars:3,runs:1},done:1,filed:{}});localStorage.setItem('kia.v1',JSON.stringify(s));}catch(e){}")
        tag = 'demo+' if mode else ''
        bad = []; n = 0; clipped = 0
        for u in ('deck/index.html', 'chapters/ch1/f1/index.html#code', 'chapters/ch1/f2/index.html#code', 'chapters/ch1/f3/index.html#code'):
            goto(page, u)
            if '#' in u: page.evaluate("() => KIACH.show('code', true)"); page.wait_for_timeout(200)
            ids = page.evaluate("() => [...document.querySelectorAll('.lc-card')].map(c => c.id)")
            for cid in ids:
                page.evaluate("id => { const c = document.getElementById(id); const st = [...document.querySelectorAll('.topbar, .ltabs, #kia-banner')].filter(e => ['sticky','fixed'].includes(getComputedStyle(e).position)); const sb = Math.max(0, ...st.map(e => e.getBoundingClientRect().bottom)); window.scrollTo(0, c.getBoundingClientRect().top + scrollY - sb - 8); }", cid)
                page.wait_for_timeout(30)
                r = page.evaluate("""id => { const c = document.getElementById(id); const cr = c.getBoundingClientRect(); const st = [...document.querySelectorAll('.topbar, .ltabs, #kia-banner')].filter(e => ['sticky','fixed'].includes(getComputedStyle(e).position));
                    const sb = Math.max(0, ...st.map(e => e.getBoundingClientRect().bottom)); const heads = [...document.querySelectorAll('.topbar .tb-title, .ltabs a')].map(e => e.getBoundingClientRect());
                    const body = c.querySelector('.lc-body'); const inner = body && body.scrollHeight > body.clientHeight + 1;
                    return { top: cr.top, bottom: cr.bottom, sb: sb, vh: innerHeight, headsOk: heads.every(x => x.top >= -1 && x.bottom <= innerHeight + 1), inner: !!inner, deep: !!c.querySelector('.lc-deep') }; }""", cid)
                n += 1; clipped += r['inner']
                if not (r['headsOk'] and r['top'] >= r['sb'] - 1 and r['bottom'] <= r['vh'] + 1): bad.append('%s %s top=%d bottom=%d sb=%d vh=%d' % (u, cid, r['top'], r['bottom'], r['sb'], r['vh']))
            if u == 'deck/index.html':
                page.evaluate("() => { const c = [...document.querySelectorAll('.lc-card')].sort((a, b) => b.offsetHeight - a.offsetHeight)[0]; const st = [...document.querySelectorAll('.topbar, #kia-banner')].filter(e => ['sticky','fixed'].includes(getComputedStyle(e).position)); window.scrollTo(0, c.getBoundingClientRect().top + scrollY - Math.max(0, ...st.map(e => e.getBoundingClientRect().bottom)) - 8); }")
                page.screenshot(path=os.path.join(shotdir, 'deep-longest-card%s.png' % ('-demo' if mode else '')))
            check(vp, '%sDEEP CODE present on %s' % (tag, u), page.evaluate("() => document.querySelectorAll('.lc-deep').length") > 0)
        check(vp, '%sDEEP CODE fit: %d cards fit landscape screen with heading + top buttons visible' % (tag, n), not bad, '; '.join(bad[:3]))
        print('    %s%s deep cards: %d, %d scroll internally' % (vp, ' demo' if mode else '', n, clipped))
        ov = page.evaluate(OVERFLOW_JS); check(vp, '%sDEEP CODE: no horizontal overflow' % tag, not ov, str(ov[:2]))
        check(vp, '%sDEEP CODE: console/page errors' % tag, not watch.console and not watch.errors, str((watch.console + watch.errors)[:3]))
        ctx.close()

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
        page.click('[data-act=demo]'); page.wait_for_selector('#kia-pass')
        page.fill('#kia-pass', text); page.click('.pass-box button[type=submit]'); page.wait_for_timeout(400)
        return page.evaluate("() => ({ mode: sessionStorage.getItem('kia.mode'), banner: !!document.querySelector('#kia-banner.demo'), msg: (document.querySelector('.pass-msg') || {}).textContent || '' })")
    r = attempt('definitely-wrong'); check(vp, 'wrong demo passcode rejected', not r['banner'] and r['mode'] != 'demo', str(r))
    page.evaluate("() => { localStorage.removeItem('kia.lock'); document.querySelectorAll('.kia-modal').forEach(m => m.remove()); }")
    if pw:
        r = attempt('  ' + pw.strip().upper() + ' '); page.wait_for_timeout(300)
        check(vp, 'chosen demo passcode unlocks DEMO MODE (case/space tolerant)', r['mode'] == 'demo' and r['banner'], str(r))
        page.evaluate("() => { sessionStorage.removeItem('kia.mode'); }")
        goto(page, 'index.html?demo=' + pw.strip())
        check(vp, '?demo= magic link unlocks DEMO MODE', page.evaluate("() => sessionStorage.getItem('kia.mode')") == 'demo')
    else:
        print('    KIA_DEMO_PW not set: unlock-by-value skipped; static hash check only')
    check(vp, 'demo unlock: console/page errors', not watch.console and not watch.errors, str((watch.console + watch.errors)[:3]))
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
            for rid in recs: page_checks(vp, page, watch2, 'record-' + rid, 'archive/record.html?id=%s&from=archive' % rid, shotdir)
            check(vp, 'specimen records present', len(recs) >= 3, str(recs))
            ctx.close()
            check(vp, 'pages: 0 external requests', not watch.external and not watch2.external, str((watch.external + watch2.external)[:3]))
            functional(vp, browser, w, h, touch, shotdir)
            fit_checks(vp, browser, w, h, touch, shotdir)
            if w > h: deep_fit(vp, browser, w, h, touch, shotdir)
            offline(vp, browser, w, h, touch, shotdir)
        for vp, w, h, touch in FIT_EXTRA:
            print('== fit viewport %s (iPad + Safari chrome)' % vp)
            shotdir = os.path.join(SHOTS, vp); os.makedirs(shotdir, exist_ok=True)
            fit_checks(vp, browser, w, h, touch, shotdir)
            deep_fit(vp, browser, w, h, touch, shotdir)
        demo_passcode(browser)
        browser.close()
    srv.shutdown()
    by = {}
    for vp, name, ok, d in RESULTS: by.setdefault(vp, [0, 0]); by[vp][0 if ok else 1] += 1
    print('\nSUMMARY (%.0fs)' % (time.time() - t0))
    for vp, (okn, bad) in by.items(): print('  %-9s %d passed, %d failed' % (vp, okn, bad))
    tot_bad = sum(b for _, b in by.values())
    print('RESULT: %s (%d checks, %d failed)' % ('PASS' if not tot_bad else 'FAIL', len(RESULTS), tot_bad))
    with open(os.path.join(SHOTS, 'test_v1-report.txt'), 'w') as f:
        for r in RESULTS: f.write('%s\t%s\t%s\t%s\n' % (r[0], 'PASS' if r[2] else 'FAIL', r[1], r[3]))
    sys.exit(0 if not tot_bad else 1)

main()
