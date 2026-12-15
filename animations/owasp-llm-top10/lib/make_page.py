"""Assemble <episode>/index.html: the Lemo-Opuscar Sketchnote engine (lib/base_index.html, copied from the library's
styles/sketchnote/demo/index.html, MIT) + lib/parts.js (drawings) + [lib/common.js] + <episode>/film.js.
Also copies the shared fonts, glyphs and logo next to the page (the page is served from the episode folder).
Run: python3 lib/make_page.py <episode folder>"""
import os, sys, shutil
LIBD = os.path.dirname(os.path.abspath(__file__))
HERE = os.path.abspath(sys.argv[1])
for d in ('fonts', 'assets'):
    shutil.copytree(os.path.join(LIBD, d), os.path.join(HERE, d), dirs_exist_ok=True)
shutil.copy(os.path.join(LIBD, 'glyphs.json'), HERE)
src = open(os.path.join(LIBD, 'base_index.html')).read().split('\n')
engine = '\n'.join(src[34:356])        # seeded randomness .. composite parts / subject drawings
paperfn = '\n'.join(src[597:614])      # paper grain + dot grid
film = open(os.path.join(HERE, 'film.js')).read()
scene = open(os.path.join(LIBD, 'parts.js')).read() + '\n'
if '@common' in film.split('\n')[0]: scene += open(os.path.join(LIBD, 'parts2.js')).read() + '\n' + open(os.path.join(LIBD, 'common.js')).read() + '\n'
scene += film
head = r'''<!doctype html>
<html><head><meta charset="utf-8">
<style>
@font-face{font-family:KB;src:url(fonts/Kalam-Bold.ttf);font-display:block}
@font-face{font-family:PH;src:url(fonts/PatrickHand-Regular.ttf);font-display:block}
@font-face{font-family:IM;src:url(fonts/Inter-Medium.ttf);font-display:block}
html,body{margin:0;background:#fbfaf6;overflow:hidden}
canvas{display:block}
</style></head>
<body><canvas id="c" width="1920" height="1080"></canvas>
<script>
// OWASP Top 10 for LLM Applications 2026, a Sketchnote film. Engine from Lemo-Opuscar Sketchnote (MIT).
const W = 1920, H = 1080, FPS = 24;
const cv = document.getElementById('c'), ctx = cv.getContext('2d');
const OC = document.createElement('canvas'); OC.width = W; OC.height = H; const octx = OC.getContext('2d');
const QS = new URLSearchParams(location.search), BASE = true;   // the library's own Sketchnote look
// base = the library's "honey & graphite"; mine = Timeplus pink on the same paper, ink #19171D
const PL = BASE
  ? { paper: '#fbfaf6', ink: [30, 30, 34], ink2: '#5b5852', acc: [255, 205, 40], accA: 0.80, accD: [245, 170, 0], accS: [232, 140, 0],
      fill: [255, 205, 40], fillA: 0.35, hi: [255, 205, 40], hiA: 0.62,
      shd: [100, 100, 110], shd2: [80, 80, 92], shd3: [52, 52, 64], dot: [150, 144, 132] }
  : { paper: '#fbfaf6', ink: [25, 23, 29], ink2: '#5b5760', acc: [213, 63, 140], accA: 0.70, accD: [190, 40, 118], accS: [160, 30, 100],
      fill: [255, 238, 246], fillA: 1.0, hi: [213, 63, 140], hiA: 0.30,
      shd: [100, 100, 110], shd2: [80, 80, 92], shd3: [52, 52, 64], dot: [150, 144, 140] };
const rgba = (c, a) => `rgba(${c.map(v => Math.round(v)).join(',')},${a})`;
const hex = c => '#' + c.map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
const PAPER = PL.paper, DOT = rgba(PL.dot, 0.55);
const INK = hex(PL.ink), INK2 = PL.ink2;
const YEL = rgba(PL.acc, PL.accA), YELD = rgba(PL.accD, 0.95), YELS = rgba(PL.accS, 0.22);
const ACCF = rgba(PL.fill, PL.fillA), HILITE = rgba(PL.hi, PL.hiA);
const GRY = rgba(PL.shd, 0.16), GRY2 = rgba(PL.shd2, 0.28), GRYD = rgba(PL.shd3, 0.45);
const INKM = a => rgba(PL.ink, a);
const TAU = Math.PI * 2;
'''
tail = r'''
window.render = function (t) {
  const f = Math.round(t * FPS); BOIL = Math.floor(f / 2) % 3;
  const c = cam(t);
  paper(c);
  for (const e of EL) { if (t < e.t0) continue; SEED = e.seed; e.draw(clamp((t - e.t0) / e.d)); }
  subtitles(t);
};
// subtitles: a paper slip taped to the bottom of the frame (screen space), one line of English in the note hand
// (the style's upper subtitle line, in its place and size). Cues: voice start → max(1.8 s, speech + 0.6 s), before the next line.
let SUBS = [];
function subtitles(t) {
  if (QS.get('nosub')) return;
  const L = SUBS.find(l => t >= l.c0 && t < l.c1); if (!L) return;
  const a = clamp(Math.min((t - L.c0) / 0.2, (L.c1 - t) / 0.2)), rise = (1 - eo(clamp((t - L.c0) / 0.3))) * 6;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a;
  ctx.font = '42px PH'; const we = ctx.measureText(L.text).width;
  const cw = we + 80, ch = 76, x0 = W / 2 - cw / 2, y0 = H - 26 - ch + rise;
  ctx.fillStyle = 'rgba(80,80,92,0.10)'; ctx.fill(pathOf(rrect(x0 + 4, y0 + 5, cw, ch, 10)));
  ctx.fillStyle = PAPER; ctx.globalAlpha = a * 0.95; ctx.fill(pathOf(rrect(x0, y0, cw, ch, 10)));
  ctx.globalAlpha = a; ctx.save(); ctx.translate(x0 + 30, y0 + 2); ctx.rotate(-0.16); ctx.globalCompositeOperation = 'multiply';
  ctx.fillStyle = rgba(PL.shd, 0.22); ctx.fillRect(-34, -11, 68, 22); ctx.restore();
  ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.fillStyle = INK; ctx.fillText(L.text, W / 2, y0 + 51);
  ctx.restore();
}
async function boot() {
  GLY = await (await fetch('glyphs.json')).json();
  await Promise.all(['KB', 'PH', 'IM'].map(f => document.fonts.load(`40px ${f}`, 'Ag')));
  const TLJ = await (await fetch('timeline.json')).json();
  const LINES = await (await fetch('voice/lines.json')).json(), DURS = await (await fetch('voice/out/dur.json')).json();
  SUBS = TLJ.vo.map(([id, t0], i) => { const L = LINES.find(l => l.id === id), nx = TLJ.vo[i + 1];
    return { id, text: L.sub || L.text, c0: t0, c1: Math.min(nx ? nx[1] - 0.1 : 1e9, Math.max(t0 + 1.8, t0 + DURS[id] + 0.6)) }; });
  window.SUBS = SUBS; window.TLJ = TLJ; window.VDUR = DURS;
  LOGO = new Image(); LOGO.src = 'assets/timeplus-logo.png'; await LOGO.decode();
  makeGrain(); buildPage();
  window.EV = EL.filter(e => e.kind !== 'fill').map(e => { const c = cam(e.t0 + e.d / 2), x = toScreen(c, e.wx, 0)[0]; return { t: +e.t0.toFixed(4), type: e.kind, d: +e.d.toFixed(4), pan: +clamp((x / W) * 2 - 1, -1, 1).toFixed(3) }; });
  for (const [k, v] of Object.entries(CUE)) window.EV.push({ t: v, type: 'cue', name: k });
  window.render(0); window.READY = true;
}
boot();
</script>
</body></html>
'''
open(os.path.join(HERE, 'index.html'), 'w').write(head + engine + '\n' + paperfn + '\n' + scene + tail)
print('index.html written')
