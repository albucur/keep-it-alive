# Keep It Alive

## START HERE — Zero-Start Bot Orientation

**You are a new bot taking over Keep It Alive, with no prior context. Everything you need is in this repo.** Read these, in this order, before changing anything:

1. `START-HERE.md` — what the app is, who it is for, where it stands (**v2.11** on unpublished `build` branch; live `main` remains **v2.8**), repo map.
2. `WORKFLOW-RULES.md` — Alex's non-negotiable rules (current v2 rules first; older v1 rules kept below for history).
3. `STATUS.md` — live state, QA results, the "★ ALEX: PLEASE TEST ON iPAD" list, queued review items, next milestones.
4. `docs/HANDOVER.md` — zero-start setup on a fresh computer, GitHub push with a token, architecture and file map, build / test / publish procedure, next milestones.
5. `docs/OWNER-RULES-LEDGER.md` — every standing rule and locked decision from Alex, dated.
6. `docs/plans/keep-it-alive-master-script.md` — the **complete 13-chapter + Finale Master Script** (canonical work plan, Shift by Shift).
7. `docs/plans/keep-it-alive-art-plan.md` — the **Master Art Plan** (slots, style, character guardrails, per-chapter asset manifests).
8. `CHANGES.md`, `PATCH-LIST.md` — release history and open items.

On your first reply to Alex: confirm the rules back briefly, summarise where the work stands, ask for the two things only he can give you (a GitHub token for this repo, saved as the environment secret `KEEP_IT_ALIVE_GITHUB_TOKEN`, and the Demo Mode passcode for local QA only), and wait for his go.

---

An interactive, iPad-first, offline-capable biology course for Avram (14). The player (name placeholder `{P}`, default **Avi**) is the junior night-shift keeper of one fragile living thing, "The Organism", inside the Tidewell Biodome. Each chapter adds a survival system and ends with a four-round **MIRA ASKS** check.

- **Live:** https://albucur.github.io/keep-it-alive/
- **Repo:** https://github.com/albucur/keep-it-alive (public, GitHub Pages from `main` / root)
- **Current build:** **v2.8** (service-worker cache `kia-v2-8`). Chapter I · The Leaky Bubble and Chapter II · The Chemical Workshop are 100% complete; Chapter III · Power Plant core is live (dedicated story panels next, v2.9 / v2.10).
- **Look:** Palette B · **Tank Water**; 16.0 px hard minimum text size everywhere; landscape iPad first.
- **Stack:** static HTML/CSS/vanilla JS, no build step, no CDN. KaTeX 0.16.11 + mhchem vendored. Offline via service worker. Progress in localStorage.

## Course map (13 chapters + Finale)
| Act | Chapters |
|---|---|
| Act 1 · The Tide Pool | I The Leaky Bubble · II The Chemical Workshop · III Power Plant |
| Act 2 · The Reef | IV Catching Light · V The Code and the Copy · VI Splitting and Shuffling · VII Packets, Not Paint |
| Act 3 · The Kelp Forest & Shore | VIII The Merger · IX The Tree of Life · X Too Big to Breathe · XI Out of Water & Holding Steady |
| Act 4 · The Savanna Deck & Deep Vent | XII Fast Signals · XIII The Arms Race · Finale · Keep It Alive: The Living Web |

## Quick start (local)
```
python3 -m venv .venv && . .venv/bin/activate
pip install -r tests/requirements.txt && python -m playwright install --with-deps chromium
python -m http.server 8000                       # from the repo root, open http://localhost:8000/
python tools/gen_sw.py                           # regenerate sw.js after adding/removing shipped files
python tests/verify_answers.py                   # answer-key gate (sympy)
python tools/secret_scan.py                      # secrets / personal details / banned copy: must say clean
KIA_DEMO_PW=<Demo passcode from Alex> python tools/test_v2.py   # 6-viewport Playwright QA
```
Never write the Demo passcode, a token or any credential into a repo file, comment, test or doc.

## Repo map
```
README.md START-HERE.md WORKFLOW-RULES.md STATUS.md CHANGES.md PATCH-LIST.md   living docs
index.html toys.html checkrides.html        THE TANK hub + shortcut pages
chapters/ch1 (f1–f3) · chapters/ch2 (g1–g4) · chapters/ch3 (h1–h4)   Shift pages, story/toys/field JS, MIRA ASKS, Margin Notes data
deck/ archive/ admin/                       LIFE CODE vault, Specimen Drawer records, Professor console
assets/css/tank.css + shared.css …          Tank Water UI
assets/js/                                  engine (store, shell, admin, ride, deck, pages …)
assets/art/ch01 ch02 ch03 mira-asks cast    Tank Water paintings (1152×864 WebP) + zone intros
sw.js manifest.webmanifest .nojekyll        offline cache (generated)
tests/ tools/                               QA gates, generators (not shipped)
docs/                                       HANDOVER, OWNER-RULES-LEDGER, plans/ (Master Script + Art Plan) (not shipped)
refs/                                       character references and model sheets (not shipped)
handover/                                   v1-era art sources, plans, release scripts, previews (not shipped; historical)
```
