# Builds ch1-script.md, ch1-checkride-plan.md and the Word review pack from ch1_content.py
import re, sys, os, math, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import ch1_content as C
from docx import Document
from docx.shared import Pt, RGBColor, Cm, Emu
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_BREAK
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_CELL_VERTICAL_ALIGNMENT
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

OUT = "/workspace/ch1-plan"
WHO = {"n": "CONSOLE", "a": "AVRAM", "v": "MIRA", "f": "PIP"}
FMT_NAME = {"tools": "PICK YOUR TOOLS", "commit": "COMMIT, THEN SEE", "bug": "FIND PIP'S BUG", "plan": "PLAN THE DIVE", "mc": "MULTIPLE CHOICE (4 traps)", "argue": "MIRA ARGUES BACK"}
TIER_NAME = {t[0]: t[1] for t in C.TIERS}

# =============================================================== stats
n_panels = sum(len(l["panels"]) for l in C.LESSONS)
n_lab = sum(1 for l in C.LESSONS for p in l["panels"] if p["set"] == "Lab")
n_hist = n_panels - n_lab
n_cards = sum(len(l["cards"]) for l in C.LESSONS)
n_dep = sum(1 for l in C.LESSONS for c in l["cards"] if c["kind"] == "DEPRECATED")
def tier_stats():
    rows = []
    for key, name, *_ in C.TIERS:
        its = [i for i in C.ITEMS if i[1] == key]
        n = sum(1 for i in its if i[5] == "N"); c = len(its) - n
        rows.append((name, len(its), n, c, 100 * n / len(its), 100 * c / len(its), sum(i[7] for i in its)))
    return rows
FMTS = ["tools", "commit", "bug", "plan", "mc", "argue"]
def fmt_counts():
    out = {}
    for key, *_ in C.TIERS:
        out[key] = {f: sum(1 for i in C.ITEMS if i[1] == key and i[2] == f) for f in FMTS}
    return out

# global panel ids
gid = 0
for l in C.LESSONS:
    for i, p in enumerate(l["panels"]):
        gid += 1; p["gid"] = f"p{gid:02d}"; p["num"] = f"{l['code']} P{i+1:02d}"

# =============================================================== markdown
def md(t):
    t = re.sub(r"\{[bat]:([^{}]*)\}", r"**\1**", t)
    t = re.sub(r"\{i:([^{}]*)\}", r"*\1*", t)
    t = re.sub(r"\{c:([^{}]*)\}", r"`\1`", t)
    return t
def plain(t):
    return re.sub(r"\{[bicsuat]:([^{}]*)\}", r"\1", t)
def mtable(headers, rows):
    out = ["| " + " | ".join(headers) + " |", "|" + "|".join("---" for _ in headers) + "|"]
    for r in rows: out.append("| " + " | ".join(md(str(x)).replace("\n", "<br>").replace("|", "\\|") for x in r) + " |")
    return "\n".join(out) + "\n"
def line_md(w, x, t):
    return f"- `{w}`" + (f" [{x}]" if x else "") + f": {t}"
def card_js(c, code):
    o = dict(id=c["id"], ch=1, sub=code, kind=c["kind"], title=c["title"], plain=plain(c["plain"]), eq=c["eq"],
             sym=[{"s": s, "m": m, "u": u} for s, m, u in c["sym"]], who=plain(c["who"]), when=c["when"], limits=c["limits"],
             stack=c["stack"], bonus=c["bonus"], badge="SCALAR", deep=c["deep"])
    return json.dumps(o, ensure_ascii=False, indent=1)

