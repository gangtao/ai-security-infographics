#!/bin/sh
# sh lib/build.sh <film>|all [fps]   voice (if needed), vo.js, events, picture, sound, master, 720p, readcheck, poster.
# POSTER=<seconds> picks the poster frame. A film may ship its own mix.py.
set -e
LIB=${LIB:-$HOME/lemo-opuscar}; export LIB; PY="$LIB/.venv/bin/python"
R=$(cd "$(dirname "$0")/.." && pwd); FPS=${2:-30}
if [ "$1" = all ]; then for f in nist-ai-rmf nist-ai-600-1 iso-42001 google-saif mitre-atlas csa-maestro; do sh "$0" "$R/$f" "$FPS"; done; exit; fi
case "$1" in /*) S="$1";; *) S="$R/$1";; esac; S=$(cd "$S" && pwd); NAME=$(basename "$S")
case "$NAME" in google-saif) P=48;; nist-ai-rmf) P=67;; nist-ai-600-1) P=74;; iso-42001) P=50;; *) P=60;; esac; POSTER=${POSTER:-$P}
python3 "$R/lib/scripts.py"
if [ ! -f "$S/voice/out/dur.json" ] || [ "$S/voice/lines.json" -nt "$S/voice/out/dur.json" ]; then
  "$PY" "$LIB/core/tts/tts.py" "$S/voice/lines.json" "$S/voice/out"; "$PY" "$LIB/core/tts/asr_check.py" "$S/voice/lines.json" "$S/voice/out" --lang en || true
  python3 "$R/lib/plan.py" "$S"; fi
python3 "$R/lib/make_vo.py" "$S"
cd "$LIB"
node core/render/events.mjs "$S"
node core/render/video.mjs "$S" --fps $FPS --workers 3 --out "$S/out/video.mp4"
MIX="$S/mix.py"; [ -f "$MIX" ] || MIX="$R/lib/mix.py"
"$PY" "$MIX" "$S"
sh core/render/mux.sh "$S/out/video.mp4" "$S/out/mix.wav" "$S/$NAME.mp4" $FPS 0
ffmpeg -v error -y -i "$S/$NAME.mp4" -vf scale=1280:720 -c:v libx264 -crf 24 -preset slow -c:a aac -b:a 128k -movflags +faststart "$S/$NAME-720p.mp4"
node core/render/readcheck.mjs "$S" > "$S/out/readcheck.txt" 2>&1 || true
ffmpeg -v error -y -ss $POSTER -i "$S/$NAME.mp4" -frames:v 1 -q:v 2 "$S/poster.jpg"
echo "done: $S/$NAME-720p.mp4"
