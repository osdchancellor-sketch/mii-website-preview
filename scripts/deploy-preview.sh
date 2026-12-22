#!/bin/bash
# Publishes a review copy of the site to GitHub Pages (gh-pages branch).
# The copy is hidden from search engines and its forms send nothing.
set -euo pipefail
cd "$(dirname "$0")/.."

REMOTE=$(git remote get-url origin)
REPO=$(basename -s .git "$REMOTE")
BASE="/$REPO"
OUT=$(mktemp -d)

PUBLIC_PREVIEW=1 npm run build
cp -R dist/. "$OUT/"

# GitHub Pages serves the site under /<repo>/, so prefix every root-relative link.
python3 - "$OUT" "$BASE" <<'PY'
import sys, re, pathlib
out, base = pathlib.Path(sys.argv[1]), sys.argv[2]
for f in out.rglob('*.html'):
    t = f.read_text()
    t = re.sub(r'((?:href|src|action)=")/(?!/)', r'\1' + base + '/', t)
    t = re.sub(r'(url=)/(?!/)', r'\1' + base + '/', t)
    f.write_text(t)
PY
printf 'User-agent: *\nDisallow: /\n' > "$OUT/robots.txt"
rm -f "$OUT"/sitemap-*.xml
touch "$OUT/.nojekyll"

cd "$OUT"
git init -q -b gh-pages
git add -A
git -c user.name="$(git -C "$OLDPWD" config user.name)" -c user.email="$(git -C "$OLDPWD" config user.email)" commit -q -m "Deploy preview"
git push -q -f "$REMOTE" gh-pages
echo "Published preview from $OUT"
