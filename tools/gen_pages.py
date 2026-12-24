#!/usr/bin/env python3
raise SystemExit('Retired at build v2.0: the shipped pages and data are now edited directly. Running this would overwrite them with the v1.2 versions.')
"""Keep It Alive v1 - writes the shell HTML pages (hub, shortcut pages, vault, archive, admin, checkride).
Re-run after editing: python3 tools/gen_pages.py"""
import os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
END = '<' + '/script>'
KATEX_CSS = 'assets/vendor/katex/katex.min.css'
KATEX_JS = ['assets/vendor/katex/katex.min.js', 'assets/vendor/katex/contrib/mhchem.min.js', 'assets/vendor/katex/contrib/auto-render.min.js', 'assets/js/math.js']

def page(path, title, body, css, js, root, extra_html_attr='', body_attr='', head_extra=''):
    links = ''.join('<link rel="stylesheet" href="%s%s">\n' % (root, c) for c in css)
    scripts = ''.join('<script src="%s%s">%s\n' % (root, s, END) for s in js)
    html = ('<!DOCTYPE html>\n<html lang="en" data-root="%s"%s>\n<head>\n<meta charset="utf-8">\n'
            '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
            '<meta name="theme-color" content="#070C22">\n<title>%s</title>\n%s%s</head>\n<body%s>\n%s\n%s</body>\n</html>\n') % (
        root, extra_html_attr, title, links, head_extra, body_attr, body, scripts)
    full = os.path.join(ROOT, path)
    os.makedirs(os.path.dirname(full), exist_ok=True)
    open(full, 'w', encoding='utf-8').write(html)
    print('wrote', path)

def topbar(root, back_href, back_label, small, title):
    return ('<header class="topbar"><div class="wrap">\n<a href="%s" id="back-link">%s</a>\n'
            '<div class="tb-title"><small>%s</small>%s</div>\n<span class="build-tag">build v1.2</span>\n</div></header>') % (back_href, back_label, small, title)

# ---------- app tab row: one icon per concept, same row on every shell page ----------
APPTABS = [('hub', 'index.html', 'tank', 'THE TANK'), ('ch1', 'chapters/ch1/index.html', 'chapter', 'CHAPTER I'),
           ('toys', 'toys.html', 'toy', 'TOYS &amp; FIELD TRIALS'), ('checkrides', 'checkrides.html', 'ride', 'CHECKRIDES'),
           ('deck', 'deck/index.html', 'code', 'LIFE CODE'), ('archive', 'archive/index.html', 'drawer', 'SPECIMEN DRAWER')]
def apptabs(root, active):
    items = ''.join('<a href="%s%s" data-icon="%s" data-tabkey="%s"%s>%s</a>' % (root, href, ico, key, ' aria-current="page"' if key == active else '', label)
                    for key, href, ico, label in APPTABS)
    return '<nav class="apptabs" aria-label="Sections"><div class="wrap">%s</div></nav>' % items

SW = ('<script>if (\'serviceWorker\' in navigator && location.protocol !== \'file:\') { navigator.serviceWorker.register(document.documentElement.getAttribute(\'data-root\') + \'sw.js\').catch(function () {}); }' + END + '\n')

# ---------- hub ----------
hub_body = '''<main class="wrap hub" id="main">
<section class="hub-hero">
<p class="kicker">BIOLOGY · AN INTERACTIVE CASEBOOK</p>
<h1 class="hub-title">Keep It Alive</h1>
<p class="muted">You are the life-support officer for one fragile bubble of life. Every chapter, the tank gets harder. Keep it alive.</p>
</section>
<div class="tank-wrap"><div id="tank" aria-label="The Tank: zones I to IX"></div></div>
<div class="statusbar" id="status"></div>
<nav class="hub-buttons" aria-label="Shortcuts">
<a class="btn" href="chapters/ch1/index.html?from=hub" data-icon="chapter">CHAPTER I</a>
<a class="btn" href="toys.html?from=hub" data-icon="toy">ALL TOYS &amp; FIELD TRIALS</a>
<a class="btn" href="checkrides.html?from=hub" data-icon="ride">ALL CHECKRIDES</a>
<a class="btn" href="deck/index.html?from=hub" data-icon="code">LIFE CODE</a>
<a class="btn" href="archive/index.html?from=hub" data-icon="drawer">SPECIMEN DRAWER</a>
<button type="button" class="btn ghost" data-act="save" data-icon="save">SAVE / RESTORE</button>
<button type="button" class="btn ghost" data-act="intro" data-icon="play">WATCH INTRO</button>
<button type="button" class="btn ghost" data-act="demo" data-icon="eye">DEMO MODE</button>
</nav>
<h2>Chapters</h2>
<div class="ch-tiles" id="chapters"></div>
<p class="foot muted">Works offline once loaded. Progress stays on this device; use SAVE / RESTORE to move it.</p>
</main>
<div class="corner-build" id="build-corner" aria-hidden="true">build v1.2</div>'''
page('index.html', 'Keep It Alive · The Tank', hub_body,
     ['assets/css/shared.css', 'assets/css/intro.css', 'assets/css/admin.css'],
     ['assets/js/store.js', 'assets/js/save.js', 'assets/js/savepanel.js', 'assets/js/admin.js', 'assets/js/icons.js', 'assets/js/intro.js', 'assets/js/hub.js'], '', body_attr=' class="hub-page"', head_extra='<link rel="manifest" href="manifest.webmanifest">\n')

