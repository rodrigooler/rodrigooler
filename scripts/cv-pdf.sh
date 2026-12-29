#!/bin/bash
# Prints the built /cv/ page to public/rodrigo-oler-cv.pdf. Needs `next build` first, plus Chrome and pdfinfo (poppler).
set -euo pipefail
cd "$(dirname "$0")/.."
chrome="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
tmp="$(mktemp -d)"
python3 -m http.server 4178 --directory out >/dev/null 2>&1 &
server=$!
trap 'kill $server' EXIT
until curl -sf -o /dev/null http://localhost:4178/cv/; do sleep 0.2; done
"$chrome" --headless=new --user-data-dir="$tmp/profile" --no-pdf-header-footer --virtual-time-budget=6000 \
  --print-to-pdf="$tmp/cv.pdf" http://localhost:4178/cv/ 2>/dev/null
pages="$(pdfinfo "$tmp/cv.pdf" | awk '/^Pages/ {print $2}')"
if [ "$pages" -gt 2 ]; then echo "The CV has $pages pages, the limit is 2. Nothing was written." >&2; exit 1; fi
if ! pdftotext -raw "$tmp/cv.pdf" - | grep -q "Rodrigo Oler Batista Silva"; then echo "The PDF text lost its spaces. Nothing was written." >&2; exit 1; fi
cp "$tmp/cv.pdf" public/rodrigo-oler-cv.pdf
cp "$tmp/cv.pdf" out/rodrigo-oler-cv.pdf
echo "public/rodrigo-oler-cv.pdf: $pages pages"
