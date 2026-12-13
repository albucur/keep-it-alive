# Publish-only job template (paste into a fresh cloud-agent run)

Used for v1, v1.1 and v1.2. Fill the `<…>` values. **Never include secrets.** Make the archive available to the run (its persistent store path, or an upload) and give it the expected SHA-256.

---

You are executing a short, focused **publish-only** run for *Keep It Alive* `<vNN>` on `https://github.com/albucur/keep-it-alive`.

**Rules:** Do NOT write features, do NOT run full test suites, and do NOT inspect screenshots. All QA is already verified on the archive. Your ONLY job is to publish the verified archive to `main`, verify live HTTP 200, and record the live metadata in `STATUS.md`.

### Exact steps
1. **Back up `main` first:** be on `main` up to date with `origin/main`. `OLD_SHA=$(git rev-parse --short HEAD)`. Create and push branch `backup/main-$OLD_SHA` to `origin` **before** modifying `main`.
2. **Verify archive integrity:** `sha256sum <archive path>` must equal `<expected sha256>`. If it does not match or the path is inaccessible, **STOP immediately** and report the exact error.
3. **Replace `main` content with the archive:** keep the archive outside the repo (so it is not committed); remove tracked files (preserve `.git/`); `tar -xzf <archive> -C .`; verify `.nojekyll`, `index.html`, `sw.js`, `STATUS.md` and `refs/` exist at the root; `git add -A`; commit with `git -c user.name=albucur -c user.email=albucur@users.noreply.github.com commit -m "<vNN: summary>"`; push to `origin main`.
4. **GitHub Pages** is already enabled (branch `main`, path `/`). Check `gh api repos/albucur/keep-it-alive/pages`; only enable it if that returns 404.
5. **Poll** `https://albucur.github.io/keep-it-alive/index.html` and `.../sw.js` every 15 s (up to 3 minutes) until `index.html` returns HTTP 200 and `sw.js` contains `<current cache name, e.g. kia-v1-2>`.
6. **Follow-up `STATUS.md` commit:** record the live commit SHA, backup branch, archive SHA-256, Pages status and live URL; commit with the same author flags (`"docs: update STATUS.md with live <vNN> publish metadata"`) and push to `origin main`.

### Report back
Backup branch name, `<vNN>` commit SHA, STATUS.md commit SHA, Pages result, HTTP status of `index.html` and `sw.js` (cache-name check).

---

Afterwards, report to Alex in the clean form (WORKFLOW-RULES 3): what is live, what changed, the live link, what to test on the iPad. SHAs only if something failed.
