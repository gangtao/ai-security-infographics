#!/bin/sh
# sh lib/build.sh <episode>|all [fps]   voice (if needed), page, events, picture, sound, master, 720p, readcheck, poster
set -e
LIB=${LIB:-$HOME/lemo-opuscar}; export LIB; PY="$LIB/.venv/bin/python"
ROOT=$(cd "$(dirname "$0")/.." && pwd); FPS=${2:-30}
if [ "$1" = all ]; then for e in intro asi0* asi1* outro; do sh "$0" "$e" "$FPS"; done; exit; fi
case "$1" in /*) H="$1";; *) H="$ROOT/$1";; esac; H=$(cd "$H" && pwd); EP=$(basename "$H")
if [ ! -f "$H/voice/out/dur.json" ] || [ "$H/voice/lines.json" -nt "$H/voice/out/dur.json" ]; then
  "$PY" "$LIB/core/tts/tts.py" "$H/voice/lines.json" "$H/voice/out"; "$PY" "$LIB/core/tts/asr_check.py" "$H/voice/lines.json" "$H/voice/out" --lang en || true
  python3 "$ROOT/lib/plan.py" "$H"; fi
python3 "$ROOT/lib/make_page.py" "$H"
cd "$LIB"
node core/render/events.mjs "$H"
node core/render/video.mjs "$H" --fps $FPS --workers 3 --out "$H/out/video.mp4"
"$PY" "$ROOT/lib/mix.py" "$H"
sh core/render/mux.sh "$H/out/video.mp4" "$H/out/mix.wav" "$H/$EP.mp4" $FPS 0
ffmpeg -v error -y -i "$H/$EP.mp4" -vf scale=1280:720 -c:v libx264 -crf 24 -preset slow -c:a aac -b:a 128k -movflags +faststart "$H/$EP-720p.mp4"
node core/render/readcheck.mjs "$H" > "$H/out/readcheck.txt" 2>&1 && echo "readcheck ok" || echo "readcheck: see $H/out/readcheck.txt"
P=$(python3 -c "import json;print(json.load(open('$H/timeline.json'))['poster'])")
ffmpeg -v error -y -ss $P -i "$H/$EP.mp4" -frames:v 1 -q:v 2 "$H/poster.jpg"
echo "done: $H/$EP-720p.mp4"