def short(path, title, small, h1, intro, data_page, inner, root, js_extra=(), back=None):
    b = topbar(root, back or (root + 'index.html'), '← THE TANK', small, h1) + '\n' + apptabs(root, {'record': 'archive'}.get(data_page, data_page))
    body = b + '\n<main class="wrap" id="main">\n<div id="ret-slot"></div>\n<div class="page-head"><h1>%s</h1><p class="muted">%s</p></div>\n%s\n</main>' % (h1, intro, inner)
    page(path, title, body, ['assets/css/shared.css', 'assets/css/admin.css'],
         ['assets/js/store.js', 'assets/js/admin.js', 'assets/js/icons.js'] + list(js_extra) + ['assets/js/pages.js'], root, body_attr=' data-page="%s"' % data_page)

short('toys.html', 'All Toys & Field Trials · Keep It Alive', 'SHORTCUT', 'All Toys &amp; Field Trials', 'Every Bubble Builder toy and Field Trial. Sealed lessons open in order.', 'toys', '<div id="list"></div>', '')
short('checkrides.html', 'All Checkrides · Keep It Alive', 'SHORTCUT', 'All Checkrides', 'MIRA ASKS: one checkride per chapter, four tiers each.', 'checkrides', '<div id="list"></div>', '')
short('archive/index.html', 'Specimen Drawer · Keep It Alive', 'SHORTCUT', 'Specimen Drawer', 'Sealed records from the scientists behind each chapter. Finish a lesson to open its file.', 'archive', '<div class="grid" id="list"></div>', '../', ['archive/records.js'])
short('archive/record.html', 'Record · Specimen Drawer', 'SPECIMEN DRAWER', 'Record', '', 'record', '<div id="rec"></div>', '../', ['archive/records.js'], back='index.html')
ch1_inner = '''<h2 class="ico-h" data-icon="story">Lessons</h2>
<div class="grid" id="lessons"></div>
<h2 class="ico-h" data-icon="ride" style="margin-top:1.4rem">Checkride</h2>
<div id="ride"></div>
<h2 class="ico-h" data-icon="drawer" style="margin-top:1.4rem">Specimen Drawer</h2>
<div class="grid" id="drawer"></div>'''
short('chapters/ch1/index.html', 'Chapter I · The Leaky Bubble · Keep It Alive', 'CHAPTER I · MEMBRANE', 'The Leaky Bubble', 'Build a wall that builds itself, keep it small enough to feed, and stop the water rush.', 'ch1', ch1_inner, '../../', ['archive/records.js'])

# ---------- vault ----------
vault_body = topbar('../', '../index.html', '← THE TANK', 'YOUR DECK', 'LIFE CODE') + apptabs('../', 'deck') + '''
<main class="wrap" id="main">
<div id="ret-slot"></div>
<div class="page-head"><h1>LIFE CODE</h1><p class="muted"><span id="count"></span> · Each card decrypts when you finish its lesson.</p></div>
<div id="vault"></div>
</main>'''
page('deck/index.html', 'LIFE CODE · Keep It Alive', vault_body, [KATEX_CSS, 'assets/css/shared.css', 'assets/css/deck.css'],
     ['assets/js/store.js', 'assets/js/admin.js'] + KATEX_JS + ['assets/js/deck-data.js', 'assets/js/deck.js', 'assets/js/icons.js', 'assets/js/deckpage.js'], '../', body_attr=' data-page="deck"')

# ---------- checkride ----------
ride_body = topbar('../../', 'index.html', '← CHAPTER I', 'CHAPTER I · MIRA ASKS', 'Checkride') + apptabs('../../', 'checkrides') + '''
<main class="wrap" id="main">
<div id="ret-slot"></div>
<div id="ride-root"></div>
</main>'''
page('chapters/ch1/ride.html', 'MIRA ASKS · Chapter I Checkride · Keep It Alive', ride_body,
     [KATEX_CSS, 'assets/css/shared.css', 'assets/css/deck.css', 'assets/css/ride.css', 'assets/css/admin.css'],
     ['assets/js/store.js', 'assets/js/admin.js'] + KATEX_JS + ['assets/js/deck-data.js', 'assets/js/deck.js', 'assets/js/icons.js', 'assets/js/ride-config.js', 'assets/js/ride-splash.js', 'chapters/ch1/ride-data.js', 'assets/js/ride.js'],
     '../../', extra_html_attr=' data-ride="ch1"', body_attr=' class="ride-page"')

# ---------- professor console ----------
adm_body = topbar('../', '../index.html', '← THE TANK', 'PROFESSOR', 'Console') + apptabs('../', 'admin') + '''
<main class="wrap" id="main">
<div id="console"></div>
<h2 class="ico-h" data-icon="key" style="margin-top:1.4rem">Checkride key</h2>
<div id="ride-key"></div>
</main>'''
page('admin/index.html', 'Professor Console · Keep It Alive', adm_body, [KATEX_CSS, 'assets/css/shared.css', 'assets/css/admin.css'],
     ['assets/js/store.js', 'assets/js/save.js', 'assets/js/savepanel.js', 'assets/js/admin.js'] + KATEX_JS + ['assets/js/deck-data.js', 'assets/js/icons.js', 'assets/js/ride-config.js', 'chapters/ch1/ride-data.js', 'assets/js/ride.js', 'assets/js/admin-console.js'], '../', body_attr=' data-page="admin"', head_extra='<meta name="robots" content="noindex">\n')
