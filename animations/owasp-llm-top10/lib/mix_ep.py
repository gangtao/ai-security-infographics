"""Sound for an episode (LLM02–LLM10, intro, outro): English narration (Kokoro am_michael) + pen foley + a small plucked score.
Run: python lib/mix_ep.py <episode folder>. Story cues come from the page (events.json): whip, title, user, robot, turn, act, pull,
fix2, moral, swash, logo; optional sil0 (music stops before the turn), and any number of mv* (camera moves), flick*, hilite*, thud*.
Pen foley technique adapted from Lemo-Opuscar's Sketchnote demo mix (MIT).
Inputs: events.json (one event per stroke + story cues, exported from index.html). Output: out/mix.wav (48 kHz stereo).
Run:  "$LIB/.venv/bin/python" mix.py   (LIB = the Lemo-Opuscar library folder)
"""
import json, os, sys
import numpy as np, soundfile as sf, soxr
LIB = os.environ.get('LIB') or os.path.expanduser('~/lemo-opuscar')
sys.path.insert(0, LIB)
from core.audio import sampler as S
from core.audio.sfx import SR, bp, lp, hp, add, compress, limit, click, whoosh

HERE = os.path.abspath(sys.argv[1])
EVJ = json.load(open(os.path.join(HERE, 'events.json')))
DUR = float(EVJ['dur']); N = int(DUR * SR); EV = EVJ['ev']
CUE = {e['name']: e['t'] for e in EV if e['type'] == 'cue'}
rng = np.random.default_rng(31)
tt = np.arange(N) / SR
TLJ = json.load(open(os.path.join(HERE, 'timeline.json')))
rms = lambda x: float(np.sqrt(np.mean(np.square(x)) + 1e-12))
db = lambda x: 20 * np.log10(x + 1e-12)


def smooth(x, sec):
    k = max(1, int(sec * SR)); return np.convolve(x, np.ones(k) / k, 'same')


# ---------------- voice ----------------
vo = np.zeros(N); vmask = np.zeros(N)
for vid, t0 in TLJ['vo']:
    x, sr = sf.read(os.path.join(HERE, 'voice', 'out', vid + '.wav'), dtype='float32')
    if x.ndim > 1: x = x.mean(1)
    if sr != SR: x = soxr.resample(x, sr, SR)
    i = int(t0 * SR); n = min(len(x), N - i); vo[i:i + n] += x[:n]; vmask[i:i + n] = 1
vo = hp(vo, 90)
vo = compress(vo / (np.abs(vo).max() + 1e-9) * 0.9, thr=0.22, ratio=3.0, att=0.003, rel=0.12)