S = []
S.append("# Keep It Alive · Chapter I Script: The Leaky Bubble\n")
S.append("Owner: Alex Bucur · Learner: Avram (14) · Draft for approval, Sunday Dec 13, 2026 (ET) · Aligned to the M0 proposal approved Dec 13, 2026. Planning only: no app code, no art, no full checkride items.\n")
S.append(f"Totals: 3 lessons · {n_panels} story panels ({n_lab} lab, {n_hist} historical-only) · 3 Toy modes · 3 Field Trials · {n_cards} LIFE CODE cards ({n_dep} DEPRECATED) · 3 MUTATION LOGs · 3 SPECIMEN DRAWER records.\n")
S.append("## 0. Chapter-Wide Decisions\n")
S.append(mtable(["Decision", "Value"], C.DECISIONS))
S.append("**LAB SUFFIX (append to every lab prompt):** " + C.LAB_SUFFIX + "\n")
S.append("**HIST SUFFIX (append to every historical-only prompt):** " + C.HIST_SUFFIX + "\n")
for li, l in enumerate(C.LESSONS, 1):
    S.append(f"## {li}. Lesson {l['code']} · {l['title']}\n")
    S.append(mtable(["Field", "Value"], [["Crisis", l["crisis"]], ["Mechanism derived", l["mechanism"]], ["Anchor drama", l["anchor"]], ["Unlock", l["unlock"]], ["STACK LINK", l["stack"]]]))
    S.append(f"### {li}.1 Story panels ({len(l['panels'])})\n")
    for p in l["panels"]:
        S.append(f"#### {p['num']} · {p['gid']} · {p['set']}\n")
        S.append(f"- **Image prompt (4:3):** {p['prompt']} + {'LAB' if p['set']=='Lab' else 'HIST'} SUFFIX")
        S.append(f"- **alt:** {p['alt']}")
        S.append("- **lines:**")
        for w, x, t in p["lines"]: S.append("  " + line_md(w, x, t))
        S.append("")
    t = l["toy"]
    S.append(f"### {li}.2 Interactive Toy: {t['name']}\n")
    S.append(mtable(["Field", "Spec"], [["Hook", "`" + t["hook"] + "`"], ["Fail-able goal", t["goal"]], ["Fail state", t["fail"]], ["Controls", t["controls"]], ["Constraints", t["constraints"]], ["Hidden / derived quantity", t["hidden"]], ["Par & stars", t["par"]], ["Break-One-Rule switch", f"**{t['breakrule'][0]}**: {t['breakrule'][1]}"]]))
    S.append("**Missions**\n"); S.append(mtable(["#", "Mission", "Goal & pass condition"], t["missions"]))
    S.append("**Deterministic hook API** (`" + t["hook"] + "`)\n"); S += ["- `" + a.split(" → ")[0] + "`" + (" → " + " → ".join(a.split(" → ")[1:]) if " → " in a else "") for a in t["api"]]; S.append("")
    S.append("**Math verified by tests/verify_answers.py (calculus-free)**\n"); S.append(mtable(["Quantity", "Equation", "Worked check"], t["math"]))
    f = l["ft"]
    S.append(f"### {li}.3 Field Trial: {f['name']}\n")
    S.append(mtable(["Field", "Spec"], [["Setting", f["setting"]], ["Goal", f["goal"]], ["Direct manipulation (no MC)", f["controls"]], ["Hidden quantity", f["hidden"]], ["Stars", f["scoring"]], ["Time", f["time"]], ["Lines", f["lines"]], ["Verified numbers", f["check"]]]))
    S.append(f"### {li}.4 LIFE CODE cards ({len(l['cards'])})\n")
    for c in l["cards"]:
        S.append(f"#### `{c['id']}` · {c['kind']} · {md(c['title'])}\n")
        S.append(f"- **LITE:** {md(c['plain'])} Readable form: {c['eqp']}")
        S.append(f"- **DEEP CODE:** `{c['eq']}`. {c['deep']}" if c["deep"] else f"- **DEEP CODE:** `{c['eq']}`.")
        S.append("- **Badge:** SCALAR (no vector badge)")
        S.append("```js\n" + card_js(c, l["code"]) + "\n```\n")
    g = l["log"]
    S.append(f"### {li}.5 MUTATION LOG {g['version']} · {g['title']}\n")
    S.append(mtable(["Entry", "Text"], g["entries"]))
    o = g["online"]
    S.append(f"**{o['card']}** · ONLINE: {o['on']} · OFFLINE: {o['off']} · NEXT: {o['next']}\n")
S.append("## 4. LIFE CODE Deck Summary & Badge Audit\n")
rows = []
for l in C.LESSONS:
    for c in l["cards"]:
        rows.append([c["id"], l["code"], c["kind"], plain(c["title"]), "SCALAR", "No", "Yes" if c["bonus"] else "—"])
S.append(mtable(["id", "Lesson", "Kind", "Title", "Badge", "Vector badge?", "BONUS line"], rows))
S.append("Audit: every Chapter I quantity (P, A/V, r_max, J, q, n, f, Π, C, V, ε, N) is a scalar. J is used only as a magnitude normal to the membrane, so it carries no vector badge. Zero vector badges in Chapter I.\n")
S.append("## 5. SPECIMEN DRAWER\n")
for d in C.DRAWER:
    S.append(f"### {d['type']} · {d['title']} (`{d['id']}`, unlock {d['unlock']})\n")
    for b in d["body"]: S.append("- " + md(b))
    S.append(f"- Hook line: {d['hook']}\n")
S.append("## 6. Mira's Arc & Callbacks\n")
S.append(mtable(["Beat", "Expression", "What happens"], C.MIRA_ARC))
S.append("**Callbacks planted in Chapter I**\n"); S += ["- " + c for c in C.CALLBACKS]; S.append("")
S.append("## 7. Verification Manifest (tests/verify_answers.py)\n")
VER = []
for l in C.LESSONS:
    for q, e, w in l["toy"]["math"]: VER.append([l["code"] + " Toy", q, e, w])
    VER.append([l["code"] + " Field Trial", l["ft"]["name"], "see spec", l["ft"]["check"]])
S.append(mtable(["Where", "Quantity", "Equation", "Expected"], VER))
S.append("## 8. Art & Build Notes\n")
S.append(mtable(["Panel", "File", "Setting", "alt"], [[p["num"], f"assets/art/ch1/{p['gid']}.webp", p["set"], p["alt"]] for l in C.LESSONS for p in l["panels"]]))
S.append("## 9. OPEN QUESTIONS (defaults used)\n")
S.append("Reply by number, or say \"use defaults\".\n")
for i, (q, d) in enumerate(C.OPEN_Q, 1): S.append(f"{i}. {q} **Default:** {d}")
open(f"{OUT}/ch1-script.md", "w").write("\n".join(S) + "\n")

