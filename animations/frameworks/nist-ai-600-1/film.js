// NIST AI 600-1 intro: Pictogram Motion. Twelve GenAI risks as twelve pictogram cards, each card tied back to the four
// AI RMF functions by its own action counts (from the repo's data/genai.js), then 212 actions, the four themes, the wall.
// Engine: Lemo-Opuscar's pictogram-motion engine.js (window.G). Pictograms below are our own geometry.
(function () {
  const { W, H, E, clamp, lerp, inv, rng, mix, rgba, F } = G;
  const CREAM = G.CREAM;
  const ACC = '#D53F8C';
  const mk = (t, fg) => ({ t, fg });
  const HUES = {
    rose: mk(['#8f1f58', '#b02c6f', '#d53f8c', '#e06aa6', '#eb97c2'], CREAM),
    plum: mk(['#3b1f5c', '#4b2a73', '#5e3a8c', '#7b5aa6', '#9d82bf'], CREAM),
    teal: mk(['#0b4f55', '#0f6168', '#16767e', '#3a9198', '#69adb2'], CREAM),
    amber: mk(['#b9791a', '#d08e22', '#e3a43a', '#ecbb64', '#f3d193'], '#231902'),
    slate: mk(['#1f2d3d', '#2a3b4f', '#384c63', '#506680', '#71859d'], CREAM),
  };
  for (const k in HUES) { const P = HUES[k]; P.key = k; P.base = P.t[2]; P.far = mix(P.fg, P.t[2], .42); G.PAL[k] = P; }
  const INKP = G.PAL.ink;

  // ───────── timing from the voice (char position inside the line → seconds)
  const L = Object.fromEntries(VO.map(v => [v.id, v]));
  const at = (id, word, k = 0) => { const v = L[id], s = v.sub.toLowerCase(); let i = -1; for (let n = 0; n <= k; n++) i = s.indexOf(word.toLowerCase(), i + 1);
    if (i < 0) throw new Error(word + ' not in ' + id); return v.t + v.d * i / s.length; };

  // ───────── the twelve risks (names and per-function action counts from data/genai.js)
  const RISKS = [
    ['confabulation', 'Confabulation', 'v4', 'confabulation', 'plum', { GV: 3, MP: 0, MS: 10, MG: 5 }],
    ['violent', 'Dangerous, Violent or Hateful Content', 'v4', 'dangerous', 'plum', { GV: 8, MP: 7, MS: 11, MG: 5 }],
    ['obscene', 'Obscene, Degrading and/or Abusive Content', 'v4', 'obscene', 'plum', { GV: 5, MP: 3, MS: 3, MG: 3 }],
    ['cbrn', 'CBRN Information or Capabilities', 'v4', 'chemical', 'plum', { GV: 13, MP: 4, MS: 9, MG: 5 }],
    ['bias', 'Harmful Bias and Homogenization', 'v5', 'harmful', 'teal', { GV: 12, MP: 9, MS: 24, MG: 12 }],
    ['integrity', 'Information Integrity', 'v5', 'information', 'teal', { GV: 15, MP: 14, MS: 30, MG: 14 }],
    ['humanai', 'Human-AI Configuration', 'v5', 'humans', 'teal', { GV: 14, MP: 10, MS: 23, MG: 11 }],
    ['privacy', 'Data Privacy', 'v6', 'privacy', 'amber', { GV: 9, MP: 9, MS: 7, MG: 4 }],
    ['ip', 'Intellectual Property', 'v6', 'intellectual', 'amber', { GV: 12, MP: 9, MS: 3, MG: 4 }],
    ['infosec', 'Information Security', 'v7', 'information', 'slate', { GV: 16, MP: 6, MS: 19, MG: 10 }],
    ['chain', 'Value Chain and Component Integration', 'v7', 'value', 'slate', { GV: 22, MP: 5, MS: 3, MG: 6 }],
    ['env', 'Environmental Impacts', 'v7', 'environmental', 'slate', { GV: 0, MP: 0, MS: 4, MG: 0 }],
  ];
  const GROUP = { v4: 'WHAT THE MODEL SAYS', v5: 'PEOPLE AND SOCIETY', v6: 'DATA', v7: 'THE SYSTEM' };
  const FN = [['GV', 'GOVERN'], ['MP', 'MAP'], ['MS', 'MEASURE'], ['MG', 'MANAGE']];

  // ───────── pictograms: flat geometry, round caps, at most two tones (fg, far); box ≈ 2s × 2s around (x, y)
  const P = {};
  const bar = (c, a, b, w, col) => G.seg(c, a, b, w, col);
  P.genai = (c, x, y, s, fg, bg) => { G.rrect(c, x - s, y - .8 * s, 2 * s, 1.4 * s, .38 * s, fg); G.poly(c, [[x - .55 * s, y + .5 * s], [x - .2 * s, y + .5 * s], [x - .7 * s, y + .95 * s]], fg);
    const sp = (cx, cy, r) => G.poly(c, [[cx, cy - r], [cx + .22 * r, cy - .22 * r], [cx + r, cy], [cx + .22 * r, cy + .22 * r], [cx, cy + r], [cx - .22 * r, cy + .22 * r], [cx - r, cy], [cx - .22 * r, cy - .22 * r]], bg);
    sp(x - .1 * s, y - .12 * s, .48 * s); sp(x + .55 * s, y - .42 * s, .2 * s); };
  P.confabulation = (c, x, y, s, fg, bg) => { G.rrect(c, x - s, y - .85 * s, 2 * s, 1.45 * s, .38 * s, fg); G.poly(c, [[x + .25 * s, y + .55 * s], [x + .6 * s, y + .55 * s], [x + .75 * s, y + 1.0 * s]], fg);
    c.save(); c.strokeStyle = bg; c.lineCap = 'round'; c.lineWidth = .17 * s; c.beginPath(); c.arc(x, y - .32 * s, .27 * s, Math.PI * 1.05, Math.PI * 2.45); c.lineTo(x, y + .08 * s); c.stroke(); c.restore();
    G.disc(c, x, y + .33 * s, .1 * s, bg); };
  P.violent = (c, x, y, s, fg, bg) => { c.save(); c.fillStyle = fg; c.strokeStyle = fg; c.lineJoin = 'round'; c.lineWidth = .28 * s; c.beginPath(); c.moveTo(x, y - .85 * s); c.lineTo(x + .95 * s, y + .78 * s); c.lineTo(x - .95 * s, y + .78 * s); c.closePath(); c.fill(); c.stroke(); c.restore();
    bar(c, [x, y - .3 * s], [x, y + .2 * s], .2 * s, bg); G.disc(c, x, y + .5 * s, .11 * s, bg); };
  P.obscene = (c, x, y, s, fg, bg, far) => { G.rrect(c, x - s, y - .8 * s, 2 * s, 1.6 * s, .16 * s, fg); G.rrect(c, x - .82 * s, y - .62 * s, 1.64 * s, 1.24 * s, .06 * s, bg);
    G.poly(c, [[x - .82 * s, y + .62 * s], [x - .3 * s, y - .1 * s], [x + .1 * s, y + .3 * s], [x + .4 * s, y], [x + .82 * s, y + .62 * s]], far); G.disc(c, x + .45 * s, y - .32 * s, .14 * s, far);
    c.save(); c.translate(x, y); c.rotate(-.42); G.rrect(c, -1.15 * s, -.17 * s, 2.3 * s, .34 * s, .17 * s, bg); G.rrect(c, -1.1 * s, -.11 * s, 2.2 * s, .22 * s, .11 * s, fg); c.restore(); };
  P.cbrn = (c, x, y, s, fg, bg, far) => { const top = y - .95 * s; G.rrect(c, x - .3 * s, top, .6 * s, .14 * s, .07 * s, fg);
    G.poly(c, [[x - .2 * s, top + .1 * s], [x + .2 * s, top + .1 * s], [x + .2 * s, y - .25 * s], [x + .85 * s, y + .78 * s], [x - .85 * s, y + .78 * s], [x - .2 * s, y - .25 * s]], fg);
    G.poly(c, [[x - .52 * s, y + .27 * s], [x + .52 * s, y + .27 * s], [x + .72 * s, y + .62 * s], [x - .72 * s, y + .62 * s]], far);
    G.disc(c, x - .12 * s, y + .05 * s, .09 * s, bg); G.disc(c, x + .12 * s, y - .18 * s, .06 * s, bg); };
  P.bias = (c, x, y, s, fg) => { bar(c, [x, y - .7 * s], [x, y + .75 * s], .16 * s, fg); G.rrect(c, x - .45 * s, y + .7 * s, .9 * s, .16 * s, .08 * s, fg); G.disc(c, x, y - .75 * s, .13 * s, fg);
    const a = .26, l = .82 * s, L = [x - Math.cos(a) * l, y - .62 * s - Math.sin(-a) * l], R = [x + Math.cos(a) * l, y - .62 * s - Math.sin(a) * l]; bar(c, L, R, .12 * s, fg);
    for (const [px, py] of [L, R]) { bar(c, [px, py], [px, py + .4 * s], .05 * s, fg); c.fillStyle = fg; c.beginPath(); c.arc(px, py + .4 * s, .32 * s, 0, Math.PI); c.fill(); } };
  P.integrity = (c, x, y, s, fg, bg) => { G.rrect(c, x - .72 * s, y - .92 * s, 1.44 * s, 1.84 * s, .12 * s, fg);
    for (let i = 0; i < 5; i++) bar(c, [x - .48 * s, y - .58 * s + i * .3 * s], [x + (i % 2 ? .2 : .45) * s, y - .58 * s + i * .3 * s], .1 * s, bg);
    c.save(); c.strokeStyle = bg; c.lineWidth = .14 * s; c.lineJoin = 'miter'; c.beginPath(); c.moveTo(x - .95 * s, y - .05 * s); c.lineTo(x - .35 * s, y + .18 * s); c.lineTo(x - .05 * s, y - .2 * s); c.lineTo(x + .35 * s, y + .15 * s); c.lineTo(x + .95 * s, y - .1 * s); c.stroke(); c.restore(); };
  P.humanai = (c, x, y, s, fg, bg, far) => { const h = x - .52 * s; G.disc(c, h, y - .55 * s, .22 * s, fg); G.rrect(c, h - .25 * s, y - .25 * s, .5 * s, 1.05 * s, .22 * s, fg);
    const r = x + .52 * s; G.rrect(c, r - .3 * s, y - .8 * s, .6 * s, .48 * s, .1 * s, far); G.disc(c, r - .12 * s, y - .56 * s, .06 * s, bg); G.disc(c, r + .12 * s, y - .56 * s, .06 * s, bg);
    bar(c, [r, y - .8 * s], [r, y - .95 * s], .05 * s, far); G.rrect(c, r - .27 * s, y - .25 * s, .54 * s, 1.05 * s, .1 * s, far);
    bar(c, [h + .3 * s, y + .05 * s], [r - .32 * s, y + .05 * s], .1 * s, fg); };
  P.privacy = (c, x, y, s, fg, bg) => { G.ring(c, x, y - .25 * s, .44 * s, .2 * s, fg); c.fillStyle = bg; G.rrect(c, x - .75 * s, y - .22 * s, 1.5 * s, 1.15 * s, .16 * s, fg);
    G.disc(c, x, y + .2 * s, .16 * s, bg); bar(c, [x, y + .25 * s], [x, y + .55 * s], .12 * s, bg); };
  P.ip = (c, x, y, s, fg) => { G.ring(c, x, y, .85 * s, .17 * s, fg); c.save(); c.strokeStyle = fg; c.lineCap = 'round'; c.lineWidth = .2 * s; c.beginPath(); c.arc(x, y, .42 * s, Math.PI * .27, Math.PI * 1.73); c.stroke(); c.restore(); };
  P.infosec = (c, x, y, s, fg, bg) => { c.fillStyle = fg; c.beginPath(); c.moveTo(x, y - .95 * s); c.quadraticCurveTo(x + .45 * s, y - .72 * s, x + .82 * s, y - .72 * s); c.quadraticCurveTo(x + .85 * s, y + .45 * s, x, y + .95 * s);
    c.quadraticCurveTo(x - .85 * s, y + .45 * s, x - .82 * s, y - .72 * s); c.quadraticCurveTo(x - .45 * s, y - .72 * s, x, y - .95 * s); c.fill();
    c.save(); c.strokeStyle = bg; c.lineCap = 'round'; c.lineJoin = 'round'; c.lineWidth = .17 * s; c.beginPath(); c.moveTo(x - .35 * s, y); c.lineTo(x - .08 * s, y + .27 * s); c.lineTo(x + .38 * s, y - .25 * s); c.stroke(); c.restore(); };
  P.chain = (c, x, y, s, fg, bg, far) => { bar(c, [x - .72 * s, y], [x + .72 * s, y], .14 * s, fg);
    [[-.72, fg], [0, far], [.72, fg]].forEach(([dx, col]) => { G.rrect(c, x + (dx - .27) * s, y - .27 * s, .54 * s, .54 * s, .12 * s, col); });
    G.disc(c, x, y, .09 * s, bg); };
  P.env = (c, x, y, s, fg, bg) => { c.save(); c.translate(x, y); c.rotate(-Math.PI / 4); c.fillStyle = fg; c.beginPath(); c.moveTo(-.95 * s, 0); c.quadraticCurveTo(0, -.95 * s, .95 * s, 0); c.quadraticCurveTo(0, .95 * s, -.95 * s, 0); c.fill();
    bar(c, [-.7 * s, 0], [.65 * s, 0], .09 * s, bg); for (const k of [-.25, .15]) { bar(c, [k * s, 0], [(k + .25) * s, -.25 * s], .07 * s, bg); bar(c, [k * s, 0], [(k + .25) * s, .25 * s], .07 * s, bg); }
    bar(c, [-.95 * s, 0], [-1.25 * s, 0], .1 * s, fg); c.restore(); };
  // the four themes
  P.governance = (c, x, y, s, fg) => { G.poly(c, [[x - .95 * s, y - .45 * s], [x, y - .95 * s], [x + .95 * s, y - .45 * s]], fg); for (let i = 0; i < 4; i++) G.rrect(c, x - .72 * s + i * .42 * s, y - .32 * s, .2 * s, .9 * s, .05 * s, fg);
    G.rrect(c, x - .95 * s, y + .66 * s, 1.9 * s, .2 * s, .05 * s, fg); };
  P.provenance = (c, x, y, s, fg, bg) => { c.save(); c.translate(x, y); c.rotate(-.5); G.poly(c, [[-.95 * s, -.42 * s], [.45 * s, -.42 * s], [.95 * s, 0], [.45 * s, .42 * s], [-.95 * s, .42 * s]], fg);
    G.disc(c, .45 * s, 0, .13 * s, bg); for (let i = 0; i < 2; i++) bar(c, [-.75 * s, (-.12 + i * .24) * s], [.05 * s, (-.12 + i * .24) * s], .09 * s, bg); c.restore(); };
  P.testing = (c, x, y, s, fg, bg) => { G.rrect(c, x - .7 * s, y - .8 * s, 1.4 * s, 1.75 * s, .12 * s, fg); G.rrect(c, x - .3 * s, y - .95 * s, .6 * s, .28 * s, .1 * s, fg);
    for (let i = 0; i < 3; i++) { const yy = y - .35 * s + i * .42 * s; c.save(); c.strokeStyle = bg; c.lineCap = 'round'; c.lineWidth = .09 * s; c.beginPath(); c.moveTo(x - .45 * s, yy); c.lineTo(x - .33 * s, yy + .12 * s); c.lineTo(x - .15 * s, yy - .1 * s); c.stroke(); c.restore();
      bar(c, [x + .02 * s, yy], [x + .45 * s, yy], .09 * s, bg); } };
  P.disclosure = (c, x, y, s, fg, bg, far) => { G.poly(c, [[x - .55 * s, y - .25 * s], [x + .55 * s, y - .8 * s], [x + .55 * s, y + .8 * s], [x - .55 * s, y + .25 * s]], fg);
    G.rrect(c, x - .9 * s, y - .28 * s, .4 * s, .56 * s, .08 * s, fg); bar(c, [x - .5 * s, y + .25 * s], [x - .35 * s, y + .75 * s], .16 * s, fg);
    for (const k of [0, 1]) { c.save(); c.strokeStyle = far; c.lineCap = 'round'; c.lineWidth = .08 * s; c.beginPath(); c.arc(x + .62 * s, y, (.3 + k * .25) * s, -.6, .6); c.stroke(); c.restore(); } };

  const pict = (c, k, x, y, s, Pl) => P[k](c, x, y, s, Pl.fg, Pl.t[2], Pl.far);

  // ───────── shots
  const SH = [];
  const push = (t, kind, o = {}) => SH.push({ t, kind, ...o });
  push(0, 'title');
  push(L.v2.t - .15, 'rmf');
  push(L.v3.t - .15, 'twelve');
  RISKS.forEach((r, i) => { const first = i === 0 || RISKS[i - 1][2] !== r[2]; push(first ? L[r[2]].t - .15 : at(r[2], r[3], r[0] === 'infosec' ? 0 : 0) - .3, 'risk', { i }); });
  push(L.v8.t - .15, 'actions');
  push(L.v9.t - .15, 'functions');
  push(L.v10.t - .15, 'most');
  push(L.v11.t - .15, 'themes');
  push(L.v12.t - .15, 'wall');
  const shotAt = t => { let i = 0; while (i < SH.length - 1 && t >= SH[i + 1].t) i++; return i; };
  const TR = .36;                                                        // a cut is a row slide of this length

  // ───────── text register for readcheck
  let TXT = new Map();
  function note(c, id, text, x, y) { const m = c.measureText(text), w = m.width, a = m.actualBoundingBoxAscent || 0, d = m.actualBoundingBoxDescent || 0;
    const al = c.textAlign, x0 = al === 'center' ? x - w / 2 : al === 'right' ? x - w : x; TXT.set(id, { id, text, x0, y0: y - a, x1: x0 + w, y1: y + d }); }
  window.TEXTS = () => [...TXT.values()];
  const text = (c, s, x, y, font, col, o = {}) => { c.save(); c.font = font; c.fillStyle = col; c.textAlign = o.align || 'left'; c.textBaseline = 'alphabetic'; c.letterSpacing = o.ls || '0px';
    if (o.p != null) G.maskText(c, s, x, y, font, col, o.p, o); else c.fillText(s, x, y); if (o.id && (o.p == null || o.p > .98)) note(c, o.id, s, x, y); c.restore(); };
  const fitLines = (c, s, maxW, px, weight = 900, maxLines = 2) => {           // largest size ≤ px that fits in maxLines lines
    for (let sz = px; sz > 40; sz -= 4) { c.font = F.en(weight, sz); c.letterSpacing = '-0.02em'; const ws = s.split(' '), out = []; let line = '';
      for (const w of ws) { const tst = line ? line + ' ' + w : w; if (c.measureText(tst).width > maxW && line) { out.push(line); line = w; } else line = tst; } out.push(line);
      if (out.length <= maxLines && out.every(l => c.measureText(l).width <= maxW)) return { lines: out, sz }; }
    return { lines: [s], sz: 40 }; };
  const chip = (c, s, x, y, fg, bg, p = 1) => { if (p <= 0) return; c.save(); c.font = F.mono(22); c.letterSpacing = '0.14em'; const w = c.measureText(s).width + 32;
    c.globalAlpha = E.o3(p); G.rrect(c, x, y - 30, w * E.oExp(p), 42, 6, bg); c.fillStyle = fg; c.textBaseline = 'alphabetic'; if (p > .6) { c.fillText(s, x + 16, y); if (p > .98) note(c, 'chip:' + s, s, x + 16, y); } c.restore(); return w; };

  function bg(c, Pl, t, o = {}) {                                  // the grid pattern, rows drifting in alternating directions
    const pat = G.pattern(Pl.key, o.seed || 3, { spread: o.spread ?? .32, density: .45, set: 'sun' });
    G.drawPattern(c, pat, j => (j % 2 ? 1 : -1) * t * 14 + (o.off ? o.off(j) : 0));
  }
  function hud(c, Pl, idx, t) {
    text(c, 'AI SECURITY FRAMEWORKS, EXPLAINED', 120, 92, F.mono(22), rgba(Pl.fg, .8), { ls: '0.16em', id: 'hud-l' });
    text(c, 'NIST AI 600-1', W - 120, 92, F.mono(22), rgba(Pl.fg, .8), { ls: '0.16em', align: 'right', id: 'hud-r' });
    if (idx != null) for (let k = 0; k < 12; k++) { const x = W - 120 - (11 - k) * 26 - 14, cur = k === idx;
      c.fillStyle = cur ? ACC === Pl.base ? Pl.fg : Pl.fg : rgba(Pl.fg, k < idx ? .45 : .18); c.fillRect(x, cur ? 112 : 120, 14, cur ? 26 : 10); }
  }
  function stage(c, Pl, x, y, r, p) { const e = E.oExp(p); G.disc(c, x, y, r * e, Pl.t[3]);
    c.save(); c.beginPath(); c.arc(x, y, r * e, 0, Math.PI * 2); c.clip(); const g = c.createLinearGradient(x - r, y - r, x + r, y + r);
    g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.5, 'rgba(255,255,255,.10)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); c.restore(); }
  function bandIn(c, draw, p, x0, y0, w, h, n = 6) {                // a pictogram arrives as horizontal bands from alternating sides
    for (let k = 0; k < n; k++) { const q = E.oExp(clamp(p * 1.6 - k * .1)); if (q <= 0) continue; c.save(); c.beginPath(); c.rect(x0, y0 + h * k / n, w, h / n + 1); c.clip();
      c.translate((k % 2 ? 1 : -1) * (1 - q) * 500, 0); draw(); c.restore(); } }

  // ───────── scenes; lt = time since shot start
  const S = {};
  S.title = (c, t, lt) => { const Pl = HUES.rose; bg(c, Pl, t, { spread: .55, seed: 7 }); hud(c, Pl, null, t);
    stage(c, Pl, 1400, 500, 340, inv(.3, 1.1, lt)); bandIn(c, () => pict(c, 'genai', 1400, 500, 200, { fg: CREAM, t: Pl.t, far: Pl.t[4] }), inv(.6, 1.6, lt), 1100, 220, 600, 560);
    text(c, 'AI security frameworks, explained', 120, 330, F.en(700, 44), rgba(CREAM, .9), { p: inv(.4, .9, lt), id: 't-kicker' });
    text(c, 'NIST AI', 112, 540, F.en(900, 210), CREAM, { p: inv(1.6, 2.1, lt), ls: '-0.03em', id: 't1' });
    text(c, '600-1', 112, 740, F.en(900, 210), CREAM, { p: inv(1.8, 2.3, lt), ls: '-0.03em', id: 't2' });
    chip(c, 'GENERATIVE AI PROFILE', 120, 840, Pl.t[0], CREAM, inv(at('v1', 'generative') - .2, at('v1', 'generative') + .3, t));
    chip(c, 'JULY 2024', 520, 840, CREAM, Pl.t[0], inv(at('v1', 'generative') + .1, at('v1', 'generative') + .6, t)); };
  S.rmf = (c, t, lt) => { const Pl = INKP; bg(c, Pl, t, { spread: .3, seed: 4 }); hud(c, Pl, null, t);
    text(c, 'AI RMF', 120, 330, F.en(900, 150), CREAM, { p: inv(.1, .5, lt), id: 'r1' });
    text(c, 'applied to generative AI', 124, 420, F.en(700, 56), rgba(CREAM, .85), { p: inv(at('v2', 'generative') - L.v2.t - .4, at('v2', 'generative') - L.v2.t + .1, lt), id: 'r2' });
    FN.forEach(([k, n], i) => { const p = inv(.5 + i * .25, 1.1 + i * .25, lt), x = 120 + i * 410, y = 520; if (p <= 0) return;
      G.rrect(c, x, y + (1 - E.oExp(p)) * 80, 380, 200, 18, i === 2 ? ACC : INKP.t[3]); text(c, n, x + 28, y + 150 + (1 - E.oExp(p)) * 80, F.en(900, 64), CREAM, { id: 'fn' + i });
      text(c, k, x + 28, y + 60 + (1 - E.oExp(p)) * 80, F.mono(24), rgba(CREAM, .7), { ls: '0.14em' }); });
    stage(c, HUES.rose, 1580, 330, 150, inv(1.2, 2.0, lt)); bandIn(c, () => pict(c, 'genai', 1580, 330, 90, { fg: CREAM, t: HUES.rose.t, far: HUES.rose.t[4] }), inv(1.6, 2.5, lt), 1440, 200, 280, 260);
  };
  S.twelve = (c, t, lt) => { const Pl = INKP; bg(c, Pl, t, { spread: .3, seed: 5 }); hud(c, Pl, null, t);
    text(c, '12', 100, 640, F.en(900, 460), ACC, { p: inv(at('v3', 'twelve') - L.v3.t - .2, at('v3', 'twelve') - L.v3.t + .3, lt), ls: '-0.04em', id: 'twelve' });
    text(c, 'risks that generative AI', 130, 760, F.en(700, 54), CREAM, { p: inv(1.0, 1.5, lt), id: 'tw2' });
    text(c, 'creates or makes worse', 130, 830, F.en(700, 54), CREAM, { p: inv(1.2, 1.7, lt), id: 'tw3' });
    RISKS.forEach((r, i) => { const col = i % 4, row = Math.floor(i / 4), x = 1010 + col * 210, y = 300 + row * 220, p = inv(1.2 + i * .18, 1.6 + i * .18, lt); if (p <= 0) return;
      const Hh = HUES[r[4]]; G.disc(c, x, y, 92 * E.oBack(p, 1.4), Hh.t[2]); c.save(); c.globalAlpha = clamp(p * 2 - .6); pict(c, r[0], x, y, 52, Hh); c.restore(); }); };
  S.risk = (c, t, lt, sh) => { const r = RISKS[sh.i], Pl = HUES[r[4]], fg = Pl.fg; bg(c, Pl, t, { spread: .32, seed: 11 + sh.i });
    hud(c, Pl, sh.i, t);
    chip(c, GROUP[r[2]], 120, 230, Pl.t[0], fg, inv(.05, .4, lt));
    chip(c, `RISK ${String(sh.i + 1).padStart(2, '0')} / 12`, 120, 292, fg, Pl.t[0], inv(.15, .5, lt));
    const ft = fitLines(c, r[1], 860, 116); ft.lines.forEach((ln, k) => text(c, ln, 116, 420 + k * ft.sz * 1.02, F.en(900, ft.sz), fg, { p: inv(.2 + k * .08, .6 + k * .08, lt), ls: '-0.02em', id: 'title' + k }));
    const n = r[5].GV + r[5].MP + r[5].MS + r[5].MG, y0 = 440 + ft.lines.length * ft.sz * 1.02;
    text(c, `${n} SUGGESTED ACTIONS, BY AI RMF FUNCTION`, 120, y0 + 10, F.mono(22), rgba(fg, .85), { ls: '0.12em', p: inv(.6, 1.0, lt), id: 'act' });
    FN.forEach(([k, nm], i) => { const y = y0 + 70 + i * 50, cnt = r[5][k], p = inv(.8 + i * .12, 1.6 + i * .12, lt); if (p <= 0) return;
      text(c, nm, 120, y + 8, F.mono(22, 500), rgba(fg, cnt ? .9 : .45), { ls: '0.1em', id: 'fn' + i });
      const shown = Math.round(cnt * E.o3(p)); for (let d = 0; d < shown; d++) G.disc(c, 320 + d * 22, y, 8, k === 'MS' ? fg : rgba(fg, .75));
      if (p > .5) text(c, String(cnt), 320 + Math.max(cnt, 0) * 22 + 14, y + 9, F.en(800, 28), fg, { id: 'n' + i }); });
    const sx = 1390, sy = 520; stage(c, Pl, sx, sy, 330, inv(.0, .7, lt));
    bandIn(c, () => pict(c, r[0], sx, sy, 190, { fg, t: Pl.t, far: Pl.t[4] === fg ? Pl.t[0] : (fg === CREAM ? Pl.t[1] : Pl.t[0]) }), inv(.25, 1.1, lt), sx - 330, sy - 300, 660, 600); };
  S.actions = (c, t, lt) => { const Pl = INKP; bg(c, Pl, t, { spread: .3, seed: 21 }); hud(c, Pl, null, t);
    text(c, '212', 100, 600, F.en(900, 400), ACC, { p: inv(at('v8', 'two') - L.v8.t - .2, at('v8', 'two') - L.v8.t + .3, lt), ls: '-0.04em', id: 'n212' });
    text(c, 'suggested actions', 130, 720, F.en(700, 60), CREAM, { p: inv(at('v8', 'actions') - L.v8.t - .3, at('v8', 'actions') - L.v8.t + .2, lt), id: 'a2' });
    const cols = 18, cw = 44; for (let i = 0; i < 212; i++) { const x = 1040 + (i % cols) * cw, y = 260 + Math.floor(i / cols) * cw, p = inv(.4 + i * .012, .7 + i * .012, lt); if (p > 0) G.disc(c, x, y, 13 * E.oBack(p), rgba(CREAM, .55)); } };
  const BYFN = { GV: 58, MP: 39, MS: 72, MG: 43 };
  S.functions = (c, t, lt) => { const Pl = INKP; bg(c, Pl, t, { spread: .3, seed: 22 }); hud(c, Pl, null, t);
    text(c, 'Every action sits under', 120, 260, F.en(800, 60), CREAM, { p: inv(.1, .5, lt), id: 'f1' });
    text(c, 'one AI RMF function', 120, 335, F.en(800, 60), CREAM, { p: inv(.2, .6, lt), id: 'f2' });
    const tm = at('v9', 'measure') - L.v9.t;
    FN.forEach(([k, nm], i) => { const y = 480 + i * 105, cnt = BYFN[k], p = inv(.6 + i * .3, 2.2 + i * .3, lt), hi = k === 'MS' && lt > tm; if (p <= 0) return;
      text(c, nm, 120, y + 12, F.en(900, 44), hi ? ACC : CREAM, { id: 'fl' + i });
      const shown = Math.round(cnt * E.o3(p)); for (let d = 0; d < shown; d++) { const x = 480 + (d % 36) * 34, yy = y - 12 + Math.floor(d / 36) * 34; G.disc(c, x, yy, 12, hi ? ACC : rgba(CREAM, .5)); }
      if (p > .6) text(c, String(cnt), 480 + Math.min(cnt, 36) * 34 + 20, y + 14, F.en(900, 48), hi ? ACC : CREAM, { id: 'fc' + i }); }); };
  S.most = (c, t, lt) => { const Pl = HUES.teal, fg = Pl.fg; bg(c, Pl, t, { spread: .32, seed: 25 }); hud(c, Pl, 5, t);
    chip(c, 'THE MOST ACTIONS', 120, 230, Pl.t[0], fg, inv(.05, .4, lt));
    text(c, 'Information', 116, 400, F.en(900, 116), fg, { p: inv(.2, .6, lt), id: 'm1' }); text(c, 'Integrity', 116, 518, F.en(900, 116), fg, { p: inv(.3, .7, lt), id: 'm2' });
    const tn = at('v10', 'seventy') - L.v10.t;
    text(c, '73', 110, 800, F.en(900, 260), ACC, { p: inv(tn - .2, tn + .3, lt), id: 'm73' });
    text(c, 'actions', 470, 800, F.en(800, 60), fg, { p: inv(tn, tn + .4, lt), id: 'm3' });
    const sx = 1390, sy = 520; stage(c, Pl, sx, sy, 330, inv(0, .7, lt)); bandIn(c, () => pict(c, 'integrity', sx, sy, 190, { fg, t: Pl.t, far: Pl.t[1] }), inv(.25, 1.1, lt), sx - 330, sy - 300, 660, 600); };
  const THEMES = [['governance', 'Governance', 'governance'], ['provenance', 'Content provenance', 'provenance'], ['testing', 'Testing before release', 'testing'], ['disclosure', 'Incident disclosure', 'incident']];
  S.themes = (c, t, lt) => { const Pl = HUES.rose; bg(c, Pl, t, { spread: .45, seed: 31 }); hud(c, Pl, null, t);
    text(c, 'Four themes run through them', 120, 250, F.en(900, 80), CREAM, { p: inv(.1, .6, lt), id: 'th0' });
    THEMES.forEach(([k, nm, w], i) => { const tt = at('v11', w) - L.v11.t - .25, p = inv(tt, tt + .5, lt), x = 120 + i * 430, y = 360, p0 = inv(.5 + i * .12, .9 + i * .12, lt);
      if (p0 > 0) { c.save(); c.globalAlpha = E.o3(p0) * (1 - E.o3(p)); c.strokeStyle = rgba(CREAM, .6); c.lineWidth = 3; c.setLineDash([10, 10]); c.beginPath(); c.roundRect(x + 2, y + 2, 396, 466, 22); c.stroke();
        c.font = F.en(900, 72); c.fillStyle = rgba(CREAM, .6); c.fillText(String(i + 1), x + 30, y + 100); c.restore(); }
      if (p <= 0) return;
      const e = E.oExp(p); G.rrect(c, x, y + (1 - e) * 120, 400, 470, 22, Pl.t[0]); c.save(); c.globalAlpha = clamp(p * 2); pict(c, k, x + 200, y + 190 + (1 - e) * 120, 110, { fg: CREAM, t: Pl.t, far: Pl.t[3] }); c.restore();
      const ft = fitLines(c, nm, 350, 46, 900, 2); ft.lines.forEach((ln, j) => text(c, ln, x + 26, y + 380 + j * ft.sz * 1.05 + (1 - e) * 120, F.en(900, ft.sz), CREAM, { id: 'th' + i + j })); }); };
  let LOGO = null; { const im = new Image(); im.onload = () => { LOGO = im; }; im.src = 'assets/timeplus-logo.png'; }
  const ENDT = VO[VO.length - 1].t + VO[VO.length - 1].d + .2;
  S.wall = (c, t, lt) => { const Pl = INKP; bg(c, Pl, t, { spread: .3, seed: 41 });
    const lines = [['12', 'risks', 'twelve'], ['212', 'actions', 'two'], ['1', 'framework underneath', 'one']];
    lines.forEach(([n, w, key], i) => { const tt = at('v12', key) - L.v12.t - .2; text(c, n, 120, 330 + i * 160, F.en(900, 140), i === 1 ? ACC : CREAM, { p: inv(tt, tt + .45, lt), ls: '-0.03em', id: 'w' + i });
      text(c, w, 120 + (n.length * 82) + 30, 330 + i * 160, F.en(800, 60), CREAM, { p: inv(tt + .1, tt + .55, lt), id: 'wl' + i }); });
    RISKS.forEach((r, i) => { const x = 1100 + (i % 4) * 190, y = 260 + Math.floor(i / 4) * 190, p = inv(.2 + i * .06, .6 + i * .06, lt), Hh = HUES[r[4]]; if (p <= 0) return;
      G.disc(c, x, y, 80 * E.oBack(p, 1.3), Hh.t[2]); c.save(); c.globalAlpha = clamp(p * 2 - .5); pict(c, r[0], x, y, 46, Hh); c.restore(); });
    const e = E.oExp(inv(ENDT, ENDT + .7, t)); if (e > 0 && LOGO) { c.save(); c.globalAlpha = e; G.rrect(c, 0, 800 + (1 - e) * 60, W, 280, 0, CREAM);
      const w = 420, h = LOGO.height / LOGO.width * w; c.drawImage(LOGO, W - 120 - w, 870 + (1 - e) * 60, w, h);
      text(c, 'timeplus.com', W - 120, 870 + h + 54 + (1 - e) * 60, F.en(700, 40), '#231a26', { align: 'right', id: 'tp' });
      text(c, 'Twelve risks. One framework underneath.', 120, 940 + (1 - e) * 60, F.en(900, 52), '#231a26', { id: 'moral' }); c.restore(); } };

  // ───────── captions: a solid band in the shot's darkest tone, bottom left
  function subs(c, t, Pl) { const s = VO.find(v => t >= v.t - .1 && t < v.t + v.d + .3); if (!s || t > ENDT) return;
    const a = Math.min(1, (t - s.t + .1) / .12, (s.t + s.d + .3 - t) / .12); c.save(); c.font = F.en(600, 36); c.letterSpacing = '0px';
    let rows = [s.sub]; if (c.measureText(s.sub).width > 1560) { const ws = s.sub.split(' '); let best = 1, bd = 1e9;
      for (let i = 1; i < ws.length; i++) { const d = Math.abs(c.measureText(ws.slice(0, i).join(' ')).width - c.measureText(ws.slice(i).join(' ')).width); if (d < bd) { bd = d; best = i; } }
      rows = [ws.slice(0, best).join(' '), ws.slice(best).join(' ')]; }
    const w = Math.max(...rows.map(r => c.measureText(r).width)) + 56, h = 34 + rows.length * 46, y0 = H - 40 - h;
    c.globalAlpha = a; G.rrect(c, 120 - 28, y0, w, h, 6, Pl.t[0] === INKP.t[0] ? '#05070b' : Pl.t[0]); c.fillStyle = ACC; c.fillRect(120 - 28, y0, 6, h);
    c.fillStyle = Pl.fg; c.textBaseline = 'alphabetic'; rows.forEach((r, i) => c.fillText(r, 120, y0 + 52 + i * 46)); c.restore(); }
  const shotHue = sh => sh.kind === 'risk' ? HUES[RISKS[sh.i][4]] : sh.kind === 'title' || sh.kind === 'themes' ? HUES.rose : sh.kind === 'most' ? HUES.teal : INKP;

  // ───────── render: the cut is a row slide (each grid row of the new shot slides in, staggered)
  const A = G.canvas(), B = G.canvas(), ca = A.getContext('2d'), cb = B.getContext('2d');
  const draw = (c, i, t) => { c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; const sh = SH[i]; S[sh.kind](c, t, t - sh.t, sh); };
  window.DUR = FILM_DUR;
  window.render = function (t) {
    const c = document.getElementById('c').getContext('2d'); TXT = new Map();
    const i = shotAt(t), sh = SH[i], lt = t - sh.t;
    if (i > 0 && lt < TR) { const keep = TXT; draw(ca, i - 1, t); TXT = new Map(); draw(cb, i, t); c.drawImage(A, 0, 0);
      const rows = 6, rh = H / rows; for (let j = 0; j < rows; j++) { const q = E.ioExp(inv(j * .03, TR - (rows - 1 - j) * .0 - .05, lt)), dir = j % 2 ? 1 : -1;
        c.save(); c.beginPath(); c.rect(0, j * rh, W, rh + 1); c.clip(); c.drawImage(B, dir * (1 - q) * W, 0); c.restore(); } }
    else draw(c, i, t);
    subs(c, t, shotHue(sh));
  };
  const cues = [{ t: 0, name: 'score_marimba' }, { t: 1.6, name: 'title' }, ...SH.slice(1).map((s, k) => ({ t: s.t, name: 'mv' + k })),
    ...SH.filter(s => s.kind === 'risk').map((s, k) => ({ t: s.t + .25, name: 'pop' + k })), { t: VO[VO.length - 1].t + .2, name: 'done' }];
  window.EV = cues.map(e => ({ t: +e.t.toFixed(3), type: 'cue', name: e.name })).sort((a, b) => a.t - b.t);
})();
