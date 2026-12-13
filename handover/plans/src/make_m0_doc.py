# Generates the Keep It Alive M0 Concept Proposal (.docx)
import re
from docx import Document
from docx.shared import Pt, RGBColor, Cm, Emu
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_BREAK
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_CELL_VERTICAL_ALIGNMENT
from docx.enum.section import WD_SECTION
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

SLATE = "0F2937"; TEAL = "0D9488"; AMBER = "D97706"; BODY = "1F2937"; MUTED = "4B5563"
TEAL_BG = "F0FDFA"; AMBER_BG = "FFFBEB"; ALT = "F3F7F8"; GRID = "D1D9DE"
FONT = "Calibri"; MONO = "Consolas"
rgb = lambda h: RGBColor.from_string(h)

doc = Document()
sec = doc.sections[0]
sec.page_width, sec.page_height = Cm(21.59), Cm(27.94)
sec.left_margin = sec.right_margin = Cm(2.0)
sec.top_margin = Cm(2.0); sec.bottom_margin = Cm(1.9)
sec.header_distance = Cm(0.9); sec.footer_distance = Cm(0.8)
TEXT_W = sec.page_width - sec.left_margin - sec.right_margin

# ---------- styles ----------
st = doc.styles
n = st["Normal"]; n.font.name = FONT; n.font.size = Pt(10.5); n.font.color.rgb = rgb(BODY)
n.element.rPr.rFonts.set(qn("w:eastAsia"), FONT)
n.paragraph_format.space_after = Pt(6); n.paragraph_format.line_spacing = 1.12
for name, size, color, before, after in [("Heading 1", 18, SLATE, 18, 8), ("Heading 2", 13.5, TEAL, 14, 5), ("Heading 3", 11.5, SLATE, 10, 4)]:
    h = st[name]; h.font.name = FONT; h.font.size = Pt(size); h.font.bold = True; h.font.italic = False
    h.font.color.rgb = rgb(color)
    rpr = h.element.get_or_add_rPr(); rf = rpr.find(qn("w:rFonts"))
    if rf is None: rf = OxmlElement("w:rFonts"); rpr.append(rf)
    for a in ("w:ascii", "w:hAnsi", "w:eastAsia", "w:cs"): rf.set(qn(a), FONT)
    for a in ("w:asciiTheme", "w:hAnsiTheme", "w:eastAsiaTheme", "w:cstheme"):
        if rf.get(qn(a)) is not None: del rf.attrib[qn(a)]
    pf = h.paragraph_format; pf.space_before = Pt(before); pf.space_after = Pt(after); pf.keep_with_next = True
for s in ("List Bullet", "List Number"):
    st[s].font.name = FONT; st[s].font.size = Pt(10.5); st[s].paragraph_format.space_after = Pt(3)

# ---------- inline markup: {b:..} bold, {i:..} italic, {c:..} mono, {s:..} superscript, {u:..} subscript, {a:..} amber bold, {t:..} teal bold
TOK = re.compile(r"\{([bicsuat]):((?:[^{}]|\{[^{}]*\})*)\}")
def add_runs(p, text, size=None, color=None, bold=None, italic=None):
    pos = 0
    for m in TOK.finditer(text):
        if m.start() > pos: _run(p, text[pos:m.start()], "", size, color, bold, italic)
        kind, inner = m.group(1), m.group(2)
        if TOK.search(inner):  # nested (e.g. bold containing mono)
            for m2 in [None]:
                sub = 0
                for mm in TOK.finditer(inner):
                    if mm.start() > sub: _run(p, inner[sub:mm.start()], kind, size, color, bold, italic)
                    _run(p, mm.group(2), kind + mm.group(1), size, color, bold, italic); sub = mm.end()
                if sub < len(inner): _run(p, inner[sub:], kind, size, color, bold, italic)
        else:
            _run(p, inner, kind, size, color, bold, italic)
        pos = m.end()
    if pos < len(text): _run(p, text[pos:], "", size, color, bold, italic)
    return p

def _run(p, t, kinds, size, color, bold, italic):
    r = p.add_run(t)
    if size: r.font.size = Pt(size)
    if color: r.font.color.rgb = rgb(color)
    if bold is not None: r.bold = bold
    if italic is not None: r.italic = italic
    if "b" in kinds: r.bold = True
    if "i" in kinds: r.italic = True
    if "a" in kinds: r.bold = True; r.font.color.rgb = rgb(AMBER)
    if "t" in kinds: r.bold = True; r.font.color.rgb = rgb(TEAL)
    if "s" in kinds: r.font.superscript = True
    if "u" in kinds: r.font.subscript = True
    if "c" in kinds:
        r.font.name = MONO; r._element.rPr.rFonts.set(qn("w:hAnsi"), MONO)
        r.font.size = Pt((size or 10.5) - 1)
        if not color and "a" not in kinds and "t" not in kinds: r.font.color.rgb = rgb("0B4F4A")
    return r

def P(text="", style=None, size=None, color=None, align=None, after=None, before=None, keep=False, bold=None, italic=None):
    p = doc.add_paragraph(style=style) if style else doc.add_paragraph()
    add_runs(p, text, size, color, bold, italic)
    if align is not None: p.alignment = align
    if after is not None: p.paragraph_format.space_after = Pt(after)
    if before is not None: p.paragraph_format.space_before = Pt(before)
    if keep: p.paragraph_format.keep_with_next = True
    return p

def H(text, lvl):
    h = doc.add_heading("", level=lvl); add_runs(h, text); h.paragraph_format.keep_with_next = True; return h

def bullets(items, style="List Bullet"):
    for it in items: P(it, style=style)

def shade(cell, fill):
    tcPr = cell._tc.get_or_add_tcPr()
    for old in tcPr.findall(qn("w:shd")): tcPr.remove(old)
    s = OxmlElement("w:shd"); s.set(qn("w:val"), "clear"); s.set(qn("w:color"), "auto"); s.set(qn("w:fill"), fill); tcPr.append(s)

def borders(el_pr, spec, tag="w:tblBorders"):
    b = OxmlElement(tag)
    for side, (val, sz, color) in spec.items():
        e = OxmlElement(f"w:{side}"); e.set(qn("w:val"), val); e.set(qn("w:sz"), str(sz)); e.set(qn("w:space"), "0"); e.set(qn("w:color"), color); b.append(e)
    el_pr.append(b)

def cell_margins(tblPr, top=70, bottom=70, left=110, right=110):
    m = OxmlElement("w:tblCellMar")
    for side, v in (("top", top), ("left", left), ("bottom", bottom), ("right", right)):
        e = OxmlElement(f"w:{side}"); e.set(qn("w:w"), str(v)); e.set(qn("w:type"), "dxa"); m.append(e)
    tblPr.append(m)

def set_widths(table, fracs):
    total = TEXT_W
    widths = [int(total * f / sum(fracs)) for f in fracs]
    tbl = table._tbl
    grid = tbl.tblGrid
    for gc, w in zip(grid.findall(qn("w:gridCol")), widths): gc.set(qn("w:w"), str(int(w / 635)))
    for row in table.rows:
        for c, w in zip(row.cells, widths): c.width = Emu(w)
    tblPr = tbl.tblPr
    tw = OxmlElement("w:tblW"); tw.set(qn("w:w"), str(int(total / 635))); tw.set(qn("w:type"), "dxa")
    for old in tblPr.findall(qn("w:tblW")): tblPr.remove(old)
    tblPr.append(tw)
    lay = OxmlElement("w:tblLayout"); lay.set(qn("w:type"), "fixed"); tblPr.append(lay)