# checkride md
K = []
K.append("# Keep It Alive · Chapter I MIRA ASKS Checkride Plan\n")
K.append("Owner: Alex Bucur · Learner: Avram (14) · Plan for approval only: no JS items yet. Item schema follows the VERA ASKS authoring guide (`id, tier, fmt, gen(R), text, mira, cards, ask, opts, follow, predict, lines, bad, steps, decoys, built, sol, insight, wrong, hint, snark, heavy, heavyNote`).\n")
K.append("## 1. Tiers, runs and passes\n")
K.append(mtable(["Tier", "Zone & conditions", "Tests", "Pool", "Draw", "Pass", "Unlock"], [[t[1], t[2], t[3], str(sum(1 for i in C.ITEMS if i[1]==t[0])), str(t[4]), str(t[5]), t[6]] for t in C.TIERS]))
K.append("House rules applied: no scratch pad, units on every numeric answer (picker with distractors), one hint per question (25 fuel, caps credit at half), seeded numbers recomputed over 200 seeds, every miss gets Mira's named-mistake explanation, harder tiers combine Chapter I ideas with the Build the Suit stack (Pascal, scaling) since there is no earlier biology chapter.\n")
K.append("## 2. Item plan by tier\n")
for key, name, *_ in C.TIERS:
    K.append(f"### {name}\n")
    K.append(mtable(["ID", "Format", "Title", "Concept / mechanism", "N/C", "Units", "heavy", "heavyNote (data only)", "Trap / twist", "LIFE CODE"],
                    [[i[0], i[2], i[3], i[4], i[5], i[6], str(i[7]), i[8] or "—", i[9], i[10]] for i in C.ITEMS if i[1] == key]))
K.append("## 3. Calibration matrix\n")
ts = tier_stats()
K.append(mtable(["Tier", "Items", "Numeric", "Conceptual", "Numeric %", "Conceptual %", "Heavy"], [[a, b, c, d, f"{e:.0f}%", f"{g:.0f}%", h] for a, b, c, d, e, g, h in ts]))
n13 = sum(r[2] for r in ts[:3]); t13 = sum(r[1] for r in ts[:3])
K.append(f"Tiers 1–3 combined: {n13}/{t13} numeric = {100*n13/t13:.0f}% (target 75–82%). Deep Vent: {ts[3][3]}/{ts[3][1]} conceptual = {ts[3][5]:.0f}% (target ≈ 67%).\n")
K.append("## 4. Format distribution\n")
fc = fmt_counts()
K.append(mtable(["Tier"] + FMTS + ["Total"], [[TIER_NAME[k]] + [str(fc[k][f]) for f in FMTS] + [str(sum(fc[k].values()))] for k in fc] + [["All"] + [str(sum(fc[k][f] for k in fc)) for f in FMTS] + [str(len(C.ITEMS))]]))
K.append("## 5. Heavy-Math Quick Index (data-only flag, never shown to Avram)\n")
K.append(mtable(["ID", "Tier", "Format", "heavyNote"], [[i[0], TIER_NAME[i[1]], i[2], i[8]] for i in C.ITEMS if i[7]]))
K.append("## 6. Animated splash spec (2.5 s, pure HTML/Canvas)\n")
K.append(mtable(["Zone", "Depth", "Pressure", "Temp gauge", "Light", "Pressure rings", "Motion", "Palette"], C.SPLASH))
K.append("The Chapter I diver is the Organism itself: a glossy amber-walled bubble with teal interior and coral specks. It never changes size with depth (a water-filled cell barely compresses), which the Reef decoy gas bubble makes visible. SKIP → button plus tap, Space, Enter or Esc; prefers-reduced-motion shows one still frame per zone; no video files.\n")
open(f"{OUT}/ch1-checkride-plan.md", "w").write("\n".join(K) + "\n")

