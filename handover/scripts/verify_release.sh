#!/usr/bin/env bash
# Usage: bash handover/scripts/verify_release.sh <archive.tar.gz> [fresh-dir]
# Checks the .sha256 next to the archive, unpacks to a FRESH folder, re-runs both gates there.
# Set KIA_DEMO_PW in your shell first if you want the demo-passcode unlock test (never write it to a file).
set -euo pipefail
ARC="$(readlink -f "$1")"; DIR="$2"; [ -n "$DIR" ] || DIR="/tmp/kia-verify-$$"
(cd "$(dirname "$ARC")" && sha256sum -c "$(basename "$ARC").sha256")
rm -rf "$DIR"; mkdir -p "$DIR"; tar -xzf "$ARC" -C "$DIR"
cd "$DIR"
for f in .nojekyll index.html sw.js STATUS.md START-HERE.md WORKFLOW-RULES.md; do [ -e "$f" ] || { echo "MISSING $f"; exit 1; }; done
python3 tools/secret_scan.py
python3 tests/verify_answers.py
python3 tools/test_v1.py
echo "VERIFIED $ARC in $DIR"