def row_flags(row, header=False):
    trPr = row._tr.get_or_add_trPr()
    cs = OxmlElement("w:cantSplit"); trPr.append(cs)
    if header: th = OxmlElement("w:tblHeader"); trPr.append(th)

def cell_text(cell, text, size=9.5, color=None, bold=None, align=None):
    cell.text = ""
    parts = text.split("\n")
    for i, part in enumerate(parts):
        p = cell.paragraphs[0] if i == 0 else cell.add_paragraph()
        p.paragraph_format.space_after = Pt(2 if i < len(parts) - 1 else 0); p.paragraph_format.space_before = Pt(0)
        p.paragraph_format.line_spacing = 1.05
        if align is not None: p.alignment = align
        add_runs(p, part, size, color, bold)
    cell.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.TOP

def table(headers, rows, fracs, size=9.5, first_bold=True, caption=None, hdr_fill=SLATE):
    if caption: P(caption, size=9, color=MUTED, italic=True, after=3, keep=True)
    t = doc.add_table(rows=1 + len(rows), cols=len(headers))
    t.alignment = WD_TABLE_ALIGNMENT.CENTER
    tblPr = t._tbl.tblPr
    borders(tblPr, {"top": ("single", 6, SLATE), "bottom": ("single", 6, SLATE), "left": ("nil", 0, "auto"), "right": ("nil", 0, "auto"),
                    "insideH": ("single", 4, GRID), "insideV": ("single", 4, GRID)})
    cell_margins(tblPr)
    set_widths(t, fracs)
    hr = t.rows[0]; row_flags(hr, header=True)
    for c, h in zip(hr.cells, headers):
        cell_text(c, h, size=size, color="FFFFFF", bold=True); shade(c, hdr_fill)
    for i, r in enumerate(rows):
        row = t.rows[i + 1]; row_flags(row)
        for j, (c, v) in enumerate(zip(row.cells, r)):
            cell_text(c, v, size=size, bold=(True if (j == 0 and first_bold) else None), color=(SLATE if (j == 0 and first_bold) else None))
            if i % 2 == 1: shade(c, ALT)
    P("", after=4, size=4)
    return t

def callout(title, lines, kind="teal"):
    fill, accent = (TEAL_BG, TEAL) if kind == "teal" else (AMBER_BG, AMBER)
    t = doc.add_table(rows=1, cols=1); t.alignment = WD_TABLE_ALIGNMENT.CENTER
    tblPr = t._tbl.tblPr
    borders(tblPr, {"top": ("nil", 0, "auto"), "bottom": ("nil", 0, "auto"), "right": ("nil", 0, "auto"), "left": ("single", 36, accent),
                    "insideH": ("nil", 0, "auto"), "insideV": ("nil", 0, "auto")})
    cell_margins(tblPr, 120, 120, 220, 180)
    set_widths(t, [1])
    row_flags(t.rows[0])
    c = t.rows[0].cells[0]; shade(c, fill)
    tcPr = c._tc.get_or_add_tcPr()
    borders(tcPr, {"left": ("single", 36, accent), "top": ("nil", 0, "auto"), "bottom": ("nil", 0, "auto"), "right": ("nil", 0, "auto")}, tag="w:tcBorders")
    c.text = ""
    p = c.paragraphs[0]; add_runs(p, title.upper(), 9.5, accent, True)
    p.paragraph_format.space_after = Pt(3); p.paragraph_format.keep_with_next = True
    for ln in lines:
        q = c.add_paragraph(); q.paragraph_format.space_after = Pt(3); q.paragraph_format.line_spacing = 1.08
        if ln.startswith("• "):
            q.paragraph_format.left_indent = Cm(0.45); q.paragraph_format.first_line_indent = Cm(-0.35)
            _run(q, "•  ", "", 10, accent, True, None); add_runs(q, ln[2:], 10)
        else:
            add_runs(q, ln, 10)
    P("", after=4, size=4)

def add_field(p, instr, size=8.5, color=MUTED):
    for kind, txt in (("begin", None), ("instr", instr), ("separate", None), ("text", "1"), ("end", None)):
        r = p.add_run(); r.font.size = Pt(size); r.font.color.rgb = rgb(color)
        if kind == "instr":
            it = OxmlElement("w:instrText"); it.set(qn("xml:space"), "preserve"); it.text = f" {instr} "; r._r.append(it)
        elif kind == "text":
            r.text = txt
        else:
            fc = OxmlElement("w:fldChar"); fc.set(qn("w:fldCharType"), kind); r._r.append(fc)

def para_border(p, side, color, sz=6):
    pPr = p._p.get_or_add_pPr(); b = OxmlElement("w:pBdr")
    e = OxmlElement(f"w:{side}"); e.set(qn("w:val"), "single"); e.set(qn("w:sz"), str(sz)); e.set(qn("w:space"), "4"); e.set(qn("w:color"), color); b.append(e); pPr.append(b)

def page_break():
    doc.add_paragraph().add_run().add_break(WD_BREAK.PAGE)

# ---------- header / footer (suppressed on cover page) ----------
sec.different_first_page_header_footer = True
hp = sec.header.paragraphs[0]; hp.alignment = WD_ALIGN_PARAGRAPH.RIGHT
add_runs(hp, "Keep It Alive — Milestone 0 Concept Proposal", 8.5, MUTED); para_border(hp, "bottom", TEAL, 6)
fp = sec.footer.paragraphs[0]; fp.alignment = WD_ALIGN_PARAGRAPH.CENTER
add_runs(fp, "Page ", 8.5, MUTED); add_field(fp, "PAGE"); add_runs(fp, " of ", 8.5, MUTED); add_field(fp, "NUMPAGES")
for hf in (sec.first_page_header, sec.first_page_footer): hf.paragraphs[0].text = ""

# =====================================================================
# 1. TITLE BLOCK
# =====================================================================
P("", after=40)
P("MILESTONE 0 · CONCEPT PROPOSAL", size=10, color=TEAL, bold=True, after=6)
t = P("Keep It Alive", size=40, color=SLATE, bold=True, after=0)
P("Milestone 0 Concept Proposal", size=20, color=TEAL, after=10)
s = P("First-Principles Biology Adventure for Avram (14) · Lineage: {i:Build the Suit} ({c:v1}–{c:v29})", size=12.5, color=BODY, after=14)
para_border(s, "bottom", AMBER, 12)
meta = [("Prepared for", "Alex Bucur (Owner)"), ("Learner", "Avram (14)"), ("Date", "Sunday, Dec 13, 2026 (ET)"),
        ("Status", "{a:Awaiting M0 Approval} (no scripts, art, or code started)")]
for k, v in meta:
    p = P("", after=2); add_runs(p, k + ":  ", 10.5, MUTED, True); add_runs(p, v, 10.5, BODY)
