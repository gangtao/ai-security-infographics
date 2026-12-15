"""Write <film>/vo.js and subtitles_en.srt from <film>/voice and timeline.json; copy the logo into <film>/assets."""
import json, os, sys, shutil
S = os.path.abspath(sys.argv[1]); LIBD = os.path.dirname(os.path.abspath(__file__))
TL = json.load(open(f'{S}/timeline.json')); DU = json.load(open(f'{S}/voice/out/dur.json'))
L = {l['id']: l for l in json.load(open(f'{S}/voice/lines.json'))}
vo = [dict(id=i, t=round(t, 3), d=DU[i], sub=L[i].get('sub', L[i]['text'])) for i, t in TL['vo']]
open(f'{S}/vo.js', 'w').write('const VO=' + json.dumps(vo) + ';\nconst FILM_DUR=' + str(TL['dur']) + ';\nconst V=(id,dt=0)=>VO.find(v=>v.id===id).t+dt, VE=(id,dt=0)=>{const v=VO.find(v=>v.id===id);return v.t+v.d+dt};\n')
f = lambda x: '%02d:%02d:%02d,%03d' % (x // 3600, x % 3600 // 60, int(x % 60), round(x % 1 * 1000) % 1000)
open(f'{S}/subtitles_en.srt', 'w').write(''.join(f'{k+1}\n{f(v["t"]-0.15)} --> {f(v["t"]+v["d"]+0.35)}\n{v["sub"]}\n\n' for k, v in enumerate(vo)))
os.makedirs(f'{S}/assets', exist_ok=True); shutil.copy(f'{LIBD}/timeplus-logo.png', f'{S}/assets/')
