"""Time the narration: python lib/plan.py <episode folder>
Reads voice/lines.json (each line may carry "pause": seconds of silence before it, default 0.5) and voice/out/dur.json,
writes timeline.json: {"dur", "vo": [[id, start], ...], "poster"}. The first line starts at 0.5 s (or lines[0]["pause"]);
the film ends "tail" seconds (default 3.4) after the last line; the poster is taken while the fix is on the whole page."""
import json, os, sys
H = os.path.abspath(sys.argv[1])
L = json.load(open(f'{H}/voice/lines.json')); D = json.load(open(f'{H}/voice/out/dur.json'))
t = L[0].get('pause', 0.5); vo = []
for i, l in enumerate(L):
    if i: t += l.get('pause', 0.5)
    vo.append([l['id'], round(t, 3)]); t += D[l['id']]
ids = [v[0] for v in vo]
poster = round(dict(vo)['v9'] + D['v9'] + 0.3, 2) if 'v9' in ids else 1
out = {'dur': round(t + L[-1].get('tail', 3.4), 2), 'vo': vo, 'poster': poster}
json.dump(out, open(f'{H}/timeline.json', 'w')); print(json.dumps(out))