# =============================================================== DOCX
SLATE = "0F2937"; TEAL = "0D9488"; AMBER = "D97706"; BODY = "1F2937"; MUTED = "4B5563"
TEAL_BG = "F0FDFA"; AMBER_BG = "FFFBEB"; ALT = "F3F7F8"; GRID = "D1D9DE"; FONT = "Calibri"; MONO = "Consolas"
rgb = lambda h: RGBColor.from_string(h)
doc = Document()
sec = doc.sections[0]
sec.page_width, sec.page_height = Cm(21.59), Cm(27.94)
sec.left_margin = sec.right_margin = Cm(2.0); sec.top_margin = Cm(2.0); sec.bottom_margin = Cm(1.9)
sec.header_distance = Cm(0.9); sec.footer_distance = Cm(0.8)
TEXT_W = sec.page_width - sec.left_margin - sec.right_margin
st = doc.styles
n = st["Normal"]; n.font.name = FONT; n.font.size = Pt(10.5); n.font.color.rgb = rgb(BODY)
n.element.rPr.rFonts.set(qn("w:eastAsia"), FONT)
n.paragraph_format.space_after = Pt(6); n.paragraph_format.line_spacing = 1.12
for name, size, color, before, after in [("Heading 1", 18, SLATE, 18, 8), ("Heading 2", 13.5, TEAL, 14, 5), ("Heading 3", 11.5, SLATE, 10, 4)]:
    h = st[name]; h.font.name = FONT; h.font.size = Pt(size); h.font.bold = True; h.font.italic = False; h.font.color.rgb = rgb(color)
    rpr = h.element.get_or_add_rPr(); rf = rpr.find(qn("w:rFonts"))
    if rf is None: rf = OxmlElement("w:rFonts"); rpr.append(rf)
    for a in ("w:ascii", "w:hAnsi", "w:eastAsia", "w:cs"): rf.set(qn(a), FONT)
    for a in ("w:asciiTheme", "w:hAnsiTheme", "w:eastAsiaTheme", "w:cstheme"):
        if rf.get(qn(a)) is not None: del rf.attrib[qn(a)]
    pf = h.paragraph_format; pf.space_before = Pt(before); pf.space_after = Pt(after); pf.keep_with_next = True
for s_ in ("List Bullet", "List Number"):
    st[s_].font.name = FONT; st[s_].font.size = Pt(10.5); st[s_].paragraph_format.space_after = Pt(3)

TOK = re.compile(r"\{([bicsuat]):([^{}]*)\}")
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
    if "c" in kinds:
        r.font.name = MONO; r._element.rPr.rFonts.set(qn("w:hAnsi"), MONO); r.font.size = Pt((size or 10.5) - 1)
        if not color: r.font.color.rgb = rgb("0B4F4A")
    return r
def add_runs(p, text, size=None, color=None, bold=None, italic=None, raw=False):
    if raw: _run(p, text, "", size, color, bold, italic); return p
    pos = 0
    for m in TOK.finditer(text):
        if m.start() > pos: _run(p, text[pos:m.start()], "", size, color, bold, italic)
        _run(p, m.group(2), m.group(1), size, color, bold, italic); pos = m.end()
    if pos < len(text): _run(p, text[pos:], "", size, color, bold, italic)
    return p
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
    total = TEXT_W; widths = [int(total * f / sum(fracs)) for f in fracs]
    tbl = table._tbl
    for gc, w in zip(tbl.tblGrid.findall(qn("w:gridCol")), widths): gc.set(qn("w:w"), str(int(w / 635)))
    for row in table.rows:
        for c, w in zip(row.cells, widths): c.width = Emu(w)
    tblPr = tbl.tblPr
    for old in tblPr.findall(qn("w:tblW")): tblPr.remove(old)
    tw = OxmlElement("w:tblW"); tw.set(qn("w:w"), str(int(total / 635))); tw.set(qn("w:type"), "dxa"); tblPr.append(tw)
    lay = OxmlElement("w:tblLayout"); lay.set(qn("w:type"), "fixed"); tblPr.append(lay)
def row_flags(row, header=False):
    trPr = row._tr.get_or_add_trPr()
    trPr.append(OxmlElement("w:cantSplit"))
    if header: trPr.append(OxmlElement("w:tblHeader"))
def cell_text(cell, text, size=9.5, color=None, bold=None, raw=False, mono=False):
    cell.text = ""
    parts = str(text).split("\n")
    for i, part in enumerate(parts):
        p = cell.paragraphs[0] if i == 0 else cell.add_paragraph()
        p.paragraph_format.space_after = Pt(2 if i < len(parts) - 1 else 0); p.paragraph_format.space_before = Pt(0); p.paragraph_format.line_spacing = 1.05
        if mono: _run(p, part, "c", size, color, bold, None)
        else: add_runs(p, part, size, color, bold, raw=raw)
    cell.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.TOP
def table(headers, rows, fracs, size=9.5, first_bold=True, caption=None, hdr_fill=SLATE, mono_cols=()):
    if caption: P(caption, size=9, color=MUTED, italic=True, after=3, keep=True)
    t = doc.add_table(rows=1 + len(rows), cols=len(headers)); t.alignment = WD_TABLE_ALIGNMENT.CENTER
    tblPr = t._tbl.tblPr
    borders(tblPr, {"top": ("single", 6, SLATE), "bottom": ("single", 6, SLATE), "left": ("nil", 0, "auto"), "right": ("nil", 0, "auto"), "insideH": ("single", 4, GRID), "insideV": ("single", 4, GRID)})
    cell_margins(tblPr); set_widths(t, fracs)
    hr = t.rows[0]; row_flags(hr, header=True)
    for c, h in zip(hr.cells, headers): cell_text(c, h, size=size, color="FFFFFF", bold=True); shade(c, hdr_fill)
    for i, r in enumerate(rows):
        row = t.rows[i + 1]; row_flags(row)
        for j, (c, v) in enumerate(zip(row.cells, r)):
            cell_text(c, v, size=size, bold=(True if (j == 0 and first_bold) else None), color=(SLATE if (j == 0 and first_bold) else None), mono=(j in mono_cols))
            if i % 2 == 1: shade(c, ALT)
    P("", after=4, size=4)
    return t
