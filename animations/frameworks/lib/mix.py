"""Sound for a style sample: the shared narration + a small score + a few sounds on the page's cues.
Run: python shared/mix_simple.py <sample folder>.  Cues come from events.json ({type:'cue', name, t}); by name prefix:
  score_<inst>  the score's lead instrument (default marimba)     pop*  a rising blip      clasp*  a kalimba note (rising series)
  node*  glockenspiel                                              pulse* a filtered sweep  mv*  a soft whoosh
  tick*  a marimba tick                                            stop*  a low soft hit    title  a harp sweep
  sil0 / turn  music rests between them                            done  the closing chord (default DUR − 3)
Output: out/mix.wav (48 kHz stereo); voice ≈ 10 dB over the music while it speaks.
"""
import json, os, sys
import numpy as np, soundfile as sf, soxr
LIB = os.environ.get('LIB') or os.path.expanduser('~/lemo-opuscar')
sys.path.insert(0, LIB)
from core.audio import sampler as S
from core.audio.sfx import SR, bp, lp, hp, add, compress, limit, whoosh

HERE = os.path.abspath(sys.argv[1]); ROOT = HERE
EVJ = json.load(open(os.path.join(HERE, 'events.json')))
DUR = float(EVJ['dur']); N = int(DUR * SR)
CUES = [(e['name'], e['t']) for e in EVJ['ev'] if e.get('type') == 'cue']
STROKES = [(e['t'], e.get('dur', .2), e['type']) for e in EVJ['ev'] if e.get('type') in ('write', 'stroke', 'dash', 'tap')]
CUE = dict(CUES)
TL = json.load(open(os.path.join(ROOT, 'timeline.json')))
rng = np.random.default_rng(5); tt = np.arange(N) / SR
rms = lambda x: float(np.sqrt(np.mean(np.square(x)) + 1e-12)); db = lambda x: 20 * np.log10(x + 1e-12)
smooth = lambda x, s: np.convolve(x, np.ones(max(1, int(s * SR))) / max(1, int(s * SR)), 'same')

vo = np.zeros(N); vmask = np.zeros(N)
for vid, t0 in TL['vo']:
    x, sr = sf.read(os.path.join(ROOT, 'voice', 'out', vid + '.wav'), dtype='float32')
    if x.ndim > 1: x = x.mean(1)
    if sr != SR: x = soxr.resample(x, sr, SR)
    i = int(t0 * SR); n = min(len(x), N - i); vo[i:i + n] += x[:n]; vmask[i:i + n] = 1
vo = compress(hp(vo, 90) / (np.abs(hp(vo, 90)).max() + 1e-9) * 0.9, thr=0.22, ratio=3.0, att=0.003, rel=0.12)
duck = smooth(np.maximum(vmask, np.roll(vmask, int(0.12 * SR))), 0.15)

# ---- sounds on cues
fx = np.zeros((N, 2)); ev = []; k_clasp = 0; k_tick = 0
for name, t in CUES:
    if name.startswith('pop'): ev.append((t, 'kalimba', 76 + rng.integers(0, 3) * 2, 0.5, 0.35, rng.uniform(-.4, .4), 0.5))
    elif name.startswith('clasp'): ev.append((t, 'kalimba', [72, 76, 79, 84, 88][k_clasp % 5], 0.9, 0.45, -0.2 + 0.15 * k_clasp, 0.6)); k_clasp += 1
    elif name.startswith('node'): ev.append((t, 'glockenspiel', [84, 88, 91, 96][k_clasp % 4], 0.9, 0.35, 0.2, 0.45)); k_clasp += 1
    elif name.startswith('tick'): ev.append((t, 'marimba', [81, 84][k_tick % 2], 0.25, 0.25, 0.4, 0.4)); k_tick += 1
    elif name.startswith('stop'):
        ev.append((t, 'cellos_pizz', 33, 1.0, 0.7, 0.0, 0.9))
        n = int(0.15 * SR); add(fx, lp(rng.standard_normal(n), 400, 2) * np.exp(-np.arange(n) / SR / 0.04) * 0.3, t, 1.0, 0.0)
    elif name.startswith('pulse'): add(fx, bp(whoosh(1.2, 1.0), 400, 3000) * 0.06, t, 1.0, 0.2)
    elif name.startswith('mv'): add(fx, lp(whoosh(0.7, 1.0), 2200) * 0.045, t, 1.0, 0.0)
    elif name == 'title':
        for i, p in enumerate([57, 60, 64, 69, 72, 76]): ev.append((t + i * 0.04, 'harp', p, 1.5, 0.45, -0.3 + 0.12 * i, 0.6))

