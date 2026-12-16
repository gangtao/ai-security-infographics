#!/bin/sh
# Render every posts/*.html to a 2160x2700 PNG (1080x1350 at 2x) with headless Google Chrome, then build the carousel PDF.
# Usage: sh posts/render.sh [name ...]   (default: all).  CHROME=/path/to/chrome to override.
set -e
cd "$(dirname "$0")"
CHROME=${CHROME:-"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"}
[ $# -gt 0 ] || set -- $(ls *.html | sed 's/\.html$//')
for n in "$@"; do
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=2 --window-size=1080,1350 \
    --virtual-time-budget=3000 --screenshot="$PWD/$n.png" "file://$PWD/$n.html" 2>/dev/null
  echo "$n.png"
done
# carousel order: cover, then governance to attacks
python3 - <<'PY'
from PIL import Image
o = ['0-cover', '4-iso-42001', '2-nist-ai-rmf', '3-nist-ai-600-1', '7-google-saif', '1-owasp', '6-csa-maestro', '5-mitre-atlas']
im = [Image.open(n + '.png').convert('RGB') for n in o]
im[0].save('ai-security-frameworks.pdf', save_all=True, append_images=im[1:], resolution=200)
print('ai-security-frameworks.pdf')
PY