P("", after=10)
callout("Executive summary", [
    "{i:Keep It Alive} is the biology sequel in the {i:Build the Suit} family: an offline-capable, iPad-first adventure in which Avram keeps {b:The Organism} alive inside {b:THE TANK} at {b:Tidewell Biodome}, a floating research habitat.",
    "Every chapter opens with a survival crisis that physics and chemistry make unavoidable (things leak, energy drains, copies decay, diffusion is too slow), and Avram derives the living system that solves it before it gets its textbook name.",
    "The proposal below fixes the charter, cast, nine chapters plus Finale (32 lessons), nine signature Toys with Field Trials, the MIRA ASKS checkride ladder, the M1 engineering bar and hosting. Ten numbered questions at the end need a reply by number; each has a default.",
], "teal")
table(["Item", "Proposal"], [
    ["Unifying Artifact", "{b:The Organism}: one creature that evolves chapter by chapter, from a single-cell lipid bubble to a thinking animal; each chapter brings a new organ system online."],
    ["Setting", "{b:THE TANK} at {b:Tidewell Biodome}: tide pools, reef tank, savanna deck and a deep-vent sub-bay on a floating research habitat."],
    ["Chapters", "Nine chapters (I–IX) plus Finale; 32 lessons (3–4 per chapter)."],
    ["Core Loop", "Crisis → Constraint → Derive → Name → Test. Lesson tabs: STORY · TOY · LAB CARDS · FIELD TRIAL · MUTATION LOG, with {c:SYSTEM ONLINE} cards on THE TANK hub."],
    ["Checkride Ladder", "MIRA ASKS: Tide Pool → Reef → Savanna (certifies {c:VIABLE ✓}) → Deep Vent (CLOAKED)."],
    ["Visual Style", "Bio-Lume Lab: anime/game-cinematic painted family; bioluminescent teal and emerald against warm coral, sand and sunset amber."],
    ["Platform", "Plain HTML/CSS/JS, no build step, no CDNs, offline service worker; iPad Safari landscape-first, portrait kept."],
    ["Repo Slug", "{c:albucur/keep-it-alive} → GitHub Pages."],
], [0.24, 0.76], caption="Table 1. At a glance")

page_break()

# =====================================================================
# 2. CONCEPT NOTE
# =====================================================================
H("1. Concept Note & First-Principles Charter", 1)
P("{i:Keep It Alive} treats biology as engineering under pressure. The universe keeps trying to kill The Organism (it leaks, it overheats, it runs out of fuel, it gets eaten), and every organ system is the best patch evolution has found so far. Avram does not memorise the patch list; he hits the crisis, works out the constraint, designs a fix, and only then learns what nature calls it and who figured it out.")
H("1.1 The non-negotiable charter", 2)
callout("Charter (applies to every lesson, Toy and checkride item)", [
    "• {b:No rote memorisation.} Vocabulary is earned. A term appears only after Avram has needed the thing it names.",
    "• {b:Mechanisms, not metaphors.} Analogies (drums, volleyball) are a bridge, never the explanation. Every lesson lands on the actual molecules, gradients or forces.",
    "• {b:Constraints first, solutions second.} Each lesson opens with what physics and chemistry forbid; the biology is the workaround.",
    "• {b:Derive, then name.} Avram builds the idea in the Toy before the LAB CARD gives it its official name and equation.",
    "• {b:History as debugging.} Scientists appear as people fixing a broken model: the wrong guess, the stubborn data, the fix that got laughed at.",
    "• {b:Never dumb down.} Real numbers, real units, real controversy. Hard is fine; confusing is a bug.",
], "teal")
H("1.2 The Continuous Science Stack", 2)
P("The three games form one stack. Biology is pitched as {b:chemistry fighting entropy under selection pressure}, so every chapter explicitly reaches back to the layers below it.")
table(["Layer", "Game", "What it supplies to Keep It Alive"], [
    ["Physics", "{i:Build the Suit}", "Pressure, buoyancy, heat and engines, batteries and circuits, waves and interference, scaling laws."],
    ["Chemistry", "{i:Matter Kitchen}", "Bonds and polarity, water as a solvent, pH, reaction energy, catalysts, equilibrium."],
    ["Biology", "{i:Keep It Alive}", "Chemistry that keeps itself organised against entropy, copies itself with errors, and is filtered by selection."],
], [0.16, 0.2, 0.64])
P("Each lesson carries a {c:STACK LINK} bridge card: a one-screen callback that names the earlier law and shows it doing the work (for example, {c:STACK LINK · Build the Suit V · Volta's pile} on the proton-gradient lesson). Where {i:Matter Kitchen} content is not yet built, the bridge is phrased as a self-contained recap so nothing depends on an unfinished game.")
H("1.3 Unifying Artifact & Setting", 2)
P("{b:The Organism} lives in {b:THE TANK}, the central bay of {b:Tidewell Biodome}, a floating research habitat with four zones that double as the checkride venues: open {b:tide pools}, a glass-walled {b:reef tank}, a sun-baked {b:savanna deck} and a pressurised {b:deep-vent sub-bay}. The Organism starts as a single-cell lipid bubble in Chapter I and evolves, one survival crisis at a time, into a warm-blooded thinking animal by Chapter IX.")
bullets([
    "{b:THE TANK hub:} the home screen. The Organism floats at centre; each finished chapter snaps a {c:SYSTEM ONLINE} organ card onto its silhouette (membrane, power, genome, partners, plumbing, frame, thermostat, defences, nerves).",
    "{b:VIABLE ✓ stamps:} passing a chapter's MIRA ASKS Savanna tier stamps that system {c:VIABLE ✓} on the hub, the equivalent of FLIGHT CERTIFIED in {i:Build the Suit}.",
    "{b:SPECIMEN DRAWER:} the archive (the Lab Archive equivalent) for people, side stories and cold cases that pay off chapters later.",
    "{b:MUTATION LOG:} the Patch Notes equivalent. Each lesson ends with The Organism's changelog (chapter number = major version, so Chapter III notes are {c:v3.x}).",
])
H("1.4 Visual Direction: Bio-Lume Lab", 2)
P("Same painted anime/game-cinematic family as {i:Build the Suit}, retuned for life science. The biodome is {b:bright}: daylight through glass, sand, coral and sunset amber, with bioluminescent teal and emerald reserved for living things and UI highlights. The warm/cool contrast keeps the look clear of a dark, all-blue underwater palette.")
table(["Element", "Direction"], [
    ["Palette", "Deep Ocean Slate {c:#0F2937} (structure), Bioluminescent Teal {c:#0D9488} (life, accents), Warm Amber {c:#D97706} (alerts, highlights), coral and sand neutrals."],
    ["Lighting", "Sunlit glass domes by day; bioluminescence glows at dusk scenes and inside cells. Deep Vent is the only dark zone, lit by black-smoker glow."],
    ["Microscale", "Cells and molecules drawn as readable, glossy game objects with consistent colour coding (lipids amber, proteins teal, nucleic acids coral)."],
    ["Running gag", "One hidden {b:tardigrade} per chapter, tucked into a panel or Toy. Finding all nine unlocks a small {c:BONUS:} card on why tardigrades are so hard to kill."],
    ["Image rules", "Zero text, labels or logos inside generated images; all words live in the HTML. Teen-appropriate; no gore."],
], [0.2, 0.8])
callout("Biology safety guardrail", [
    "The game teaches {b:why} living systems work. It never gives procedures for culturing pathogens, editing organisms or making toxins, and it shows no gore. Disease and immunity are taught at the level of mechanism and history (self vs not-self, memory, the cost of defence), and Spore stays a cartoon stress-tester, never a recipe.",
], "amber")

