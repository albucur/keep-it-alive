#!/usr/bin/env bash
# Usage: bash handover/scripts/pack_release.sh <version e.g. v1.3> <out-dir>
# Packs the repo working copy into <out-dir>/site-<version>.tar.gz (+ .sha256 + .manifest.txt).
# Excludes tools/shots, __pycache__, .git. Fails if any file > 50 MB; warns if the tree is > 80 MB.
set -euo pipefail
VER="$1"; OUT="$2"
[ -n "$VER" ] && [ -n "$OUT" ] || { echo "usage: pack_release.sh <version> <out-dir>"; exit 2; }
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"; mkdir -p "$OUT"; OUT="$(cd "$OUT" && pwd)"
ARC="$OUT/site-$VER.tar.gz"
python3 "$ROOT/tools/secret_scan.py"
(cd "$ROOT" && find . -type f ! -path './tools/shots/*' ! -path '*/__pycache__/*' ! -path './.git/*' ! -name '*.pyc' | sort > "$OUT/site-$VER.manifest.txt")
big=$(cd "$ROOT" && find . -type f -size +50M ! -path './tools/shots/*' ! -path './.git/*' | head -3)
[ -z "$big" ] || { echo "FILE OVER 50 MB: $big"; exit 1; }
tar -czf "$ARC" --exclude=./tools/shots --exclude='__pycache__' --exclude='*.pyc' --exclude=./.git -C "$ROOT" .
(cd "$OUT" && sha256sum "site-$VER.tar.gz" > "site-$VER.tar.gz.sha256")
echo "archive : $ARC"
echo "sha256  : $(cut -d' ' -f1 "$ARC.sha256")"
echo "bytes   : $(stat -c %s "$ARC")"
echo "files   : $(wc -l < "$OUT/site-$VER.manifest.txt")"
tot=$(cd "$ROOT" && du -sm --exclude=tools/shots --exclude=.git . | cut -f1)
echo "tree MB : $tot"
[ "$tot" -le 80 ] || echo "WARNING: tree above ~80 MB"
