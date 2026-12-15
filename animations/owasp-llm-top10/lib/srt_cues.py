"""Subtitle cues (same rule as the page): voice start -> max(1.8 s, speech + 0.6 s), before the next line. Writes out/srt.json."""
import json, os, sys
H = os.path.abspath(sys.argv[1])
tl = json.load(open(f'{H}/timeline.json')); L = {l['id']: l for l in json.load(open(f'{H}/voice/lines.json'))}
D = json.load(open(f'{H}/voice/out/dur.json')); vo = tl['vo']; cues = []
for i, (vid, t0) in enumerate(vo):
    t1 = max(t0 + 1.8, t0 + D[vid] + 0.6)
    if i + 1 < len(vo): t1 = min(t1, vo[i + 1][1] - 0.1)
    cues.append({'t0': t0, 't1': round(t1, 3), 'text': L[vid].get('sub', L[vid]['text'])})
os.makedirs(f'{H}/out', exist_ok=True); json.dump(cues, open(f'{H}/out/srt.json', 'w'), indent=1)