# =====================================================================
# 3. CAST
# =====================================================================
H("2. Cast Architecture & Model-Sheet Prompts", 1)
P("The cast mirrors the {i:Build the Suit} structure (hero, dry examiner-peer, fallible intern, historical hologram, villains) with new names, looks and arcs. Model sheets are generated first, at M1, and every later image references them.")
table(["Role", "Name", "Persona & Voice", "Character Arc", "Visual Design"], [
    ["Player / hero", "Avram (14)", "Swagger plus self-deprecation; reaches for drum and volleyball analogies (\"the sodium pump is basically a hi-hat on sixteenths\").", "From \"just make it not die\" to thinking like an engineer of living systems.", "Canonical look from both {i:Build the Suit} refs; Tidewell field vest over a tee, wrist tablet."],
    ["Examiner & lab partner", "Mira (~17)", "Dry, deadpan, precise. \"Alive is a low bar. Clear it.\" Hints are sarcastic and cost fuel.", "Gatekeeper → rare chapter-end half-smiles → first \"...Huh.\" mid-game → one full smile at the finale.", "Sharp brows, field jacket over grey tee, glowing tablet. MIRA ASKS only: glasses low on nose, hair pinned up, clipboard."],
    ["Intern", "Pip Osmo (~19)", "Lovable, absent-minded, enthusiastic; sticky notes everywhere.", "Gets one small detail hilariously wrong per chapter (with visible in-world damage to The Organism); occasionally lands a line Mira concedes.", "Oversized lab coat, waders, sticky notes on sleeves and clipboard."],
    ["Historical guide", "Charlie (Darwin's Hologram)", "Gentle, endlessly curious, delighted by every creature; wanders into beetle-collecting tangents.", "Introduced in Chapter III; becomes the voice of deep time and selection for the rest of the game.", "Stooped, bearded, Victorian coat; hologram flicker. Tangent glitch ~300 ms, a static frame under reduced motion."],
    ["Troublemaker", "The Leak", "Smug equaliser; wants every gradient flattened.", "Defeated (never destroyed) by membranes, pumps and skin.", "Translucent, drippy, always half-dissolved into the background."],
    ["Troublemaker", "The Drain", "Tax collector of energy; bills every reaction and pockets the heat.", "Kept in check by efficient power, insulation and countercurrent tricks.", "Accountant silhouette with a ledger; warm infrared shimmer."],
    ["Troublemaker", "Spore", "Cheerful, chatty, mutates its look every visit.", "Drives the arms race in Chapter VIII; never wins outright, never fully goes away.", "Small, round, cartoon-cute with shifting colour patches; never realistic or gross."],
    ["Troublemaker", "The Grinder", "Selection-pressure coach with a stopwatch: \"Faster. Cheaper. Or gone.\"", "The neutral judge behind every crisis; respects results only.", "Track-coach tracksuit, whistle, stopwatch; carved-stone face."],
], [0.13, 0.13, 0.26, 0.24, 0.24], size=8.5)
callout("Charlie's entrance and Margulis", [
    "Charlie is deliberately held back to {b:Chapter III}, where inheritance and selection make his arrival land; Chapters I–II belong to Mira, Pip and the troublemakers. {b:Lynn Margulis} is proposed as the star of Chapter IV (a fully drawn historical lead, not a hologram), so her fight for endosymbiosis gets its own spotlight.",
], "teal")
H("2.1 Model-sheet generation prompts", 2)
P("Each prompt produces one turnaround sheet. All share the suffix: {i:anime/game-cinematic painted style, clean neutral light-grey background, full body, four views left to right: front, three-quarter, side profile, back; consistent proportions; teen-appropriate; no text, no labels, no logos, no watermarks.}", size=10)
prompts = [
    ("Avram (14)", "Pass both canonical refs ({c:refs/avram-arena-drums.png} and {c:refs/avram-bunk-stretch.png} from {c:albucur/physics-workshop}). Same face, hair and build as the refs; 14-year-old boy, confident grin, wearing a sand-coloured Tidewell field vest over a dark tee, cargo shorts, water shoes, a teal-glowing wrist tablet; relaxed athletic stance."),
    ("Mira (~17)", "17-year-old girl, sharp expressive brows, unimpressed deadpan expression, olive field jacket over a plain grey tee, dark trousers, boots, holding a softly glowing tablet. Second row on the same sheet: examiner variant with glasses low on the nose, hair pinned up, clipboard, stern look. Never romantic or glamorised."),
    ("Pip Osmo (~19)", "19-year-old lanky intern in an oversized white lab coat with rolled sleeves, chest-high rubber waders, sticky notes stuck to sleeves and clipboard, slightly messy hair, cheerful distracted smile, a sample jar in one hand."),
    ("Charlie (Darwin's Hologram)", "Gentle elderly Victorian naturalist with a long white beard, bald crown, heavy brow, stooped posture, dark frock coat, holding a magnifying glass; rendered as a soft teal hologram with faint scan lines. Historical-only sheet: do NOT pass the Avram refs."),
    ("The Leak", "Semi-transparent humanoid made of slowly dripping water, smug half-lidded face, body edges blurring into mist; teal-grey tones; cartoon, not frightening."),
    ("The Drain", "Thin figure in an old-fashioned accountant's vest and visor, carrying a ledger, faint orange heat shimmer rising from it; sly expression; cartoon."),
    ("Spore", "Small round cheerful creature the size of a football, soft fuzzy surface with colour patches, big friendly eyes, tiny stubby limbs; three colour variants on one sheet; cute, never realistic or gross."),
    ("The Grinder", "Broad, stern coach in a dark tracksuit, whistle around the neck, stopwatch in hand, face like carved stone; standing with arms crossed."),
]
table(["Character", "Prompt body (append the shared suffix)"], [[a, b] for a, b in prompts], [0.2, 0.8], size=9)