# ---------------- pen foley ----------------
def activity(kind):
    a = np.zeros(N); pw = np.zeros(N)
    for e in EV:
        if e['type'] != kind: continue
        i0 = max(0, int(e['t'] * SR)); i1 = min(N, int((e['t'] + max(e['d'], 0.03)) * SR))
        if i1 <= i0: continue
        n = i1 - i0; env = np.ones(n); r = min(n // 3, int(0.012 * SR))
        if r > 0: env[:r] = np.linspace(0, 1, r); env[-r:] = np.linspace(1, 0, r)
        a[i0:i1] += env; pw[i0:i1] += env * e.get('pan', 0)
    pan = np.where(a > 1e-6, pw / np.maximum(a, 1e-6), 0)
    return smooth(1 - np.exp(-a * 0.9), 0.02), smooth(pan, 0.02)


def scratch_noise(lo, hi, grain_hz, depth, seed):
    r = np.random.default_rng(seed); x = bp(r.standard_normal(N), lo, hi, 2)
    g = lp(np.abs(r.standard_normal(N)), grain_hz, 1); g = g / (np.percentile(g, 95) + 1e-9)
    return x * ((1 - depth) + depth * g)


def wobble(rate, seed):
    r = np.random.default_rng(seed)
    ph = np.cumsum(rate * (1 + 0.35 * lp(r.standard_normal(N), 3, 1) * 8) / SR) * 2 * np.pi
    return 0.55 + 0.45 * np.abs(np.sin(ph))


def pan_st(x, pan):
    th = (pan + 1) * np.pi / 4; return np.stack([x * np.cos(th), x * np.sin(th)], 1)


foley = np.zeros((N, 2))
for kind, (lo, hi, gh, dep, rate, pw, g, sd) in {
        'pen': (2400, 6500, 900, 0.85, 6, 1.0, 0.14, 1),
        'write': (2000, 6000, 700, 0.9, 11, 1.5, 0.17, 3),
        'marker': (700, 3200, 300, 0.6, 14, 2.0, 0.14, 5)}.items():
    lv, pn = activity(kind)
    foley += pan_st(scratch_noise(lo, hi, gh, dep, sd) * wobble(rate, sd + 1) ** pw * lv, pn * 0.6) * g
for e in EV:
    if e['type'] in ('pen', 'write') and e['d'] >= 0.12:
        add(foley, hp(click(pitch=0.55 + rng.random() * 0.2, v=1.0), 1500) * 0.04, max(0, e['t']), 1.0, e.get('pan', 0) * 0.6)
duck = smooth(np.maximum(vmask, np.roll(vmask, int(0.12 * SR))), 0.15)
foley *= (1 - 0.5 * duck)[:, None]                                   # pens step back under the voice
room = lp(rng.standard_normal(N), 500, 2) * 0.004
foley += np.stack([room, np.roll(room, 997)], 1)
def cues(prefix): return [v for k, v in CUE.items() if k.startswith(prefix)]
for t in cues('hilite'):   # a highlighter: one broad "fsh"
    d = 0.5; fs = bp(rng.standard_normal(int(d * SR)), 600, 2600, 2) * np.sin(np.linspace(0, np.pi, int(d * SR))) ** 0.7
    add(foley, fs * 0.22, t, 1.0, 0.4)
for t in cues('flick'):    # three paper flicks
    for i in range(3):
        n = int(0.09 * SR); f = hp(rng.standard_normal(n), 2500) * np.exp(-np.arange(n) / SR / 0.02)
        add(foley, f * 0.1, t + 0.08 + i * 0.15, 1.0, 0.4 + 0.2 * i)
for t in cues('thud') + cues('logo'):   # paper pressed onto the page
    n = int(0.12 * SR); th = lp(rng.standard_normal(n), 600, 2) * np.exp(-np.arange(n) / SR / 0.03)
    add(foley, th * 0.25, t + 0.05, 1.0, 0.0)
if 'whip' in CUE: add(foley, lp(whoosh(0.8, 1.0), 3000) * 0.08, CUE['whip'] - 0.05, 1.0, -0.3)
for i, t in enumerate(cues('mv')): add(foley, lp(whoosh(0.6, 1.0), 2200) * 0.045, t, 1.0, [-0.4, 0.3, 0.4, -0.2][i % 4])
if 'pull' in CUE: add(foley, lp(whoosh(1.2, 1.0), 2500) * 0.07, CUE['pull'], 1.0, 0.0)
if 'moral' in CUE: add(foley, lp(whoosh(0.8, 1.0), 2200) * 0.05, CUE['moral'] - 0.3, 1.0, -0.3)

# ---------------- score: 100 bpm, small and plucked ----------------
B = 0.6
g = lambda k, d=None: CUE.get(k, d)
SEC = [  # (start, end, chord tones low→high, texture)
    (g('whip'), g('user'), [45, 57, 60, 64, 69], 'marimba'),      # Am
    (g('user'), g('robot'), [41, 57, 60, 65, 69], 'marimba'),     # F
    (g('robot'), g('sil0', g('turn')), [43, 55, 59, 62, 67], 'eighths'),   # G, rising
    (g('turn'), g('act'), [38, 57, 62, 65, 69], 'bowed'),         # Dm, held at the turn
    (g('act'), g('pull'), [38, 57, 62, 65, 69], 'tense'),         # Dm, eighths
    (g('pull'), g('fix2'), [46, 58, 62, 65, 70], 'climb'),        # Bb: the fix
    (g('fix2'), g('moral', 1e9) - 0.6, [41, 57, 60, 65, 69], 'marimba'),   # F
    (g('moral'), g('swash'), [41, 57, 60, 65, 69], 'marimba')]    # F
SEC = [(a, min(b, DUR - 0.5), ns, tx) for a, b, ns, tx in SEC if a is not None and b is not None]
SEC = [s for s in SEC if s[1] > s[0] + 0.3]
ev = []
for i, (a, b, ns, tex) in enumerate(SEC):
    ev.append((a, 'cellos_pizz', ns[0] if ns[0] < 52 else ns[0] - 12, 0.9, 0.55, -0.1, 0.8))
    if tex != 'bowed': ev.append((a, 'kalimba', ns[4] + 12 if i % 2 else ns[3] + 12, 1.2, 0.45, -0.25, 0.65))
    if tex == 'bowed':
        for j, n in enumerate(ns[1:]): ev.append(dict(t=a + 0.08 * j, inst='vibraphone_bowed', pitch=n, dur=b - a + 0.3, vel=0.42, pan=-0.3 + 0.2 * j, gain=0.55, attack=0.4))
        continue
    step = B / 2 if tex in ('eighths', 'tense') else B
    t = a + B; k = 0
    while t < b - 0.05:
        if tex in ('marimba', 'eighths'):
            ev.append((t, 'marimba', ns[1 + (k * 2) % 4] + (12 if tex == 'eighths' and k > 3 else 0), 0.4, 0.24 + 0.05 * (k % 2 == 0), 0.15, 0.5))
        elif tex == 'tense':
            ev.append((t, 'marimba', [69, 65, 62, 57][k % 4], 0.35, 0.22 + 0.06 * (k % 4 == 0), 0.2, 0.5))
            if k % 4 == 0: ev.append((t, 'cellos_pizz', 38, 0.6, 0.4, -0.1, 0.6))
        if tex in ('marimba',) and k % 4 == 3: ev.append((t, 'cellos_pizz', ns[0] + 7 if ns[0] + 7 < 60 else ns[0], 0.6, 0.33, -0.1, 0.6))
        t += step; k += 1
    if tex == 'tense':   # descending kalimba as it obeys
        for j, n in enumerate([81, 77, 74, 69]): ev.append((a + 0.1 + j * 0.3, 'kalimba', n, 0.9, 0.42, 0.3, 0.55))
    if tex == 'climb':
        for j, n in enumerate([74, 77, 82, 86, 89]):
            ev.append((a + 0.3 + j * 0.42, 'glockenspiel', n, 0.8, 0.3 + 0.04 * j, 0.3, 0.42))
            ev.append((a + 0.3 + j * 0.42, 'marimba', n - 24, 0.4, 0.3, 0.1, 0.5))
DONE = CUE.get('swash', DUR - 2.5)   # closing chord on the yellow swash under the moral
for i, p in enumerate([41, 53, 60, 65, 69, 72, 77]):
    ev.append((DONE + i * 0.035, 'harp', p, 3.0, 0.6, -0.3 + i * 0.1, 0.9))
ev += [(DONE, 'vibraphone', 65, 3.0, 0.5, 0.0, 0.6), (DONE, 'vibraphone', 69, 3.0, 0.45, 0.1, 0.5),
       (DONE + 0.02, 'glockenspiel', 89, 2.4, 0.5, 0.2, 0.5), (DONE, 'cellos_pizz', 41, 1.5, 0.6, 0.0, 0.85)]
S.seed(7)
music = S.render(ev, dur=DUR + 3, master=False)[:N]
music = S.room(music, size=0.4, mix=0.22)
# the silence before the turn and the rest before the moral: music cut clean (room tone stays)
gate = np.ones(N)
for a, b in [(g('sil0', g('turn')), g('turn')), (g('moral', 1e9) - 0.6, g('moral'))]:
    if a is None or b is None: continue
    gate *= 1 - np.clip((tt - a) / 0.25, 0, 1) * np.clip((b - tt) / 0.02, 0, 1)
music *= gate[:, None]
music *= np.clip((DUR - tt) / 1.2, 0, 1)[:, None]

music = music - 0.37 * np.stack([bp(music[:, 0], 300, 4000), bp(music[:, 1], 300, 4000)], 1)   # room for the voice
music *= (1 - 0.45 * duck)[:, None]                                                            # and it ducks while he speaks
# ---------------- balance: voice ~10 dB above the music (RMS while speaking) ----------------
spk = vmask > 0
mr = rms(music.mean(1)); fr = rms(foley.mean(1))
music *= fr * 1.4 / mr
vg = rms(music[spk].mean(1)) * 10 ** (10 / 20) / rms(vo[spk])
pv = db(rms(vo[spk]) * vg) - db(rms(foley[spk].mean(1)))
if pv < 10: foley *= 10 ** ((pv - 10) / 20)   # keep the voice at least 10 dB over the pens
mix = foley + music + np.stack([vo * vg, vo * vg], 1)
print(f'voice vs music (RMS while speaking): {db(rms(vo[spk]) * vg) - db(rms(music[spk].mean(1))):.1f} dB; voice vs pens: {db(rms(vo[spk]) * vg) - db(rms(foley[spk].mean(1))):.1f} dB')
mix = np.stack([limit(compress(mix[:, c], thr=0.35, ratio=2.0)) for c in (0, 1)], 1)
mix *= np.clip((DUR - tt) / 0.25, 0, 1)[:, None]
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
sf.write(os.path.join(HERE, 'out', 'mix.wav'), mix.astype(np.float32), SR)
used = ['cellos_pizz', 'marimba', 'kalimba', 'glockenspiel', 'harp', 'vibraphone', 'vibraphone_bowed']
cr = S.credits(used); open(os.path.join(HERE, 'out', 'instruments.txt'), 'w').write('\n'.join(cr) if isinstance(cr, list) else str(cr))
print('mix', mix.shape, 'peak', round(float(np.abs(mix).max()), 3))
