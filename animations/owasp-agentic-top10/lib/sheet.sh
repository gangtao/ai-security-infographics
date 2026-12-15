#!/bin/sh
# sh lib/sheet.sh <episode> t1 t2 ...   → <episode>/out/sheet.jpg (stills at those times, 4 per row)
LIB=${LIB:-$HOME/lemo-opuscar}; ROOT=$(cd "$(dirname "$0")/.." && pwd)
case "$1" in /*) H="$1";; *) H="$ROOT/$1";; esac; shift
python3 "$ROOT/lib/make_page.py" "$H" && rm -f "$H"/out/s_*.jpg
(cd "$LIB" && node core/render/still.mjs "$H" "$@" --out "$H/out" --prefix s_ >/dev/null) || exit 1
cd "$H/out"; IN=""; L=""; ST=""; LAY=""; i=0
for t in "$@"; do IN="$IN -i s_$t.jpg"; L="$L[$i]scale=480:-1[a$i];"; ST="$ST[a$i]"; LAY="$LAY$((i%4*480))_$((i/4*270))|"; i=$((i+1)); done
ffmpeg -v error -y $IN -filter_complex "$L${ST}xstack=inputs=$i:layout=${LAY%|}:fill=black" sheet.jpg && echo "$H/out/sheet.jpg"