# =====================================================================
# 4. CHAPTER MAP
# =====================================================================
H("3. Chapter Map & Lesson Breakdown", 1)
P("Nine chapters plus a Finale take The Organism from a leaky bubble to a thinking animal. Each chapter is one survival crisis, one organ system and one {c:SYSTEM ONLINE} card; the {c:STACK LINK} column names the {i:Build the Suit} chapter (or {i:Matter Kitchen} recap) it builds on.")
table(["No.", "Working Title", "Survival Crisis", "Anchor People", "Unlock", "STACK LINK"], [
    ["I", "The Leaky Bubble", "Insides diffuse into the sea; water rushes in and bursts the cell.", "Hooke, Leeuwenhoek", "MEMBRANE", "BtS III (Pascal, pressure); MK polarity recap"],
    ["II", "Power Plant", "Everything costs energy and The Drain takes a cut.", "Lavoisier, Pasteur, Peter Mitchell", "POWER (ATP)", "BtS IV (Joule, Carnot); BtS V (Volta's pile)"],
    ["III", "The Recipe and the Editor", "Copies decay; a recipe that cannot be copied dies with the cell.", "Darwin & Wallace, Mendel, Franklin, Watson & Crick, McClintock", "GENOME", "BtS III (Young, interference)"],
    ["IV", "The Merger", "Bacteria hit an energy-per-gene wall and cannot grow complex.", "Lynn Margulis", "PARTNERS", "BtS V (batteries in parallel); BtS IV (efficiency)"],
    ["V", "Too Big to Breathe", "Diffusion cannot supply the middle of a bigger body.", "Galileo, William Harvey", "PLUMBING", "BtS II (Galileo, square-cube); BtS IV (random walk)"],
    ["VI", "Crawling Out", "Land means no buoyancy, drying out and a new way to breathe.", "Mary Anning; Neil Shubin ({c:BONUS:})", "FRAME", "BtS I (Archimedes, ballast)"],
    ["VII", "Running Hot", "Cold slows chemistry; heat leaks through the surface.", "Claude Bernard, Max Kleiber", "THERMOSTAT", "BtS IV (Heat Management)"],
    ["VIII", "The Arms Race", "Spore keeps changing faster than defences can.", "Jenner, Pasteur, Fleming, Leigh Van Valen", "DEFENCES", "MK lock-and-key binding; BtS IV (statistics)"],
    ["IX", "Thinking Meat", "A big body needs fast signals; plain wires leak.", "Galvani, Ramón y Cajal & Golgi, Hodgkin & Huxley", "NERVES", "BtS V (frog legs, Ohm, cables)"],
    ["Finale", "Keep It Alive", "Every system at once, under every stress.", "Full cast", "{c:VIABLE ✓} organism", "All of the above"],
], [0.07, 0.15, 0.27, 0.2, 0.12, 0.19], size=8.5, caption="Table 2. Chapter overview (BtS = Build the Suit, MK = Matter Kitchen)")

