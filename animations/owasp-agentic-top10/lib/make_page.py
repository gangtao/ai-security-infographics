"""Prepare an episode folder for rendering: python lib/make_page.py <episode folder>
Copies the shared engine, template, fonts and logo next to the page, writes index.html, vo.js (voice timing from
timeline.json, dur.json and lines.json) and subtitles_en.srt."""
import json, os, sys, shutil
LIB = os.path.dirname(os.path.abspath(__file__)); H = os.path.abspath(sys.argv[1])
TL = json.load(open(f'{H}/timeline.json')); DU = json.load(open(f'{H}/voice/out/dur.json'))
L = {l['id']: l for l in json.load(open(f'{H}/voice/lines.json'))}
vo = [dict(id=i, t=round(t, 3), d=DU[i], sub=L[i].get('sub', L[i]['text'])) for i, t in TL['vo']]
open(f'{H}/vo.js', 'w').write('const VO=' + json.dumps(vo) + ';\nconst FILM_DUR=' + str(TL['dur']) + ';\n'
  'const V=(id,dt=0)=>VO.find(v=>v.id===id).t+dt, VE=(id,dt=0)=>{const v=VO.find(v=>v.id===id);return v.t+v.d+dt};\n')
f = lambda x: '%02d:%02d:%02d,%03d' % (x // 3600, x % 3600 // 60, int(x % 60), round(x % 1 * 1000) % 1000)
open(f'{H}/subtitles_en.srt', 'w').write(''.join(f'{k+1}\n{f(max(0, v["t"]-0.15))} --> {f(v["t"]+v["d"]+0.35)}\n{v["sub"]}\n\n' for k, v in enumerate(vo)))
for d in ('fonts', 'assets'): shutil.copytree(f'{LIB}/{d}', f'{H}/{d}', dirs_exist_ok=True)
for fn in ('engine.js', 'common.js'): shutil.copy(f'{LIB}/{fn}', f'{H}/{fn}')
open(f'{H}/index.html', 'w').write('''<!doctype html>
<html><head><meta charset="utf-8"><title>%s</title>
<style>@font-face{font-family:Jost;src:url(fonts/Jost.ttf) format('truetype');font-weight:100 900}
html,body{margin:0;background:#F3F0EA;overflow:hidden}canvas{display:block}</style></head><body>
<canvas id="c" width="1920" height="1080"></canvas>
<script src="vo.js"></script><script src="engine.js"></script><script src="common.js"></script><script src="film.js"></script>
</body></html>
''' % os.path.basename(H))
