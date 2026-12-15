#!/bin/sh
# Build one episode:  sh build.sh llm01-prompt-injection     (or: sh build.sh all)
# Needs the Lemo-Opuscar library (LIB, default ~/lemo-opuscar) with its core, voice and sample tiers installed; see README.md.
set -e
LIB=${LIB:-$HOME/lemo-opuscar}; export LIB
ROOT=$(cd "$(dirname "$0")" && pwd)
[ -f "$LIB/core/render/video.mjs" ] || { echo "set LIB to the Lemo-Opuscar library folder"; exit 1; }
PY="$LIB/.venv/bin/python"
if [ "$1" = all ]; then for d in "$ROOT"/llm[0-9][0-9]-*/; do sh "$0" "$(basename "$d")"; done; exit 0; fi
EP=$1; HERE="$ROOT/$EP"; OUT="$HERE/out"
[ -f "$HERE/film.js" ] || { echo "usage: sh build.sh <episode folder>"; exit 1; }
# voice: regenerate when missing or older than the script
if [ ! -f "$HERE/voice/out/dur.json" ] || [ "$HERE/voice/lines.json" -nt "$HERE/voice/out/dur.json" ]; then
  "$PY" "$LIB/core/tts/tts.py" "$HERE/voice/lines.json" "$HERE/voice/out"
fi
"$PY" "$ROOT/lib/make_page.py" "$HERE"
MIX="$HERE/mix.py"; [ -f "$MIX" ] || MIX="$ROOT/lib/mix_ep.py"
mkdir -p "$OUT"
cd "$LIB"
"$PY" core/audio/sampler.py --need "$MIX"
"$PY" "$ROOT/lib/srt_cues.py" "$HERE" && "$PY" core/render/srt.py "$HERE/out/srt.json" "$HERE/subtitles_en.srt"
node core/render/events.mjs "$HERE"
node core/render/video.mjs "$HERE" --fps 24 --workers 3 --out "$OUT/video.mp4"
"$PY" "$MIX" "$HERE"
sh core/render/mux.sh "$OUT/video.mp4" "$OUT/mix.wav" "$HERE/$EP.mp4" 24 1
ffmpeg -v error -y -i "$HERE/$EP.mp4" -vf scale=1280:720 -c:v libx264 -crf 24 -preset slow -c:a aac -b:a 128k "$HERE/$EP-720p.mp4"
if node core/render/readcheck.mjs "$HERE" > "$OUT/readcheck.txt"; then echo "readcheck ok"; else echo "readcheck: $(grep -c '^BAD' "$OUT/readcheck.txt") short holds (see $OUT/readcheck.txt)"; fi
PT=$("$PY" -c "import json;print(json.load(open('$HERE/timeline.json')).get('poster',1))")
node core/render/still.mjs "$HERE" "$PT" --q nosub=1 --out "$OUT/poster" > /dev/null
ffmpeg -v error -y -i "$OUT/poster/t_$PT.jpg" -q:v 3 "$HERE/poster.jpg"
echo "done: $HERE/$EP.mp4"