# chapter data: (title, intro, toy, lessons[(code,name,crisis,mechanism,drama,mutation)], specimen)
CH = [
("Chapter I · The Leaky Bubble", "The Organism begins as a droplet of useful chemistry in a tide pool, and The Leak wants it evenly spread across the ocean. Avram has to build a wall that lets the right things through.", [
 ("I.1", "Oil and Water", "The Organism's insides drift away; The Leak grins.", "Hydrophobic self-assembly: lipid tails hide from water, so bilayers form with no blueprint.", "Hooke peers at cork and names \"cells\" for monks' rooms.", "{c:v1.1} Wall added. Wall does not have doors."),
 ("I.2", "Bigger Is Not Better", "A bigger bubble starves in the middle.", "Surface-to-volume: area grows as r², volume as r³; cells stay small or fold.", "Leeuwenhoek's homemade lenses reveal \"animalcules\" and the Royal Society doubts him.", "{c:v1.2} Shrunk self. Feels great."),
 ("I.3", "The Water Rush", "Pip moves the cell into fresh water; it swells and pops.", "Osmosis as water moving down its own concentration gradient; osmotic pressure; pumps and walls as fixes.", "Leeuwenhoek keeps sending letters; the doubters eventually look for themselves.", "{c:v1.3} Stopped exploding. Mostly."),
], "{b:Cold case: The Cork Monk Rooms.} Hooke's word \"cell\" is filed with a note: why are cells the size they are? Payoff in Chapter V when the diffusion wall explains it."),
("Chapter II · Power Plant", "Keeping the wall, pumps and chemistry running costs energy, and The Drain bills every step. Avram must turn food into usable power without burning the lab down.", [
 ("II.1", "Slow Fire", "Sugar burns in a flash; The Organism needs the same energy in small change.", "Respiration as slow, stepwise combustion; energy released in many small transfers.", "Lavoisier shows breathing is burning, measured with a guinea pig and ice.", "{c:v2.1} Stopped trying to eat fire."),
 ("II.2", "The Energy Coin", "Every job needs paying in the same currency.", "ATP as a rechargeable coin: making and spending it, coupling uphill reactions to downhill ones.", "Pasteur's fermentation fights: is life chemistry or something more?", "{c:v2.2} Now accepts one currency only."),
 ("II.3", "The Proton Dam", "Food energy cannot be stored as heat; The Drain takes it all.", "Chemiosmosis: pumping protons builds a gradient across a membrane; ATP synthase is a turbine.", "Peter Mitchell, mocked for years, runs his own lab in a Cornish house and wins.", "{c:v2.3} Built a dam. Turbine spins."),
 ("II.4", "Running on Empty (STRETCH)", "Oxygen runs out mid-chase.", "Fermentation as a backup: fast, wasteful, and why muscles burn.", "Pasteur finds yeast change behaviour with and without air.", "{c:v2.4} Backup generator installed. Smells like bread."),
], "{b:Mitchell's Cornish Lab.} A file on Glynn House, the private lab where chemiosmosis was defended. Cross-link: Chapter IV, where the dam turns out to belong to former bacteria."),
("Chapter III · The Recipe and the Editor", "A cell that cannot copy its recipe dies with it. Avram builds a copy machine, discovers that errors are both the danger and the engine, and meets Charlie.", [
 ("III.1", "Copy or Die", "Each copy of the recipe gets a little worse until The Organism fails.", "Error catastrophe: copy fidelity versus recipe length; why proofreading matters.", "Charlie's entrance: Darwin and Wallace reach selection independently and share the stage.", "{c:v3.1} Copies itself. Badly."),
 ("III.2", "Packets, Not Paint", "Blended traits would wash out every useful change.", "Discrete inheritance: genes as packets, dominant and recessive, ratios from crosses.", "Mendel's pea counts are ignored for 35 years.", "{c:v3.2} Traits no longer blend into beige."),
 ("III.3", "Photo 51", "Nobody can see the shape of the recipe molecule.", "X-ray diffraction as wave interference; a cross pattern means a helix; base pairing explains copying.", "Rosalind Franklin's data, Watson and Crick's model, and a credit dispute told fairly.", "{c:v3.3} Recipe is a twisted ladder. Copies both rails."),
 ("III.4", "Jumping Genes (STRETCH)", "Maize kernels show patterns no fixed recipe can make.", "Transposable elements: genomes rearrange themselves; regulation as an editor.", "Barbara McClintock, decades early, finally gets the Nobel at 81.", "{c:v3.4} Recipe edits itself. Concerning."),
], "{b:Charlie's Beetle Jar.} A collecting jar with a note about the time Darwin popped a beetle in his mouth to free a hand. Payoff in the Finale's {c:UNFINISHED BLUEPRINTS} card on the origin of life."),
("Chapter IV · The Merger", "The Organism is stuck: bigger, more complex cells need more power per gene than any bacterium can make. The answer is a hostile takeover that turned into a partnership.", [
 ("IV.1", "The Energy-per-Gene Wall", "Adding genes costs power The Organism cannot generate.", "Power scales with membrane area; complexity needs more membrane, so bacteria stay small.", "Margulis's paper is rejected about fifteen times.", "{c:v4.1} Hit a ceiling. Literally."),
 ("IV.2", "Swallowed, Not Digested", "A predator cell eats a bacterium and something odd happens.", "Endosymbiosis: mitochondria as kept bacteria; evidence from their own DNA, double membranes and division.", "Margulis versus the textbook consensus; the evidence wins.", "{c:v4.2} Gained a lodger. Lodger pays rent in ATP."),
 ("IV.3", "Solar Partners", "The Organism wants to live on light.", "Chloroplasts as captured photosynthesisers; two partnerships, one cell.", "Margulis extends the idea and is proven right on chloroplasts.", "{c:v4.3} Solar panels added. Came pre-installed with bacteria."),
], "{b:The Fifteen Rejections.} Margulis's rejection pile filed as a cold case: which parts of her bigger claims are still argued about? Cross-link to Chapter II's Proton Dam."),
("Chapter V · Too Big to Breathe", "A multicellular Organism grows past a millimetre and its centre suffocates. Diffusion is too slow, so Avram has to invent plumbing.", [
 ("V.1", "The Square-Cube Wall", "Doubling size quadruples surface but octuples volume.", "Galileo's square-cube law applied to living bodies; why giants need thick bones and folded surfaces.", "Galileo's {i:Two New Sciences} argument about giant bones.", "{c:v5.1} Grew. Regrets it."),
 ("V.2", "Diffusion Is a Drunk Walk", "Oxygen takes seconds to cross a cell and hours to cross a finger.", "Diffusion time grows as distance squared, t ∝ x²; anything beyond ~1 mm needs bulk flow.", "Leeuwenhoek's cold case reopens: cell size explained.", "{c:v5.2} Stopped waiting for oxygen to walk."),
 ("V.3", "Gills", "Water holds little oxygen; The Organism needs to grab more.", "Surface area plus countercurrent exchange; why gills are feathery and flow runs opposite.", "Pip installs the gills backwards; Mira lets the data speak.", "{c:v5.3} Gills fitted. Pip fitted them twice."),
 ("V.4", "The Pump and the Pipes", "Blood sloshes but does not circulate.", "Hearts as pumps, closed circulation, pressure and flow, why capillaries are thin.", "William Harvey measures blood volume and topples a 1,400-year-old theory.", "{c:v5.4} Now has plumbing. And a pulse."),
], "{b:Harvey's Arithmetic.} Harvey's estimate of blood pumped per hour versus the weight of the body. It closes Chapter I's Cork Monk Rooms cold case."),
("Chapter VI · Crawling Out", "The Organism climbs onto the beach. Air is rich in oxygen but it dries everything out, and nothing holds you up anymore.", [
 ("VI.1", "Losing the Float", "On land, weight is no longer cancelled by buoyancy.", "Buoyancy loss; skeleton as a lever and column system; why limbs sit under the body.", "Mary Anning digs marine reptiles from Lyme Regis cliffs and gets little credit.", "{c:v6.1} Installed scaffolding. Wobbly."),
 ("VI.2", "Air Is Better, Except", "Air holds about 30 times more oxygen than water, but it dries surfaces.", "Air versus water O₂, lungs as internal moist surfaces, waterproof skin.", "{c:BONUS:} Neil Shubin's team finds {i:Tiktaalik} by predicting which rock to search.", "{c:v6.2} Breathes air. Stopped drying out. Mostly."),
 ("VI.3", "The Portable Pond", "Eggs laid on land shrivel.", "The amniotic egg: shell, membranes and stored water as a private pond.", "Anning's finds help prove extinction is real.", "{c:v6.3} Packed its own pond for the kids."),
], "{b:Anning's Ichthyosaur.} Her first big find, filed with what the cliff layers implied about deep time. Cross-link to Charlie (Chapter III)."),
("Chapter VII · Running Hot", "Cold slows every reaction, so The Organism decides to run warm. The Drain is delighted: heat pours out through every square centimetre.", [
 ("VII.1", "Warm Chemistry", "At dawn the cold Organism is too slow to escape The Grinder.", "Reaction rates rise with temperature; endothermy as a fixed operating point; homeostasis.", "Claude Bernard's \"internal environment\".", "{c:v7.1} Set thermostat. Bill pending."),
 ("VII.2", "Mice Burn Faster", "A small warm animal must eat constantly.", "Metabolic rate scales as M{s:3/4} (Kleiber), not with surface or mass alone; heat loss versus heat production.", "Max Kleiber's cattle-and-mice data in 1930s California.", "{c:v7.2} Eats more. Complains less."),
 ("VII.3", "Heat Exchangers and Four Chambers", "Feet freeze and blood mixes.", "Countercurrent heat exchange; the four-chamber heart separates high-pressure body flow from low-pressure lungs.", "Pip mixes the two circuits; Mira concedes his insulation idea.", "{c:v7.3} Four chambers. Warm toes."),
], "{b:Kleiber's Mouse-to-Elephant Line.} One straight line on a log plot from mouse to elephant. Payoff in the Finale's {c:UNFINISHED BLUEPRINTS} card on why we age."),
("Chapter VIII · The Arms Race", "Spore arrives, cheerful and constantly changing. The Organism needs defences that can tell self from not-self and learn, without attacking itself.", [
 ("VIII.1", "Walls and Alarms", "Spore gets in; something must notice.", "Barriers and innate defences: pattern recognition, inflammation as an alarm.", "Jenner notices that milkmaids who had cowpox escaped smallpox.", "{c:v8.1} Alarm installed. Very loud."),
 ("VIII.2", "Self or Not-Self", "Defenders attack Spore and occasionally The Organism.", "Molecular shape recognition; random receptor generation with self-reactive cells removed; autoimmunity as the cost.", "Pasteur's chicken-cholera accident leads to attenuated vaccines (history only).", "{c:v8.2} Stopped punching itself. Mostly."),
 ("VIII.3", "Memory", "The second attack is as bad as the first.", "Adaptive memory: clonal expansion and faster second responses; vaccination as a rehearsal.", "Jenner's work spreads worldwide; smallpox is eventually eradicated.", "{c:v8.3} Remembers faces. Holds grudges."),
 ("VIII.4", "The Red Queen (STRETCH)", "Every defence gets beaten eventually.", "Coevolution: running to stay in place; Fleming's penicillin and why resistance evolves.", "Fleming's mouldy dish; Leigh Van Valen's Red Queen paper.", "{c:v8.4} Running. Still here."),
], "{b:Fleming's Mouldy Plate.} The famous dish, filed with his warning about resistance in his Nobel lecture. Cross-link to Chapter III (mutation as engine)."),
("Chapter IX · Thinking Meat", "The Organism is big, warm and defended, but slow to react. It needs signals that travel fast and far without fading.", [
 ("IX.1", "Frog Legs Again", "A twitch travels; what carries it?", "Bioelectricity: ion gradients make a voltage across the membrane.", "Galvani's frog legs and his argument with Volta.", "{c:v9.1} Has electricity. Twitchy."),
 ("IX.2", "The Leaky Cable", "A signal on a wet wire fades within millimetres.", "Cable leakage, resistance and the need for regeneration; ion pumps as battery chargers.", "Ramón y Cajal and Golgi share a Nobel and disagree on stage.", "{c:v9.2} Signal fades. Annoying."),
 ("IX.3", "The Spike", "The message must arrive at full strength every time.", "Action potentials: voltage-gated sodium and potassium channels, all-or-nothing firing; Nernst potentials.", "Hodgkin and Huxley measure the squid giant axon.", "{c:v9.3} Fires on all or nothing."),
 ("IX.4", "Myelin and the 20% Tax", "Faster signals need either fat wires or something clever; brains are expensive.", "Myelin insulation and jumping conduction; the brain's ~20% energy budget.", "Wartime pause and return of Hodgkin and Huxley's work; a Nobel in 1963.", "{c:v9.4} Thinks fast. Eats a fifth of lunch."),
], "{b:The Squid Axon.} A file on why a giant nerve made the measurements possible. Payoff in the Finale's {c:UNFINISHED BLUEPRINTS} card on how a brain makes a mind."),
]
H("3.1 Chapter-by-chapter breakdown", 2)
P("Lesson codes follow the {i:Build the Suit} convention (chapter.lesson). STRETCH lessons are harder and stay on the required path, matching the house rule; if playtesting shows one is too hard, it can move to the booster shelf (Section 4.1).", size=10)
for title, intro, lessons, spec in CH:
    H(title, 3)
    P(intro, size=10)
    table(["Lesson", "Crisis / Hook", "Mechanism Derived", "Anchor Drama", "MUTATION LOG"],
          [[f"{c}\n{n}", cr, me, dr, mu] for (c, n, cr, me, dr, mu) in lessons], [0.14, 0.2, 0.28, 0.21, 0.17], size=8.5)
    P("{t:SPECIMEN DRAWER:} " + spec, size=9.5, after=8)

