#!/bin/sh
# redo only the sound of an episode (after build.sh): sh lib/remix.sh <episode>
LIB=${LIB:-$HOME/lemo-opuscar}; ROOT=$(cd "$(dirname "$0")/.." && pwd); EP=$1; HERE="$ROOT/$EP"; PY="$LIB/.venv/bin/python"
MIX="$HERE/mix.py"; [ -f "$MIX" ] || MIX="$ROOT/lib/mix_ep.py"
cd "$LIB" && "$PY" "$MIX" "$HERE" && sh core/render/mux.sh "$HERE/out/video.mp4" "$HERE/out/mix.wav" "$HERE/$EP.mp4" 24 1 | grep LUFS
ffmpeg -v error -y -i "$HERE/$EP.mp4" -vf scale=1280:720 -c:v libx264 -crf 24 -preset slow -c:a aac -b:a 128k "$HERE/$EP-720p.mp4"
