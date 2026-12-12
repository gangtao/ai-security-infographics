#!/bin/sh
# Render the post HTML files to 2160x2700 PNGs with headless Chrome.
cd "$(dirname "$0")"
for f in 1-owasp 2-nist-ai-rmf 3-nist-ai-600-1 4-iso-42001 5-mitre-atlas 6-csa-maestro; do
  google-chrome --headless=new --no-sandbox --disable-gpu --hide-scrollbars --force-device-scale-factor=2 \
    --window-size=1080,1350 --virtual-time-budget=2000 --screenshot="$PWD/$f.png" "file://$PWD/$f.html"
done
