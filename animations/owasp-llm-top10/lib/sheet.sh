#!/bin/sh
# contact sheet of an episode: sh lib/sheet.sh <episode> t1 t2 ...   → <episode>/out/sheet.jpg
LIB=${LIB:-$HOME/lemo-opuscar}; ROOT=$(cd "$(dirname "$0")/.." && pwd); EP="$ROOT/$1"; shift
"$LIB/.venv/bin/python" "$ROOT/lib/make_page.py" "$EP" > /dev/null
rm -rf "$EP/out/cs"; mkdir -p "$EP/out"
cd "$LIB" && node core/render/still.mjs "$EP" "$@" --out "$EP/out/cs" --prefix c_ > /dev/null || exit 1
.venv/bin/python core/render/sheet.py "$EP/out/sheet.jpg" $(ls "$EP"/out/cs/c_*.jpg | sort -t_ -k3 -n) --cols 4 --w 480