def kv(rows, fracs=(0.22, 0.78), size=9.5, hdr=None, fill=TEAL_BG, mono_rows=(), keep=True):
    """two-column key/value block; first column tinted"""
    t = doc.add_table(rows=len(rows) + (1 if hdr else 0), cols=2); t.alignment = WD_TABLE_ALIGNMENT.CENTER
    tblPr = t._tbl.tblPr
    borders(tblPr, {"top": ("single", 6, TEAL), "bottom": ("single", 6, TEAL), "left": ("nil", 0, "auto"), "right": ("nil", 0, "auto"), "insideH": ("single", 4, GRID), "insideV": ("single", 4, GRID)})
    cell_margins(tblPr); set_widths(t, list(fracs))
    off = 0
    if hdr:
        r0 = t.rows[0]; row_flags(r0, header=True); m = r0.cells[0].merge(r0.cells[1])
        cell_text(m, hdr, size=size + 0.5, color="FFFFFF", bold=True); shade(m, SLATE); off = 1
    for i, (k, v) in enumerate(rows):
        row = t.rows[i + off]; row_flags(row)
        cell_text(row.cells[0], k, size=size, color=SLATE, bold=True); shade(row.cells[0], fill)
        cell_text(row.cells[1], v, size=size, mono=(k in mono_rows))
    if keep:  # keep the whole block on one page (Word honours keep-with-next across rows)
        for row in t.rows[:-1]:
            for c in row.cells:
                for p in c.paragraphs: p.paragraph_format.keep_with_next = True
    P("", after=4, size=4)
def callout(title, lines, kind="teal"):
    fill, accent = (TEAL_BG, TEAL) if kind == "teal" else (AMBER_BG, AMBER)
    t = doc.add_table(rows=1, cols=1); t.alignment = WD_TABLE_ALIGNMENT.CENTER
    tblPr = t._tbl.tblPr
    borders(tblPr, {"top": ("nil", 0, "auto"), "bottom": ("nil", 0, "auto"), "right": ("nil", 0, "auto"), "left": ("single", 36, accent), "insideH": ("nil", 0, "auto"), "insideV": ("nil", 0, "auto")})
    cell_margins(tblPr, 120, 120, 220, 180); set_widths(t, [1]); row_flags(t.rows[0])
    c = t.rows[0].cells[0]; shade(c, fill); c.text = ""
    p = c.paragraphs[0]; add_runs(p, title.upper(), 9.5, accent, True); p.paragraph_format.space_after = Pt(3)
    for ln in lines:
        q = c.add_paragraph(); q.paragraph_format.space_after = Pt(3); q.paragraph_format.line_spacing = 1.08
        if ln.startswith("• "):
            q.paragraph_format.left_indent = Cm(0.45); q.paragraph_format.first_line_indent = Cm(-0.35)
            _run(q, "•  ", "", 10, accent, True, None); add_runs(q, ln[2:], 10)
        else: add_runs(q, ln, 10)
    P("", after=4, size=4)
def page_break():
    doc.add_paragraph().add_run().add_break(WD_BREAK.PAGE)
def field(p, instr):
    r = p.add_run(); f1 = OxmlElement("w:fldChar"); f1.set(qn("w:fldCharType"), "begin"); r._r.append(f1)
    r2 = p.add_run(); it = OxmlElement("w:instrText"); it.set(qn("xml:space"), "preserve"); it.text = instr; r2._r.append(it)
    r3 = p.add_run(); f2 = OxmlElement("w:fldChar"); f2.set(qn("w:fldCharType"), "separate"); r3._r.append(f2)
    r4 = p.add_run("1")
    r5 = p.add_run(); f3 = OxmlElement("w:fldChar"); f3.set(qn("w:fldCharType"), "end"); r5._r.append(f3)
    for r in (r, r2, r3, r4, r5): r.font.size = Pt(8.5); r.font.color.rgb = rgb(MUTED)

# header/footer (different first page)
sec.different_first_page_header_footer = True
hp = sec.header.paragraphs[0]; hp.alignment = WD_ALIGN_PARAGRAPH.RIGHT
add_runs(hp, "Keep It Alive — Chapter I Script & Checkride Plan", 8.5, MUTED)
pPr = hp._p.get_or_add_pPr(); bdr = OxmlElement("w:pBdr"); bt = OxmlElement("w:bottom")
for k, v in (("w:val", "single"), ("w:sz", "4"), ("w:space", "4"), ("w:color", TEAL)): bt.set(qn(k), v)
bdr.append(bt); pPr.append(bdr)
fp = sec.footer.paragraphs[0]; fp.alignment = WD_ALIGN_PARAGRAPH.CENTER
r = fp.add_run("Page "); r.font.size = Pt(8.5); r.font.color.rgb = rgb(MUTED)
field(fp, "PAGE")
r = fp.add_run(" of "); r.font.size = Pt(8.5); r.font.color.rgb = rgb(MUTED)
field(fp, "NUMPAGES")
ffp = sec.first_page_footer.paragraphs[0]; ffp.alignment = WD_ALIGN_PARAGRAPH.CENTER
r = ffp.add_run("Page "); r.font.size = Pt(8.5); r.font.color.rgb = rgb(MUTED); field(ffp, "PAGE"); r = ffp.add_run(" of "); r.font.size = Pt(8.5); r.font.color.rgb = rgb(MUTED); field(ffp, "NUMPAGES")