H("Finale · Keep It Alive", 3)
P("All nine systems run together under every stress at once. The Finale has three parts:", size=10)
table(["Part", "What happens"], [
    ["KILL ONE SYSTEM", "A cascade predictor: Mira switches off one organ system and Avram predicts what fails next, and in what order. Three undo tokens let him retract a wrong prediction."],
    ["ALL-UP TEST", "An all-chapters checkride drawing from every chapter's MIRA ASKS pool."],
    ["UNFINISHED BLUEPRINTS", "All {c:BONUS:} cards on open questions: the origin of life, why we age, how a brain makes a mind, and the minimum genome. Each pays off a cold case from the SPECIMEN DRAWER."],
    ["Cameo (optional)", "{c:BONUS:} one short Vera/suit cameo from {i:Build the Suit}, if approved (Question 6)."],
], [0.24, 0.76], size=9.5)
callout("9 chapters or 8? Recommendation: keep 9", [
    "Merging VIII (defences) and IX (nerves) would save roughly four lessons of art and scripting. It would also cram two unrelated mechanisms (molecular recognition and electrical signalling) into one chapter, break the one-crisis-per-chapter rhythm and overload one checkride pool. {b:Recommendation: keep 9 chapters plus the Finale.} If budget gets tight, the cheaper cut is dropping STRETCH lesson VIII.4 to the booster shelf.",
], "amber")

# =====================================================================
# 5. TOYS
# =====================================================================
H("4. Interactive Toys & Field Trials Plan", 1)
P("Each chapter has one signature Toy (the lesson-level Toys reuse it with different goals). Every Toy has a goal Avram can fail, a par to beat, and a {b:Break-One-Rule} switch that turns off one law of nature so he can watch the system collapse. Each Toy pairs with a Field Trial: a 3–5 minute applied challenge in a new Tidewell setting, with zero multiple choice.")
table(["Toy", "Fail-able Goal & Par", "Break-One-Rule Switch", "Paired Field Trial (3–5 min)"], [
    ["BUBBLE BUILDER", "Keep the cell intact for 60 s across salinity shifts; par: fewest pumps used.", "Turn off the hydrophobic effect: lipids stop self-assembling.", "Tide-pool evaporation: keep a cell alive while the pool gets saltier."],
    ["PROTON DAM", "Make 100 ATP from one sugar budget; par: highest efficiency.", "Make the membrane leak protons.", "Power the reef lights at night from a mat of cells."],
    ["COPY MACHINE", "Copy a recipe ten generations without failure; par: longest recipe kept.", "Turn off proofreading.", "Trace an inherited trait across a family of tank fish."],
    ["MERGER LAB", "Grow the most complex cell on a fixed energy budget; par: most genes powered.", "Kick the partners out.", "Design a coral-and-algae partnership that survives a heat wave."],
    ["GROW THE BLOB", "Grow the biggest body whose centre still gets oxygen; par: largest size.", "Turn off the pump (diffusion only).", "Size a gill for a sluggish versus a fast reef fish."],
    ["BEACH LANDING", "Get The Organism across the beach to the next pool; par: least water lost.", "Turn off the skeleton (buoyancy only).", "Plan a nest that keeps eggs from drying on the savanna deck."],
    ["THERMOSTAT", "Hold 37 °C through a day–night cycle; par: least food burned.", "Remove countercurrent exchange.", "Keep a small mammal warm through a cold night on the savanna deck."],
    ["FORTRESS", "Stop three Spore waves without self-damage; par: lowest friendly fire.", "Turn off self-tolerance.", "Explain to a worried visitor why a second exposure is milder (diagram-based, no MC)."],
    ["SIGNAL RACE", "Get a signal head to tail in time; par: fastest with least energy.", "Remove the myelin.", "Time a reflex chain for a diving reef predator."],
], [0.17, 0.29, 0.22, 0.32], size=8.5, caption="Table 3. Signature Toys and Field Trials")
callout("Decision: Field Trials from Chapter I", [
    "{i:Build the Suit} added Field Tests from Chapter II onward, which left Chapter I with a different tab set. {b:Recommendation: build Field Trials from Chapter I} so every lesson has the same tabs and there is no retrofit debt later.",
], "teal")
H("4.1 Booster shelf for STRETCH lessons", 2)
P("STRETCH lessons stay required by default. If playtesting shows one is too hard, it moves to an optional shelf without losing content. Proposed name: {b:Field Upgrades} (alternative: {b:Side Evolutions}). Weapon-style names are avoided. The label is a single constant, so renaming it later is one edit.")