# ---- marker on the board (whiteboard films): a soft filtered squeak per stroke
for t0, d, ty in STROKES:
    n = int(min(max(d, .05), 1.2) * SR); env = np.sin(np.linspace(0, np.pi, n)) ** .6
    x = bp(rng.standard_normal(n), 1800 if ty == 'write' else 1200, 5200) * env * (0.035 if ty == 'write' else 0.045)
    add(fx, x, t0, 1.0, rng.uniform(-.3, .3))

# ---- score: four chords, soft, with a rest before the turn and a closing chord
lead = next((n[6:] for n, _ in CUES if n.startswith('score_')), 'marimba')
B = 0.6; DONE = CUE.get('done', DUR - 3.0)
prog = [[45, 57, 60, 64], [41, 57, 60, 65], [48, 55, 60, 64], [43, 55, 59, 62]]
t = 0.3; k = 0
while t < DONE - 0.3:
    ch = prog[(k // 8) % 4]
    if k % 8 == 0: ev.append((t, 'cellos_pizz', ch[0], 0.9, 0.5, -0.1, 0.8))
    ev.append((t, lead, ch[1 + (k * 2) % 3] + 12, 0.45, 0.22 + 0.05 * (k % 2 == 0), 0.15, 0.5))
    t += B; k += 1
for i, p in enumerate([41, 53, 60, 65, 69, 72, 77]): ev.append((DONE + i * 0.035, 'harp', p, 3.0, 0.55, -0.3 + i * 0.1, 0.9))
ev += [(DONE, 'vibraphone', 65, 3.0, 0.45, 0.0, 0.6), (DONE, 'vibraphone', 69, 3.0, 0.4, 0.1, 0.5), (DONE, 'cellos_pizz', 41, 1.5, 0.55, 0.0, 0.8)]
S.seed(7)
music = S.room(S.render(ev, dur=DUR + 3, master=False)[:N], size=0.4, mix=0.22)
gate = np.ones(N)
if 'sil0' in CUE and 'turn' in CUE:
    a, b = CUE['sil0'], CUE['turn']; gate *= 1 - np.clip((tt - a) / 0.25, 0, 1) * np.clip((b - tt) / 0.02, 0, 1)
if DONE - 0.6 > 0:  # a breath before the closing chord
    a, b = DONE - 0.6, DONE; gate *= 1 - np.clip((tt - a) / 0.2, 0, 1) * np.clip((b - tt) / 0.02, 0, 1)
music *= gate[:, None] * np.clip((DUR - tt) / 1.2, 0, 1)[:, None]
music = music - 0.37 * np.stack([bp(music[:, 0], 300, 4000), bp(music[:, 1], 300, 4000)], 1)
music *= (1 - 0.45 * duck)[:, None]
spk = vmask > 0
vg = rms(music[spk].mean(1)) * 10 ** (10 / 20) / rms(vo[spk])
mix = fx + music + np.stack([vo * vg, vo * vg], 1)
print(f'voice vs music (RMS while speaking): {db(rms(vo[spk]) * vg) - db(rms(music[spk].mean(1))):.1f} dB')
mix = np.stack([limit(compress(mix[:, c], thr=0.35, ratio=2.0)) for c in (0, 1)], 1) * np.clip((DUR - tt) / 0.25, 0, 1)[:, None]
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
sf.write(os.path.join(HERE, 'out', 'mix.wav'), mix.astype(np.float32), SR)
