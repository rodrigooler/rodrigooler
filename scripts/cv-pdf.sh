#!/bin/bash
# Prints the built /cv/ page to public/rodrigo-oler-cv.pdf. Builds first; needs Chrome and pdfinfo (poppler).
set -euo pipefail
cd "$(dirname "$0")/.."
chrome="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
npx next build
tmp="$(mktemp -d)"
python3 -m http.server 4178 --bind 127.0.0.1 --directory out >/dev/null 2>&1 &
server=$!
trap 'kill $server' EXIT
curl -sf -o /dev/null --retry 10 --retry-delay 1 --retry-connrefused http://127.0.0.1:4178/cv/
"$chrome" --headless=new --user-data-dir="$tmp/profile" --no-pdf-header-footer --virtual-time-budget=6000 \
  --print-to-pdf="$tmp/cv.pdf" http://127.0.0.1:4178/cv/ 2>/dev/null
pages="$(pdfinfo "$tmp/cv.pdf" | awk '/^Pages/ {print $2}')"
if [ "$pages" -gt 2 ]; then echo "The CV has $pages pages, the limit is 2. Nothing was written." >&2; exit 1; fi
if ! pdftotext -raw "$tmp/cv.pdf" - | grep -q "Rodrigo Oler Batista Silva"; then echo "The PDF text lost its spaces. Nothing was written." >&2; exit 1; fi
cp "$tmp/cv.pdf" public/rodrigo-oler-cv.pdf
cp "$tmp/cv.pdf" out/rodrigo-oler-cv.pdf
echo "public/rodrigo-oler-cv.pdf: $pages pages"
