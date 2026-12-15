#!/bin/sh
# contact sheet: sh lib/sheet.sh <film> t1 t2 ...  → <film>/out/sheet.jpg (4 across)
LIB=${LIB:-$HOME/lemo-opuscar}; R=$(cd "$(dirname "$0")/.." && pwd); S=$(cd "$1" && pwd); shift
python3 "$R/lib/make_vo.py" "$S"
rm -rf "$S/out/cs"; mkdir -p "$S/out"
cd "$LIB" && node core/render/still.mjs "$S" "$@" --out "$S/out/cs" --prefix c_ > "$S/out/still.log" 2>&1 || { tail -5 "$S/out/still.log"; exit 1; }
cd "$S/out/cs"; F=$(ls c_*.* | sort -t_ -k2 -g); IN=""; i=0; L=""
for f in $F; do IN="$IN -i $f"; L="$L[$i]scale=480:-1[a$i];"; i=$((i+1)); done
ST=""; LAY=""; for k in $(seq 0 $((i-1))); do ST="$ST[a$k]"; LAY="$LAY$((k%4*480))_$((k/4*270))|"; done
ffmpeg -v error -y $IN -filter_complex "$L${ST}xstack=inputs=$i:layout=${LAY%|}:fill=black" "$S/out/sheet.jpg" && echo "$S/out/sheet.jpg"
