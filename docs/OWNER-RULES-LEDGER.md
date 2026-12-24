# Keep It Alive · OWNER RULES LEDGER

> The current non-negotiable list is `WORKFLOW-RULES.md` (repo root). This ledger is the dated history behind it.

## Standing rules (Alex, 2026-12-13)
1. **Build on the bot's own computer**, not in the Cursor agent: working copy, coding, tests, typechecks, builds, screenshots and screenshot review all happen there.
2. **The Cursor agent only publishes finished, verified work.** Pack each passing milestone as a numbered archive (`site-vNN.tar.gz`) in the persistent store with its SHA-256, then send a short exact job: (a) create `backup/main-<current main sha>`; (b) verify archive SHA-256, stop on mismatch; (c) replace main's content keeping named folders, commit with the given message, push; (d) follow-up commit updating STATUS.md with the new sha; (e) quick live checks (URLs 200, version string) and report shas. Small runs; a fresh run per publish.
3. **Milestones and saves:** conservative milestones; save a numbered version after each (archive + SHA-256, optional `milestone/vNN` branch); never publish partial milestones unless asked; never leave much work unsaved.
4. **Backups:** `backup/main-<sha>` before every publish; keep only the previous one or two backups (branches and archives); prune older.
5. **Docs stay current:** STATUS.md after every step (live, shas, tests, waiting on Alex, open questions, please-test list); HANDOVER.md and README.md good enough for a zero-knowledge bot; a patch list; never any credentials in files.
6. **Cost and stability:** look at screenshots once; run long jobs in the background; resume from the last saved milestone after a crash; progress updates only at real milestones (every 10–20 min at most).
7. Overnight rule (2026-12-13): don't start a full milestone above 95% usage; publish after Chapter I and at the end.

## v1.1 rules (Alex, 2026-12-13, after iPad test)
8. **Fit rule:** every story panel plus its text fits on one iPad screen, with its heading and top buttons visible and no scrolling needed to reach them. Same rule for toys, LIFE CODE cards, Field Trials and checkride screens where it matters. Test at 1024×768, 1180×820, 768×1024, 1440×900 and iPad landscape with Safari bars (≈1180×740, 1024×690).
9. **Tab icons, consistent through the app:** icons on every tab row (lesson tabs, hub, deck, archive, checkrides, admin), one icon per concept reused everywhere, local inline SVG only (offline).
10. **Dark mode = Navy theme:** the Navy palette from https://pearl-aurora-eagle-umbra.grok.me/ is the single theme. Body text stays WCAG AA, KaTeX light on dark, art looks good on navy.

## v1.2 rules (Alex, 2026-12-13)
11. **Always landscape:** the app is always used on iPad landscape. Landscape fit (including DEEP CODE cards, with heading and top buttons visible) is the priority. Portrait is secondary but must not break.
12. **Demo passcode** is set, stored as a SHA-256 hash only. The plaintext never goes into any file.
13. **Professor mode parked:** leave it on its placeholder until Alex asks. There are no saved games or scores to protect yet.

## Handover rules (Alex, 2026-12-13, zero-start handover)
14. **Workflow rules are handed over prominently.** `WORKFLOW-RULES.md` (root) and the top of `START-HERE.md` carry the full numbered list so no rule gets lost when another bot takes over. A new bot confirms the rules back and waits for Alex's go (rule 20 there).
15. **Publish reports are clean:** no SHAs, branches or hashes unless something failed; they go in STATUS.md. Say what is live, what changed, the live link and what to test on the iPad.
16. **No personal details in the repo:** Avram by first name and interests only (ice hockey primary; volleyball, drums, video games). No name of the institution he attends, no country, city or address anywhere. `python3 tools/secret_scan.py` enforces it.
17. **Only Avram has blue hair/streaks.** Regenerate any other character drawn with blue hair. (Checked 2026-12-13 on the Chapter I contact sheets: only Avram.)
18. **Approval per chapter:** Alex approves each chapter's script and checkride plan, then its model sheets and art, before building.
19. **Everything that matters lives in the repo:** art sources, plans, scripts and previews are in `handover/` so a bot on any account can take over from the public repo alone.

## M0 decisions (all defaults accepted)
1. Hub artifact: one evolving creature, *The Organism*.
2. Ghost guide: Charlie (Darwin) as hologram guide from Ch III; Lynn Margulis stars in Ch IV.
3. No anchor book as spine; Shubin (*Your Inner Fish*) as Ch V–VII source; Nick Lane (*The Vital Question*) as background for Ch II and IV.
4. 9 chapters + Finale.
5. Checkride tiers: Tide Pool → Reef → Savanna → Deep Vent.
6. One `BONUS:` *Build the Suit* cameo in the Finale only.
7. Repo `albucur/keep-it-alive` (public, GitHub Pages).
8. Field Trials built from Chapter I.
9. Optional booster shelf name: *Field Upgrades* (non-weapon).
10. Reuse Avram canonicals from `albucur/physics-workshop` (`refs/avram-arena-drums.png`, `refs/avram-bunk-stretch.png`).

## Chapter I decisions (all defaults accepted)
1. Card vault is **LIFE CODE** everywhere. 2. The 3 lesson Toys are three modes of one BUBBLE BUILDER engine. 3. Keep 3 lessons (doors/gates deferred to Ch II and IX). 4. Pip's I.3 salt blunder and I.2 P04 concession stay. 5. Hidden tardigrade in I.2 P05. 6. Mira's half-smile at I.3 P08 (full smile saved for the Finale). 7. Hooke's face shadowed in historical panels. 8. Real SI units with a unit picker on every numeric answer. 9. Full 4-tier ladder on Ch I (30 items; draws 5/4/3/3, passes 4/3/2/2). 10. *Build the Suit* cited by chapter with self-contained bridge cards. 11. One-line simplification note on each Field Trial result. 12. Ch I panels generated in one pass; reroll only real defects.

## Personal tie-ins (Alex, 2026-12-13)
- Avram: **ice hockey is the principal tie-in**; volleyball and drums secondary; video games stay.
- Only Avram has blue hair; no details about where he studies or lives in the repo (rule 16).

## Style
- Bio-Lume Lab look: warm sunset amber, sandstone and coral against a bioluminescent teal/emerald tank; zero text in generated art.
- Historical sheets generated strictly separate from the lab cast.

## v2.2 to v2.3 rules (Alex, 2026-12-24)
20. **Wet Lab spatial rule (all 13 chapters):** maximise the usable workspace. Design every Wet Lab around the real iPad landscape space so all live controls sit visible beside the live canvas, and moving a control shows its change live, with zero scrolling. No duplicate in-workspace back rows (the top bar already has them). A floating or overlaid controls panel is a last resort, only when a lab truly cannot fit otherwise.
21. **Hollywood day-for-night lighting:** never crush dark or night interiors or exteriors into unreadable black. Use luminous cool slate-blue or moonlight ambient fill and rim lighting so every background wall, shelf, instrument, framed painting and prop has clear readable midtone detail, paired with warm golden practical key lights (lamps, candles, prisms, bioluminescence) for rich cinematic contrast without washing out. Do not fix darkness by washing the image out with brightness.