# ---------------- cover
P("", after=40)
P("KEEP IT ALIVE · CHAPTER I · PLANNING PACK", size=10, color=TEAL, bold=True, after=4)
P("The Leaky Bubble", size=32, color=SLATE, bold=True, after=2)
P("Chapter I Script & MIRA ASKS Checkride Plan", size=16, color=AMBER, bold=True, after=14)
kv([["Prepared for", "Alex Bucur (Owner)"], ["Learner", "Avram (14)"], ["Date", "Sunday, Dec 13, 2026 (ET)"], ["Aligned to", "Keep It Alive M0 Concept Proposal, approved Dec 13, 2026 (all defaults)"],
    ["Status", "Awaiting approval. Planning documents only: no story art, no app code, no full checkride items."]], fracs=(0.25, 0.75), size=10)
callout("At a glance", [
    f"• {{b:3 lessons}}: I.1 Oil and Water · I.2 Bigger Is Not Better · I.3 The Water Rush (unlock: MEMBRANE · SYSTEM ONLINE).",
    f"• {{b:{n_panels} story panels}} ({n_lab} lab, {n_hist} historical-only), each with a 4:3 text-free image prompt, alt text and caption lines.",
    "• {b:Toy}: BUBBLE BUILDER in three modes (SELF-ASSEMBLY, SIZE LIMIT, WATER RUSH). {b:Field Trials}: DETERGENT DRIFT, THE PLANKTON GRANT, STORM, THEN SUN.",
    f"• {{b:{n_cards} LIFE CODE cards}} ({n_dep} DEPRECATED), all scalar-badged · 3 MUTATION LOGs (v1.1–v1.3) · 3 SPECIMEN DRAWER records.",
    f"• {{b:Checkride pool: {len(C.ITEMS)} items}} (8 Tide Pool · 8 Reef · 8 Savanna · 6 Deep Vent CLOAKED), all six formats.",
    f"• {{b:{len(C.OPEN_Q)} open questions}} in Section 9, each with a default.",
])
callout("How to review", ["Part A is the script (Sections 0–9); Part B is the checkride plan. Use the Navigation Pane (View → Navigation Pane) to jump between sections. Reply to Section 9 by number, or say \"use defaults\"."], "amber")
page_break()

# ---------------- PART A
H("Part A · Chapter I Script", 1)
P("Every concept arrives as a survival crisis first, mechanism second, name last. Caption lines use four voices: CONSOLE (n), AVRAM (a), MIRA (v, with an expression tag) and PIP (f); 2–4 lines and about 40 words per panel, one joke at most.")
H("0. Chapter-Wide Decisions", 2)
table(["Decision", "Value"], C.DECISIONS, [0.24, 0.76], size=9)
H("Shared prompt suffixes", 3)
kv([["LAB SUFFIX", C.LAB_SUFFIX], ["HIST SUFFIX", C.HIST_SUFFIX], ["Microscale code", C.MICRO_NOTE]], fracs=(0.18, 0.82), size=9)

def lines_text(lines):
    out = []
    for w, x, t in lines:
        tag = WHO[w] + (f" [{x}]" if x else "")
        out.append(f"{{b:{tag}}} · {t}")
    return "\n".join(out)