# =====================================================================
# 6. MIRA ASKS
# =====================================================================
H("5. MIRA ASKS Checkride Architecture", 1)
P("MIRA ASKS is the biology version of VERA ASKS: an independent, no-scratch-pad test per chapter run by Mira in her examiner look. Each run is one dive into a Tidewell zone; right answers keep The Organism thriving, wrong answers stress it, and the run never ends early. There is no timer.")
table(["Tier", "Zone & Conditions", "What it tests", "Draw / Pass", "Unlock"], [
    ["1 · Tide Pool", "0 m, 25 °C, shifting salinity", "Recognition and direct application of the chapter's mechanism.", "5 drawn, pass 4", "Open once all chapter lessons are done"],
    ["2 · Reef", "30 m, about 4 atm, cooler and dimmer", "Combining two ideas or iterating a calculation.", "4 drawn, pass 3", "Clear Tide Pool"],
    ["3 · Savanna", "35 °C, dry air, strong sun", "Creative construction plus limits: where the mechanism breaks.", "3 drawn, pass 2", "Clear Reef; clearing certifies {c:VIABLE ✓}"],
    ["4 · Deep Vent (CLOAKED)", "2,500 m, 250 atm, 350 °C black smoker", "Mira argues back ({c:argue}): defend a design against her retort.", "3 drawn of 4, pass 2", "Appears only after a perfect Savanna run"],
], [0.17, 0.22, 0.29, 0.14, 0.18], size=8.5, caption="Table 4. Checkride tier ladder (draw/pass mirrors VERA ASKS)")
H("5.1 Animated splash (2.5 s, pure HTML/Canvas)", 2)
bullets([
    "The Organism of the current chapter dives (or crawls, from Chapter VI on) into the chosen zone. The water darkens with depth, pressure rings tighten around it and a temperature gauge rises; on Deep Vent a black-smoker plume billows up behind it.",
    "Drawn entirely in Canvas with no video files; total length 2.5 s.",
    "{c:SKIP →} button, plus tap, Space, Enter or Esc to skip at any time.",
    "{c:prefers-reduced-motion}: a single still frame of the zone, no animation.",
])
H("5.2 Formats, economy and randomisation", 2)
table(["Element", "Rule"], [
    ["Formats", "{c:tools} (pick your tools), {c:commit} (commit, then see), {c:bug} (find Pip's bug), {c:plan} (order the steps), {c:mc} (multiple choice with exactly four traps), {c:argue} (Deep Vent only)."],
    ["The four MC traps", "Close-but-wrong; true but irrelevant; a special case or hidden assumption passed off as the general rule; goofy and Mira-dismissive."],
    ["Economy", "100 fuel per run; one hint per question costs 25 fuel and caps that question's credit at half. Hint lines are sarcastic."],
    ["Numbers", "Seeded RNG (same seed replays the same run); every numeric item recomputed over 200 seeds (no NaN or infinity, plausible magnitudes, correct unit). Answers need a number plus a unit from a picker with distractors."],
    ["Heavy-math flag", "{c:heavy: 1} plus a {c:heavyNote} in the item data only, never shown to Avram. Surfaced in a Heavy-Math Quick Index in the review PDFs."],
    ["Expected hot spots", "Logs and doubling time; drug half-lives; pH; M{s:3/4} scaling; diffusion distance ∝ √t; Hardy–Weinberg quadratics; Nernst logs."],
], [0.22, 0.78], size=9.5)
H("5.3 Day-1 M1 engineering commitments", 2)
callout("Built in from the first commit, not retrofitted", [
    "• Offline vendored KaTeX with the {c:mhchem} extension for chemical equations; zero CDN calls.",
    "• {c:tests/verify_answers.py}: a {c:sympy} answer-key gate that recomputes every stored answer before release.",
    "• Strict badge audit (every {c:SYSTEM ONLINE} and {c:VIABLE ✓} stamp traceable to a real completion).",
    "• {c:?from=} return links so LAB CARDS opened from MIRA ASKS return to the checkride.",
    "• A {c:--banner-h} CSS variable so the top banner never covers content.",
    "• {c:SHOW ANSWERS} and {c:PLUG THEM IN} review modes for the owner.",
    "• Four-viewport Playwright QA (iPad landscape, iPad portrait, small tablet, desktop).",
    "• Dual art backups (repo plus persistent store) and clean-clone releases.",
], "teal")

# =====================================================================
# 7. ANCHOR TEXT, REPO
# =====================================================================
H("6. Anchor Text, Repository & Hosting Plan", 1)
H("6.1 Anchor-text recommendation", 2)
P("Unlike {i:Build the Suit}, which follows one book chapter by chapter, {i:Keep It Alive} works best with {b:no single book as its spine}: the crisis-driven order cuts across any one author's structure. Two reference sources are proposed:")
bullets([
    "{b:Neil Shubin, }{i:Your Inner Fish}{b:}: reference source for Chapters V–VII (body plan, crawling out, running hot).",
    "{b:Nick Lane, }{i:The Vital Question}{b:}: background for Chapters II and IV (proton gradients, the energy-per-gene wall, endosymbiosis).",
])
P("Both are paraphrased only, never quoted at length (the repo is public). Material from these sources that goes beyond the core lesson uses the {c:BONUS:} cue alone, as an internal marker.")
H("6.2 Repository & hosting", 2)
table(["Item", "Value"], [
    ["Repository", "{c:https://github.com/albucur/keep-it-alive} (public)"],
    ["Live site", "{c:https://albucur.github.io/keep-it-alive/index.html} (GitHub Pages from {c:main}, root folder)"],
    ["Jekyll", "{c:.nojekyll} at the root"],
    ["Offline cache name", "{c:kia-vN} (bumped every release)"],
    ["Build label", "{c:KIA_BUILD}"],
    ["Save key", "{c:kia.v1} (local storage, versioned)"],
    ["Publishing", "Owner approves before anything goes to {c:main}; no tokens or passwords in any file."],
], [0.26, 0.74], size=9.5)

# =====================================================================
# 8. OPEN QUESTIONS
# =====================================================================
page_break()
H("7. Open Questions for Approval (Reply by Number)", 1)
P("Reply with the question number and your choice, or say {b:\"use defaults\"} to accept every default below. Nothing is scripted, drawn or coded until these are settled.")
Q = [
    ("Hub artifact: one evolving creature, or a multi-organism biodome?", "Single evolving creature (The Organism).", "Single evolving creature"),
    ("Ghost guide: Charlie (Darwin) or Lynn Margulis?", "Charlie (Darwin) as the hologram guide, introduced in Ch III; Margulis as the Ch IV star.", "Charlie from Ch III; Margulis stars in Ch IV"),
    ("Anchor book: none as spine, {i:Your Inner Fish}, or another?", "None as spine; Shubin as the Ch V–VII source (Lane as Ch II and IV background).", "No spine; Shubin for Ch V–VII"),
    ("Chapter count: 9 chapters + Finale, or merge VIII and IX for 8 + Finale?", "9 chapters + Finale.", "9 + Finale"),
    ("Checkride tier ladder: Tide Pool → Reef → Savanna → Deep Vent, or an alternative (e.g. Petri Dish → Pond → Rainforest → Mars Colony)?", "Tide Pool → Reef → Savanna → Deep Vent.", "Tide Pool → Reef → Savanna → Deep Vent"),
    ("{i:Build the Suit} crossover cameo in the Finale?", "One {c:BONUS:} cameo only.", "One {c:BONUS:} cameo"),
    ("Repo slug: {c:albucur/keep-it-alive} (public, GitHub Pages)?", "Yes.", "{c:albucur/keep-it-alive}"),
    ("Field Trials from Chapter I?", "Yes; build from Ch I to avoid retrofit debt.", "Yes, from Ch I"),
    ("Booster shelf name (if a STRETCH lesson moves off the required path)?", "\"Field Upgrades\".", "Field Upgrades"),
    ("Avram art references: reuse {c:refs/avram-arena-drums.png} and {c:refs/avram-bunk-stretch.png} from {c:albucur/physics-workshop}?", "Yes.", "Reuse both refs"),
]
table(["#", "Question", "Recommendation", "Default if you say \"use defaults\""],
      [[str(i + 1), q, r, d] for i, (q, r, d) in enumerate(Q)], [0.05, 0.43, 0.29, 0.23], size=9.5)
callout("What happens after approval", [
    "M1 starts with the repo scaffold (engine, offline cache, tests, THE TANK hub) and the eight model sheets, then Chapter I end to end. Content is written one chapter at a time, each reviewed before the next begins.",
], "amber")

doc.core_properties.title = "Keep It Alive — Milestone 0 Concept Proposal"
doc.core_properties.author = "Alex Bucur"
doc.core_properties.subject = "M0 Concept Proposal"
doc.save("/workspace/m0-proposal/Keep-It-Alive-M0-Proposal.docx")
print("saved")
