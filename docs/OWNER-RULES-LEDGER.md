# Keep It Alive · OWNER RULES LEDGER

> The current non-negotiable list is `WORKFLOW-RULES.md` (repo root; the **Current rules (v2)** section wins over older rules). This ledger is the dated history behind it. Updated 2026-12-30 for v2.23 on live `main`.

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

## v2 direction (Alex, 2026-12-24)
22. **Palette B · Tank Water** replaces the Navy theme. UI layout and interaction follow the sister app Get Home as a framework only, never its colours or names; colours suit Tidewell Biodome. In-world names throughout; no aviation jargon ("checkride", "all-up test").
23. **16.0 px hard font floor** for all rendered text, everywhere.
24. **Use the whole landscape**; avoid wasted space and scrolling. Record pages (Specimen Drawer, Discovery Files) keep the art on the left and the text on the right.
25. **Demo Mode is a top-bar button, not a banner.** Once on, it reads only `DEMO ON` (compact, gold), with a compact `ANSWERS` button beside it on Shifts and MIRA ASKS.
26. **Player name:** never hardwire "Avram". Use `{P}`, default **Avi**; the player can set their own name.
27. **Never use the word "lesson"** as a label in the game; the unit is a **Shift**, the hands-on simulation a **Wet Lab**.
28. **MIRA ASKS** (never "quiz"): four rounds Tide Pool, Reef, Savanna Deck, Deep Vent. **Deep Vent unlocks right after passing Savanna Deck**, not only after a perfect run. Each round opens with an engaging painted zone intro (Savanna Deck drawn in full).
29. **Presentation philosophy:** build for a curious teen with no real biology lab, microscope or dissection. Every chapter gets opening and closing art and proper Shift thumbnails; cells, organs and lab elements get visuals. Teach from first principles with memorable historical Discovery Stories.
30. **Art fidelity:** never crop generated art; generate each panel for its slot at the right resolution. Stay faithful to the character guide and never mix characters up. **Only Avi has blue hair/streaks.** **Never cartoonish**; if something cannot be rendered convincingly, do not use it. Zero text, labels or watermarks inside images.
31. **Autonomous milestones:** do not wait for chapter-by-chapter approval. Build from the Master Script (work plan) and the separate Art Plan in right-sized milestones. Push periodically to GitHub with version control. **Keep the last two backups.**
32. **Long documents** (scripts, plans, review packs) go to Alex as **PDF**.

## v2.1 to v2.4 rules (Alex, 2026-12-24)
33. **Remove duplicate in-workspace back links** (for example the in-workspace "← THE TANK" row): they waste a line, and the top bar already has that control. The freed vertical space goes to the toy controls.
34. **Story panels:** gallery-style navigation with discreet left/right chevrons on the image and touch swipe; progress dots on one row.
35. **Main toy page:** all controls that change the toy live must be reachable and visible beside the live canvas. Design each toy around the available space and maximise it. If one truly cannot fit, a floating/overlaid control panel is allowed only as the exception / last resort. Static title lines can appear before the toy opens; M1–M4 can live elsewhere with pop-up text (implemented in v2.2 as the slim bar under the canvas).
36. **Finish Chapter I, publish, then wait for feedback** (2026-12-24). Afterwards Alex said: queue the "for Alex review" items in the next report, and go ahead with Chapter II (2026-12-29).

## v2.8 handover (Alex, 2026-12-29)
37. **Zero-start handover:** after v2.8, prepare a handover for a bot on another account with no context and no files: everything pushed to GitHub, README / STATUS / handover docs current, the full Master Script and Art Plan in the repo, a refreshed cumulative review PDF (assuming nothing since v2.0 has been reviewed yet), and a ready-to-paste prompt for the new bot.
38. **Hashed passcodes only:** the Demo/Professor passcode exists in the repo only as a SHA-256 hash, never plaintext in any file, comment, test or doc.
39. **Clean success reports:** omit commit SHAs and branch names unless something failed.

## Overnight build & branch rules (Alex, 2026-12-30)
- **Markdown reports allowed:** Reports, plans, and review packs may be sent as `.md` (readers improved).
- **Single `build` branch:** Never create per-milestone branches. Push every tested milestone to the single `build` branch while keeping `main` (live site) at v2.8 until the full build is ready to publish. `build-wip` is temporary only and must be deleted from remote once its work lands on `build`.

## Milestone log note (2026-12-30)
- **v2.11** pushed to single `build` branch (Ch V · The Code and the Copy 100% complete; `main` stays on v2.8 until full build completes; backups keep 2 newest: `v2.10.tar.gz`, `v2.11.tar.gz`).
- **v2.12** pushed to single `build` branch (Ch VI · Splitting and Shuffling 100% complete; `main` stays on v2.8 until full build completes; backups keep 2 newest: `v2.11.tar.gz`, `v2.12.tar.gz`).
- **v2.13** pushed to single `build` branch (Ch VII · Packets, Not Paint 100% complete with §11.6 vector overlays; `main` stays on v2.8 until full build completes; backups keep 2 newest: `v2.12.tar.gz`, `v2.13.tar.gz`).
- **v2.23** pushed to `main`: story overlay text must stay inside its overlay and inner boxes on every panel and viewport; prefer wrapping, wider boxes or tighter spacing over shortening; never remove teaching content just to save space (put causes and key values on a second line); minimize new landscape caption scrolling. Backups keep 2 newest: v2.22 and v2.23.