for li, l in enumerate(C.LESSONS, 1):
    page_break()
    H(f"{li}. Lesson {l['code']} · {l['title']}", 2)
    kv([["Crisis", l["crisis"]], ["Mechanism derived", l["mechanism"]], ["Anchor drama", l["anchor"]], ["Unlock", l["unlock"]], ["STACK LINK", l["stack"]]], size=9.5)
    H(f"{li}.1 Story panels ({len(l['panels'])})", 3)
    for p in l["panels"]:
        fill = TEAL_BG if p["set"] == "Lab" else AMBER_BG
        kv([["Image prompt (4:3)", p["prompt"] + f"  + {'LAB' if p['set']=='Lab' else 'HIST'} SUFFIX"], ["alt", p["alt"]], ["Lines", lines_text(p["lines"])]],
           fracs=(0.17, 0.83), size=9, hdr=f"{p['num']}  ·  {p['gid']}  ·  {p['set'].upper()}", fill=fill)
    t = l["toy"]
    H(f"{li}.2 Interactive Toy · {t['name']}", 3)
    kv([["Hook", "{c:" + t["hook"] + "}"], ["Fail-able goal", t["goal"]], ["Fail state", t["fail"]], ["Controls", t["controls"]], ["Constraints", t["constraints"]], ["Hidden quantity", t["hidden"]], ["Par & stars", t["par"]],
        ["Break-One-Rule", "{a:" + t["breakrule"][0] + "} · " + t["breakrule"][1]], ["Hook API", "\n".join(t["api"])]], size=9, mono_rows=("Hook API",))
    table(["#", "Mission", "Goal & pass condition"], t["missions"], [0.12, 0.2, 0.68], size=9, caption=f"Missions · {t['name']}")
    table(["Quantity", "Equation", "Worked check (verify_answers.py)"], t["math"], [0.22, 0.38, 0.40], size=9, caption="Calculus-free math verified before release")
    f = l["ft"]
    H(f"{li}.3 Field Trial · {f['name']}", 3)
    kv([["Setting", f["setting"]], ["Goal", f["goal"]], ["Direct manipulation", f["controls"] + " Zero multiple choice."], ["Hidden quantity", f["hidden"]], ["Stars", f["scoring"]], ["Time", f["time"]], ["Lines", f["lines"]], ["Verified numbers", f["check"]]], size=9)
    H(f"{li}.4 LIFE CODE cards ({len(l['cards'])})", 3)
    for c in l["cards"]:
        sym = "\n".join(f"{s} · {m} · {u}" if u else f"{s} · {m}" for s, m, u in c["sym"])
        rows = [["id · kind · badge", "{c:" + c["id"] + "} · " + c["kind"] + " · SCALAR (no vector badge)"], ["LITE", c["plain"]], ["Readable equation", c["eqp"]], ["eq (LaTeX)", c["eq"]], ["sym", sym], ["who · when", c["who"] + " · " + c["when"]], ["limits", c["limits"]]]
        if c["stack"]: rows.append(["stack", c["stack"]])
        if c["bonus"]: rows.append(["bonus", c["bonus"]])
        if c["deep"]: rows.append(["DEEP CODE", c["deep"]])
        kv(rows, fracs=(0.19, 0.81), size=9, hdr=plain(c["title"]), fill=(AMBER_BG if c["kind"] == "DEPRECATED" else TEAL_BG), mono_rows=("eq (LaTeX)",))
    g = l["log"]
    H(f"{li}.5 MUTATION LOG {g['version']} · {g['title']}", 3)
    table(["Entry", "Text"], g["entries"], [0.2, 0.8], size=9)
    o = g["online"]
    callout(o["card"], ["{b:ONLINE:} " + o["on"], "{b:OFFLINE:} " + o["off"], "{b:NEXT:} " + o["next"]], "teal")

page_break()
H("4. LIFE CODE Deck Summary & Badge Audit", 2)
table(["id", "Lesson", "Kind", "Title", "Badge", "Vector?", "BONUS"], rows, [0.17, 0.08, 0.14, 0.33, 0.1, 0.08, 0.1], size=8.5)
callout("Badge audit", ["Every Chapter I quantity (P, A/V, r_max, J, q, n, f, Π, C, V, ε, N) is a scalar. J is used only as a magnitude normal to the membrane, so it carries no vector badge. Result: zero vector badges in Chapter I; DEPRECATED cards (dep-repel, dep-spontgen) show the DEPRECATED stamp instead of a law badge."])
H("5. SPECIMEN DRAWER", 2)
for d in C.DRAWER:
    H(f"{d['type']} · {d['title']}", 3)
    P(f"{{c:{d['id']}}} · unlock {d['unlock']}", size=9, color=MUTED, after=3)
    for b in d["body"]: P(b, style="List Bullet")
    P("Hook line: " + d["hook"], italic=True, color=MUTED, size=9.5)
H("6. Mira's Arc & Callbacks", 2)
table(["Beat", "Expression", "What happens"], C.MIRA_ARC, [0.13, 0.17, 0.70], size=9)
H("Callbacks planted in Chapter I", 3)
for c in C.CALLBACKS: P(c, style="List Bullet")
page_break()
H("7. Verification Manifest (tests/verify_answers.py)", 2)
P("Every equation and worked number below is recomputed by the sympy answer-key gate before release; the same functions back the Toy hooks and the checkride generators.")
table(["Where", "Quantity", "Equation", "Expected"], VER, [0.13, 0.18, 0.30, 0.39], size=8.5)
H("8. Art & Build Notes", 2)
P(f"{n_panels} panels: {n_lab} lab, {n_hist} historical-only. Generate after the M1 model sheets in one pass; reroll only for real defects. Tardigrade lives in I.2 P05 (p14).")
table(["Panel", "File", "Setting", "alt"], [[p["num"], f"assets/art/ch1/{p['gid']}.webp", p["set"], p["alt"]] for l in C.LESSONS for p in l["panels"]], [0.12, 0.22, 0.14, 0.52], size=8.5)
page_break()
H("9. OPEN QUESTIONS (defaults used)", 2)
P("Reply with the question number and your choice, or say {b:\"use defaults\"}. Chapter I panels, Toys and checkride items are built only after these are settled.")
table(["#", "Question", "Default if you say \"use defaults\""], [[str(i), q, d] for i, (q, d) in enumerate(C.OPEN_Q, 1)], [0.06, 0.56, 0.38], size=9)

