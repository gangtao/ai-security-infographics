#!/bin/sh
# The full film: intro, LLM01–LLM10, outro (each built first with build.sh). Each episode's last 1.2 s is cut and it fades
# to paper, so the next page starts on blank paper.  sh lib/full.sh  →  full/owasp-llm-top10-2026.mp4 (+ -720p)
set -e
ROOT=$(cd "$(dirname "$0")/.." && pwd); cd "$ROOT"; mkdir -p full
EPS="intro $(ls -d llm[0-9][0-9]-*/ | tr -d /) outro"
IN=""; F=""; i=0
for e in $EPS; do
  d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$e/$e.mp4")
  case $e in outro) cut=0;; *) cut=1.2;; esac
  T=$(python3 -c "print(round($d-$cut,3))"); FO=$(python3 -c "print(round($d-$cut-0.35,3))")
  IN="$IN -i $e/$e.mp4"
  F="$F[$i:v]trim=0:$T,setpts=PTS-STARTPTS,fade=t=out:st=$FO:d=0.35:color=0xfbfaf6[v$i];[$i:a]atrim=0:$T,asetpts=PTS-STARTPTS,afade=t=out:st=$FO:d=0.35[a$i];"
  i=$((i+1))
done
CAT=""; j=0; while [ $j -lt $i ]; do CAT="$CAT[v$j][a$j]"; j=$((j+1)); done
ffmpeg -v error -y $IN -filter_complex "${F}${CAT}concat=n=$i:v=1:a=1[v][a]" -map "[v]" -map "[a]" \
  -c:v libx264 -crf 20 -preset slow -pix_fmt yuv420p -r 24 -c:a aac -b:a 192k -movflags +faststart full/owasp-llm-top10-2026.mp4
ffmpeg -v error -y -i full/owasp-llm-top10-2026.mp4 -vf scale=1280:720 -c:v libx264 -crf 27 -preset slow -c:a aac -b:a 112k -movflags +faststart full/owasp-llm-top10-2026-720p.mp4
ffmpeg -i full/owasp-llm-top10-2026.mp4 -af ebur128 -f null - 2>&1 | grep -A1 "Integrated" | tail -2
ffprobe -v error -show_entries format=duration -of csv=p=0 full/owasp-llm-top10-2026.mp4
# chapters for the description: start time of each part
t=0; for e in $EPS; do d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$e/$e.mp4"); case $e in outro) cut=0;; *) cut=1.2;; esac
  python3 -c "t=$t;print(f'{int(t//60)}:{int(t%60):02d}  $e')"; t=$(python3 -c "print($t+$d-$cut)"); done > full/chapters.txt
cat full/chapters.txt