# ---------------- PART B
page_break()
H("Part B · Chapter I MIRA ASKS Checkride Plan", 1)
P("Plan only, for approval: no JavaScript items yet. Each row below becomes one item object in {c:chapters/ch1/mira-data.js} using the VERA ASKS schema (id, tier, fmt, gen, text, mira, cards, ask, opts, follow, predict, lines, bad, steps, decoys, built, sol, insight, wrong, hint, snark, heavy, heavyNote).")
H("B1. Tiers, runs and passes", 2)
table(["Tier", "Zone & conditions", "Tests", "Pool", "Draw", "Pass", "Unlock"], [[t[1], t[2], t[3], str(sum(1 for i in C.ITEMS if i[1]==t[0])), str(t[4]), str(t[5]), t[6]] for t in C.TIERS], [0.15, 0.2, 0.2, 0.07, 0.07, 0.07, 0.24], size=9)
callout("House rules applied to every item", ["• No scratch pad. Units on every numeric answer, from a picker with distractors.", "• One hint per question (25 fuel, caps credit at half); Mira's hint lines are sarcastic.", "• Seeded numbers, recomputed over 200 seeds (finite, plausible, correct unit).", "• Every miss gets Mira's explanation naming the specific mistake.", "• Harder tiers combine Chapter I ideas with the Build the Suit stack (Pascal, scaling, Boyle-type inverse laws), since no earlier biology chapter exists.", "• MC is rare (2 of 30) and always has exactly four traps plus a follow-up on the assumption."])
H("B2. Item plan by tier", 2)
for key, name, *_ in C.TIERS:
    H(name, 3)
    table(["ID", "Format", "Concept / mechanism", "N/C", "Units", "Heavy", "Trap / twist"],
          [[i[0], FMT_NAME[i[2]] + "\n" + i[3], i[4] + "\nCards: " + i[10], i[5], i[6], ("1 · " + i[8]) if i[7] else "0", i[9]] for i in C.ITEMS if i[1] == key],
          [0.07, 0.15, 0.22, 0.05, 0.13, 0.16, 0.22], size=8)
H("B3. Calibration matrix", 2)
table(["Tier", "Items", "Numeric", "Conceptual", "Numeric %", "Conceptual %", "Heavy"], [[a, str(b), str(c), str(d), f"{e:.0f}%", f"{g:.0f}%", str(h)] for a, b, c, d, e, g, h in ts], [0.24, 0.1, 0.12, 0.13, 0.14, 0.15, 0.12], size=9)
P(f"Tiers 1–3 combined: {n13}/{t13} numeric = {100*n13/t13:.0f}% (target 75–82%). Deep Vent: {ts[3][3]}/{ts[3][1]} conceptual = {ts[3][5]:.0f}% (target ≈ 67%).")
H("B4. Format distribution", 2)
table(["Tier"] + [FMT_NAME[f].split(" (")[0] for f in FMTS] + ["Total"], [[TIER_NAME[k]] + [str(fc[k][f]) for f in FMTS] + [str(sum(fc[k].values()))] for k in fc] + [["All tiers"] + [str(sum(fc[k][f] for k in fc)) for f in FMTS] + [str(len(C.ITEMS))]],
      [0.2, 0.12, 0.12, 0.11, 0.11, 0.12, 0.12, 0.1], size=8.5)
P("All six formats are present; plan = 5 (minimum 2); mc = 2 (rare, four traps each); argue = 4, all in Deep Vent.")
H("B5. Heavy-Math Quick Index", 2)
P("The heavy flag and heavyNote live in the item data only and are never shown to Avram. They let the owner see at a glance where logs, roots, scientific notation, unit conversions or multi-step algebra sit.", size=10)
table(["ID", "Tier", "Format", "heavyNote"], [[i[0], TIER_NAME[i[1]], i[2], i[8]] for i in C.ITEMS if i[7]], [0.09, 0.2, 0.1, 0.61], size=9)
H("B6. Animated splash spec (2.5 s, pure HTML/Canvas)", 2)
table(["Zone", "Depth", "Pressure", "Temp", "Light", "Rings", "Motion", "Palette"], C.SPLASH, [0.12, 0.08, 0.08, 0.09, 0.09, 0.1, 0.32, 0.12], size=8)
callout("Splash rules", ["The Chapter I diver is the Organism itself: a glossy amber-walled bubble with teal interior and coral specks. It never changes size with depth (a water-filled cell barely compresses); the Reef decoy gas bubble makes that visible.", "SKIP → button plus tap, Space, Enter or Esc at any time; prefers-reduced-motion shows one still frame per zone; no video files."])

doc.core_properties.title = "Keep It Alive — Chapter I Script & Checkride Plan"
doc.core_properties.author = "Alex Bucur"
doc.core_properties.subject = "Chapter I planning pack"
doc.save(f"{OUT}/Keep-It-Alive-Ch1-Script-and-Checkride-Plan.docx")
print("saved", n_panels, n_lab, n_hist, n_cards, n_dep, len(C.ITEMS), ts, fc)
