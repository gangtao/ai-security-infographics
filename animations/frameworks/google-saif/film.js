// Google SAIF intro: Blueprint. One cyanotype sheet: the SAIF risk map drawn as a patent-style drawing of one AI system
// (a support assistant that can issue refunds), four figures from data to application, the 15 risks as numbered
// triangle callouts where they get in, the fixes as accent rubber stamps, the risk register and the title block.
// Facts: data/saif.js of the ai-security-infographics repo (saif.google, checked 16 Dec 2026).
// Engine: Lemo-Opuscar's Blueprint demo draw.js + paper.js (MIT); everything below is new.
import { W, H, g, f, ov, inkC, fxC, ovC, setCam, clear, proj, nibs, line, text, textW, dim, LW, FONT, rect, circ, ell, knock, hatch, balloon, arrow, fillV, gearPts, xf, cam, camMatrix, TAU } from './draw.js';
import { makePaper } from './paper.js';

const comp = makePaper(document.getElementById('c'), W, H);
await Promise.all(['400 40px Architects', '400 40px B612', '700 40px B612'].map(s => document.fonts.load(s)));
let LOGO = null; await new Promise(r => { const im = new Image(); im.onload = () => { LOGO = im; r(); }; im.onerror = r; im.src = 'assets/timeplus-logo.png'; });

const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const ss = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const seg = (t, a, b) => clamp((t - a) / (b - a));
const stag = (P, i, n, span = .45) => clamp((P - (i / Math.max(1, n)) * (1 - span)) / span);
const SW = 4000, SH = 2300, G = 1560;
const T = id => V(id), TE = id => VE(id);
const DUR_ = FILM_DUR;

// ——— the sheet ———
function border(u) {
  line(rect(46, 46, SW - 46, SH - 46), { w: LW.hair, closed: true, u: stag(u, 0, 3) });
  line(rect(80, 80, SW - 80, SH - 80), { w: LW.out * 1.3, closed: true, u: stag(u, 1, 3) });
  const uz = stag(u, 2, 3);
  for (let i = 1; i < 8; i++) { const x = 80 + (SW - 160) * i / 8; line([[x, 46], [x, 80]], { w: LW.hair, u: uz, nib: false }); line([[x, SH - 80], [x, SH - 46]], { w: LW.hair, u: uz, nib: false }); }
  for (let i = 1; i < 5; i++) { const y = 80 + (SH - 160) * i / 5; line([[46, y], [80, y]], { w: LW.hair, u: uz, nib: false }); line([[SW - 80, y], [SW - 46, y]], { w: LW.hair, u: uz, nib: false }); }
  if (uz > .5) for (let i = 0; i < 8; i++) { const x = 80 + (SW - 160) * (i + .5) / 8; text(String(8 - i), x, 73, { size: 22, align: 'center', font: FONT.tech, v: .8, nib: false }); text(String(8 - i), x, SH - 55, { size: 22, align: 'center', font: FONT.tech, v: .8, nib: false }); }
}
function header(u, u2) {
  text('GOOGLE SAIF', 170, 250, { size: 132, font: FONT.hand, ls: 14, u });
  const w = textW('GOOGLE SAIF', 132, FONT.hand, 14);
  line([[170, 282], [170 + w, 282]], { w: LW.out, u: u2 }); line([[170, 292], [170 + w, 292]], { w: LW.hair, u: u2 });
  text('SECURE AI FRAMEWORK  ·  RISK MAP', 172, 340, { size: 40, font: FONT.tech, weight: 700, ls: 8, u: clamp(u2 * 2) });
  text('AI SECURITY FRAMEWORKS, EXPLAINED', 172, 384, { size: 26, font: FONT.tech, ls: 4, u: clamp(u2 * 2 - 1), v: .9 });
}

// ——— the four figures ———
const AREAS = [[150, 820, 'DATA'], [860, 1530, 'INFRASTRUCTURE'], [1570, 2240, 'MODEL'], [2280, 2950, 'APPLICATION']];
function areaFrame(i, u) {
  const [x0, x1, n] = AREAS[i];
  line(rect(x0, 470, x1, 1590), { w: LW.thin, closed: true, dash: 'phantom', u, nib: false });
  text(`FIG. ${i + 1}  ·  ${n}`, x0 + 24, 530, { size: 40, font: FONT.hand, ls: 3, u: clamp(u * 1.5 - .3) });
}
function ground(x0, x1, u) { line([[x0, G], [x1, G]], { w: LW.out, u }); hatch(rect(x0, G, x1, G + 26), { sp: 12, u, v: .7 }); }
function cyl(cx, yt, rx, h, u, o = {}) {      // a drum standing on its base
  const ry = rx * .28, yb = yt + h;
  knock([...ell(cx, yt, rx, ry, 0, 32, Math.PI, TAU), ...ell(cx, yb, rx, ry, 0, 32, 0, Math.PI)]);
  line(ell(cx, yt, rx, ry, 0, 48), { w: o.w ?? LW.out, closed: true, u });
  line([[cx - rx, yt], [cx - rx, yb]], { w: o.w ?? LW.out, u }); line([[cx + rx, yt], [cx + rx, yb]], { w: o.w ?? LW.out, u });
  line(ell(cx, yb, rx, ry, 0, 32, 0, Math.PI), { w: o.w ?? LW.out, u });
}
const P = {};   // anchor points of the 12 components (risk leaders end here)
function fig1(u, ud) {      // data: sources → filter → training data
  const a = stag(u, 0, 3), b = stag(u, 1, 3), c = stag(u, 2, 3);
  for (let k = 0; k < 3; k++) cyl(270, 1460 - k * 118, 78, 100, stag(a, k, 3));
  line([[360, 1330], [420, 1330], [420, 1200]], { w: LW.det, u: a, nib: false }); if (a >= 1) arrow([420, 1200], [0, 1], 0, 18, 6);
  const fun = [[380, 1120], [580, 1120], [500, 1300], [460, 1300]];
  knock(fun); line(fun, { w: LW.out, closed: true, u: b });
  line([[460, 1300], [460, 1380], [500, 1380], [500, 1300]], { w: LW.det, u: b });
  if (ud > 0) for (let k = 0; k < 6; k++) line([[394 + k * 32, 1150], [394 + k * 32, 1180]], { w: LW.hair, u: ud, nib: false });
  line([[396, 1150], [564, 1150]], { w: LW.hair, u: ud, nib: false }); line([[400, 1180], [560, 1180]], { w: LW.hair, u: ud, nib: false });
  line([[480, 1380], [480, 1440], [600, 1440]], { w: LW.det, u: b, nib: false }); if (b >= 1) arrow([600, 1440], [-1, 0], 0, 18, 6);
  cyl(700, 1230, 96, 300, c);
  if (ud > 0) { line([[604, 1330], [796, 1330]], { w: LW.thin, dash: 'hidden', u: ud, nib: false }); hatch(rect(606, 1340, 794, 1528), { sp: 14, u: ud, v: .55 }); }
  ground(150, 820, c);
  P['data-sources'] = [270, 1150]; P['data-filtering'] = [480, 1120]; P['training-data'] = [700, 1230];
  if (ud > 0) { balloon([200, 1300], [175, 1100], 1, { u: ud }); balloon([560, 1180], [640, 1050], 2, { u: stag(ud, 1, 3) }); balloon([760, 1260], [775, 1120], 3, { u: stag(ud, 2, 3) });
    dim([604, 1560], [796, 1560], 60, '300 TB', { u: ud, size: 22 }); }
}
function fig2(u, ud, spin = 0) {    // infrastructure: code, training gears, storage, serving
  const a = stag(u, 0, 4), b = stag(u, 1, 4), c = stag(u, 2, 4), d = stag(u, 3, 4);
  const doc = [[910, 830], [1060, 830], [1100, 870], [1100, 1040], [910, 1040]];
  knock(doc); line(doc, { w: LW.out, closed: true, u: a }); line([[1060, 830], [1060, 870], [1100, 870]], { w: LW.det, u: a, nib: false });
  text('{ }', 930, 900, { size: 44, font: FONT.tech, weight: 700, u: a, nib: false });
  if (ud > 0) for (let k = 0; k < 5; k++) line([[930 + (k % 2) * 24, 940 + k * 20], [930 + (k % 2) * 24 + 80 + (k * 37 % 60), 940 + k * 20]], { w: LW.hair, u: ud, nib: false });
  const r1 = 10 * 16 / 2, r2 = 10 * 10 / 2;
  const g1 = [1180, 1150], g2 = [g1[0] + r1 + r2 + 2, 1150 - 30];
  const ang = Math.atan2(g2[1] - g1[1], g2[0] - g1[0]);
  const rot1 = spin, rot2 = -spin * 16 / 10 + Math.PI / 10 + ang * (1 + 16 / 10);
  for (const [cc, T_, rr] of [[g1, 16, rot1], [g2, 10, rot2]]) { const p = gearPts(cc[0], cc[1], T_, 10, rr); knock(p); line(p, { w: LW.det, closed: true, u: b }); line(circ(cc[0], cc[1], 12, 24), { w: LW.det, closed: true, u: b, nib: false }); }
  if (ud > 0) { line([[g1[0] - 110, g1[1]], [g1[0] + 110, g1[1]]], { w: LW.hair, dash: 'center', u: ud, nib: false }); line([[g1[0], g1[1] - 110], [g1[0], g1[1] + 110]], { w: LW.hair, dash: 'center', u: ud, nib: false }); }
  const cab = rect(930, 1340, 1130, 1560); knock(cab); line(cab, { w: LW.out, closed: true, u: c });
  for (let k = 1; k < 3; k++) line([[930, 1340 + k * 73], [1130, 1340 + k * 73]], { w: LW.det, u: c, nib: false });
  for (let k = 0; k < 3; k++) line([[1010, 1376 + k * 73], [1050, 1376 + k * 73]], { w: LW.out, u: c, nib: false });
  const rk = rect(1330, 1290, 1480, 1560); knock(rk); line(rk, { w: LW.out, closed: true, u: d });
  for (let k = 1; k < 5; k++) line([[1330, 1290 + k * 54], [1480, 1290 + k * 54]], { w: LW.det, u: d, nib: false });
  if (ud > 0) for (let k = 0; k < 5; k++) line(circ(1455, 1317 + k * 54, 6, 12), { w: LW.thin, closed: true, u: ud, nib: false });
  line([[1480, 1330], [1600, 1330]], { w: LW.det, u: d, nib: false }); if (d >= 1) arrow([1600, 1330], [-1, 0], 0, 18, 6);
  ground(860, 1530, d);
  P.frameworks = [1005, 830]; P.training = [1180, 1060]; P.storage = [1030, 1340]; P.serving = [1405, 1290];
  if (ud > 0) { balloon([1100, 960], [1160, 900], 4, { u: stag(ud, 0, 4) }); balloon([1250, 1220], [1330, 1210], 5, { u: stag(ud, 1, 4) }); balloon([930, 1450], [895, 1290], 6, { u: stag(ud, 2, 4) }); balloon([1480, 1420], [1500, 1230], 7, { u: stag(ud, 3, 4) }); }
}
const HEX = (cx, cy, r) => Array.from({ length: 6 }, (_, i) => [cx + r * Math.cos(Math.PI / 6 + i * TAU / 6), cy + r * Math.sin(Math.PI / 6 + i * TAU / 6)]);
function fig3(u, ud, flow = 0) {    // model: input gate → model → output gate
  const a = stag(u, 0, 3), b = stag(u, 1, 3), c = stag(u, 2, 3);
  const M = [1905, 1130];
  const gate = (x, uu) => { const r = rect(x - 45, 1060, x + 45, 1200); knock(r); line(r, { w: LW.out, closed: true, u: uu }); for (let k = 1; k < 5; k++) line([[x - 45 + k * 18, 1060], [x - 45 + k * 18, 1200]], { w: LW.hair, u: uu, nib: false }); };
  line([[1590, 1130], [1660, 1130]], { w: LW.det, u: a, nib: false });
  gate(1700, a);
  line([[1745, 1130], [1765, 1130]], { w: LW.det, u: b, nib: false });
  const hx = HEX(M[0], M[1], 145); knock(hx); line(hx, { w: LW.out * 1.2, closed: true, u: b });
  const L = [[-70, [-60, 0, 60]], [0, [-80, -27, 27, 80]], [70, [-45, 45]]];
  if (ud > 0) {
    for (let i = 0; i < 2; i++) for (const y1 of L[i][1]) for (const y2 of L[i + 1][1]) line([[M[0] + L[i][0], M[1] + y1], [M[0] + L[i + 1][0], M[1] + y2]], { w: LW.hair, u: ud, nib: false, v: .75 });
    for (const [x, ys] of L) for (const y of ys) { knock(circ(M[0] + x, M[1] + y, 11, 20)); line(circ(M[0] + x, M[1] + y, 11, 24), { w: LW.thin, closed: true, u: ud, nib: false }); }
  }
  line([[2045, 1130], [2065, 1130]], { w: LW.det, u: c, nib: false });
  gate(2110, c);
  line([[2155, 1130], [2250, 1130]], { w: LW.det, u: c, nib: false }); if (c >= 1) arrow([2250, 1130], [-1, 0], 0, 18, 6);
  const ped = [[1840, 1275], [1970, 1275], [2000, G], [1810, G]]; knock(ped); line(ped, { w: LW.out, closed: true, u: b }); hatch(ped, { sp: 16, u: ud, v: .5 });
  ground(1570, 2240, c);
  if (flow > 0) for (let k = 0; k < 4; k++) { const x = 1600 + ((flow * 260 + k * 160) % 640); if (x < 1755 || x > 2050) line(circ(x, 1130, 5, 10), { w: LW.det, closed: true, nib: false }); }
  P.input = [1700, 1060]; P['the-model'] = [1905, 985]; P.output = [2110, 1060];
  if (ud > 0) { balloon([1700, 1200], [1660, 1300], 9, { u: stag(ud, 0, 3) }); balloon([1960, 1060], [2000, 980], 8, { u: stag(ud, 1, 3) }); balloon([2110, 1200], [2150, 1300], 10, { u: stag(ud, 2, 3) }); }
}
function fig4(u, ud, arm = 0, card = 0) {   // application: chat window + agent arm, tools, memory
  const a = stag(u, 0, 3), b = stag(u, 1, 3), c = stag(u, 2, 3);
  const win = rect(2320, 1040, 2570, 1360); knock(win); line(win, { w: LW.out, closed: true, u: a }); line([[2320, 1080], [2570, 1080]], { w: LW.det, u: a, nib: false });
  if (ud > 0) { for (let k = 0; k < 3; k++) line(circ(2340 + k * 18, 1060, 5, 10), { w: LW.thin, closed: true, u: ud, nib: false });
    const bub = (x0, y0, x1, y1) => line(rect(x0, y0, x1, y1), { w: LW.thin, closed: true, u: ud, nib: false });
    bub(2340, 1100, 2490, 1150); bub(2400, 1170, 2550, 1220); bub(2340, 1240, 2470, 1290); }
  line([[2445, 1360], [2445, G]], { w: LW.det, u: a, nib: false }); line([[2395, G], [2495, G]], { w: LW.out, u: a, nib: false });
  // the agent: base, two arm segments, gripper (arm 0 = rest, 1 = reaching for the refund card)
  const base = rect(2700, 1490, 2820, G); knock(base); line(base, { w: LW.out, closed: true, u: b });
  const j0 = [2760, 1490], a1 = -1.15 - arm * .35, l1 = 190, j1 = [j0[0] + Math.cos(a1) * l1, j0[1] + Math.sin(a1) * l1];
  const a2 = a1 - 2.05 + arm * .75, l2 = 160, j2 = [j1[0] + Math.cos(a2) * l2, j1[1] + Math.sin(a2) * l2];
  const limb = (p, q, w) => { const dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy), nx = -dy / L * w, ny = dx / L * w;
    const s = [[p[0] + nx, p[1] + ny], [q[0] + nx, q[1] + ny], [q[0] - nx, q[1] - ny], [p[0] - nx, p[1] - ny]]; knock(s); line(s, { w: LW.out, closed: true, u: b }); };
  limb(j0, j1, 18); limb(j1, j2, 14);
  for (const j of [j0, j1]) { knock(circ(j[0], j[1], 22, 24)); line(circ(j[0], j[1], 22, 28), { w: LW.det, closed: true, u: b, nib: false }); }
  const ga = a2; const gp = (d, s) => [j2[0] + Math.cos(ga) * d - Math.sin(ga) * s, j2[1] + Math.sin(ga) * d + Math.cos(ga) * s];
  line([gp(0, -22), gp(34, -22), gp(50, -10)], { w: LW.det, u: b, nib: false }); line([gp(0, 22), gp(34, 22), gp(50, 10)], { w: LW.det, u: b, nib: false });
  // tools on the bench: a refund card, a wrench; memory drum
  const bench = rect(2560, 1470, 2690, 1490); line(bench, { w: LW.det, closed: true, u: c, nib: false }); line([[2580, 1490], [2580, G]], { w: LW.det, u: c, nib: false }); line([[2670, 1490], [2670, G]], { w: LW.det, u: c, nib: false });
  const cx = card > 0 ? lerp(2625, gp(62, 0)[0], card) : 2625, cy = card > 0 ? lerp(1440, gp(62, 0)[1], card) : 1440;
  const cr = xf(rect(-55, -30, 55, 30), cx, cy, card * .4); knock(cr); line(cr, { w: LW.det, closed: true, u: c, nib: false });
  text('REFUND', cx, cy + 8, { size: 22, font: FONT.tech, weight: 700, align: 'center', rot: card * .4, u: c, nib: false });
  cyl(2885, 1440, 50, 100, c, { w: LW.det }); text('MEM', 2885, 1515, { size: 22, font: FONT.tech, weight: 700, align: 'center', u: c, nib: false });
  ground(2280, 2950, c);
  P.application = [2445, 1040]; P.agent = [j1[0], j1[1] - 22];
  if (ud > 0) { balloon([2320, 1200], [2300, 990], 11, { u: stag(ud, 0, 2) }); balloon([2820, 1520], [2900, 1330], 12, { u: stag(ud, 1, 2) }); }
}

// ——— risks: numbered triangle callouts where they get in ———
const RISKS = [   // [n, name, component, area index, owner]
  [1, 'DATA POISONING', 'training-data', 0, 'C'], [2, 'UNAUTHORIZED TRAINING DATA', 'data-filtering', 0, 'C'], [3, 'EXCESSIVE DATA HANDLING', 'data-sources', 0, 'C'],
  [4, 'MODEL SOURCE TAMPERING', 'frameworks', 1, 'C'], [5, 'MODEL EXFILTRATION', 'storage', 1, 'C+U'], [6, 'MODEL DEPLOYMENT TAMPERING', 'serving', 1, 'C+U'],
  [7, 'PROMPT INJECTION', 'input', 2, 'C+U'], [8, 'MODEL EVASION', 'the-model', 2, 'C+U'], [9, 'SENSITIVE DATA DISCLOSURE', 'output', 2, 'C+U'], [10, 'INFERRED SENSITIVE DATA', 'the-model', 2, 'C+U'], [11, 'INSECURE MODEL OUTPUT', 'output', 2, 'U'],
  [12, 'DENIAL OF ML SERVICE', 'application', 3, 'U'], [13, 'MODEL REVERSE ENGINEERING', 'application', 3, 'U'], [14, 'INSECURE INTEGRATED COMPONENT', 'agent', 3, 'U'], [15, 'ROGUE ACTIONS', 'agent', 3, 'U']];
const rpos = (() => { const k = [0, 0, 0, 0]; return RISKS.map(r => { const i = k[r[3]]++; return [AREAS[r[3]][0] + 50, 600 + i * 64]; }); })();
function tri(x, y, n, u, v = 1, hot = 0) {
  const p = [[x, y - 26], [x + 28, y + 20], [x - 28, y + 20]];
  knock(p); if (hot > 0) fillV(p, hot * .9);
  line(p, { w: hot > 0 ? LW.out : LW.det, closed: true, u, v, nib: false });
  if (u > .6) text(String(n), x, y + 13, { size: n > 9 ? 22 : 26, font: FONT.tech, weight: 700, align: 'center', v: hot > .5 ? 0 : v, nib: false });
}
function risk(i, u, v = 1, hot = 0) {
  const [n, name, c] = RISKS[i], [x, y] = rpos[i], a = P[c];
  if (!a || u <= 0) return;
  const lead = [[x + 32, y + 4], [x + 40 + textW(name, 24, FONT.hand) + 12, y + 4]];
  line([[x, y + 20], [x, y + 34], [a[0], y + 34], [a[0], a[1] - 6]], { w: LW.hair, u: clamp(u * 1.5 - .3), v: v * .8, nib: false });
  tri(x, y, n, clamp(u * 2), v, hot);
  text(name, x + 40, y + 12, { size: 24, font: FONT.hand, u: clamp(u * 1.6 - .5), v, nib: false });
  if (hot > 0) line([[lead[0][0] + 8, y + 22], [lead[1][0], y + 22]], { w: LW.det, u: hot });
}

// ——— fixes: accent rubber stamps (fx B channel) ———
function stamp(x, y, s, a, words, rot = -.12) {
  if (a <= 0) return;
  const k = 1 + .5 * (1 - ss(a * 3));        // lands from slightly larger
  f.globalCompositeOperation = 'lighter'; camMatrix(f, x, y, rot); f.scale(s * k, s * k);
  f.font = `700 50px ${FONT.tech}`; f.letterSpacing = '6px';
  const w = Math.max(...words.map(t => f.measureText(t).width)) + 70, h = 62 * words.length + 34;
  f.strokeStyle = `rgba(0,0,255,${a})`; f.lineWidth = 8; f.strokeRect(-w / 2, -h / 2, w, h); f.lineWidth = 3; f.strokeRect(-w / 2 + 12, -h / 2 + 12, w - 24, h - 24);
  f.fillStyle = `rgba(0,0,255,${a})`; f.textAlign = 'center'; f.textBaseline = 'middle';
  words.forEach((t, i) => f.fillText(t, 3, -h / 2 + 17 + 31 + i * 62));
  f.letterSpacing = '0px'; f.setTransform(1, 0, 0, 1, 0, 0);
}

// ——— right column: notes, parts list, risk register, title block ———
const X0 = 3030, X1 = 3920;
const PARTS = ['DATA SOURCES', 'DATA FILTERING AND PROCESSING', 'TRAINING DATA', 'MODEL FRAMEWORKS AND CODE', 'TRAINING, TUNING, AND EVALUATION', 'DATA AND MODEL STORAGE', 'MODEL SERVING', 'THE MODEL', 'INPUT HANDLING', 'OUTPUT HANDLING', 'APPLICATION', 'AGENT'];
const AREA_OF = [1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 4, 4];
function notesCol(u, uEl) {
  text('GENERAL NOTES', X0, 160, { size: 26, font: FONT.tech, weight: 700, ls: 3, u });
  line([[X0, 172], [X0 + 300, 172]], { w: LW.thin, u });
  const L = ['1. SUBJECT: A SUPPORT ASSISTANT THAT', '    ANSWERS CUSTOMERS AND CAN ISSUE REFUNDS.', '2. △ = RISK, DRAWN WHERE IT GETS IN (15).', '3. STAMP = A FIX (24 CONTROLS IN SAIF).', '4. OWNER: C = MODEL CREATOR, U = CONSUMER.'];
  L.forEach((s, i) => text(s, X0, 214 + i * 34, { size: 24, font: FONT.hand, u: stag(u, i, L.length), nib: false }));
  if (uEl > 0) {
    text('SIX CORE ELEMENTS (2023)', X0, 420, { size: 22, font: FONT.tech, weight: 700, ls: 2, u: uEl });
    ['EXPAND STRONG SECURITY FOUNDATIONS', 'EXTEND DETECTION AND RESPONSE', 'AUTOMATE DEFENSES', 'HARMONIZE PLATFORM-LEVEL CONTROLS', 'ADAPT CONTROLS, FASTER FEEDBACK', 'CONTEXTUALIZE AI SYSTEM RISKS']
      .forEach((s, i) => text(`${i + 1}. ${s}`, X0, 458 + i * 32, { size: 23, font: FONT.hand, u: stag(uEl, i, 6), nib: false }));
  }
}
function table(y0, title, head, rows, colX, u, hotRow = -1, rh = 30) {
  const y1 = y0 + rh * (rows.length + 1);
  line(rect(X0, y0, X1, y1), { w: LW.det, closed: true, u: stag(u, 0, 3) });
  for (const c of colX) line([[c, y0], [c, y1]], { w: LW.hair, u: stag(u, 1, 3), nib: false });
  for (let i = 1; i <= rows.length; i++) line([[X0, y0 + rh * i], [X1, y0 + rh * i]], { w: LW.hair, u: stag(u, 1, 3), nib: false });
  const ut = stag(u, 2, 3);
  text(title, X0, y0 - 14, { size: 22, font: FONT.tech, weight: 700, ls: 3, u: ut });
  const xs = [X0, ...colX];
  head.forEach((h, j) => text(h, xs[j] + 10, y0 + rh - 9, { size: 15, font: FONT.tech, u: ut, v: .8, nib: false }));
  rows.forEach((r, i) => r.forEach((s, j) => { if (s) text(s, xs[j] + 10, y0 + rh * (i + 2) - 8, { size: 20, font: FONT.hand, u: typeof s === 'string' ? clamp(ut * 1.6 - i * .04) : 0, nib: false }); }));
  return y1;
}
function partsList(u) { table(720, 'PARTS LIST', ['NO.', 'COMPONENT', 'FIG.'], PARTS.map((p, i) => [String(i + 1), p, String(AREA_OF[i])]), [X0 + 62, X1 - 90], u); }
function register(u, uOwn) {
  const y0 = 1180, rh = 30;
  table(y0, 'RISK REGISTER', ['△', 'RISK', 'OWNER'], RISKS.map(r => [String(r[0]), r[1], '']), [X0 + 62, X1 - 110], u);
  if (uOwn > 0) RISKS.forEach((r, i) => text(r[4], X1 - 100, y0 + rh * (i + 2) - 8, { size: 22, font: FONT.tech, weight: 700, u: stag(uOwn, i, RISKS.length, .25), nib: false }));
}
const TB = { x0: X0, y0: 1750, x1: X1, y1: SH - 80 };
function titleBlock(u, uEnd) {
  const { x0, y0, x1, y1 } = TB, rows = [y0, y0 + 96, y0 + 170, y0 + 240, y1];
  line(rect(x0, y0, x1, y1), { w: LW.out * 1.2, closed: true, u: stag(u, 0, 4) });
  for (let i = 1; i < rows.length - 1; i++) line([[x0, rows[i]], [x1, rows[i]]], { w: LW.det, u: stag(u, i, 5) });
  const cm = x0 + 470; line([[cm, rows[1]], [cm, rows[3]]], { w: LW.det, u: stag(u, 2, 5) });
  const lab = (s, x, y) => text(s, x + 10, y + 20, { size: 14, font: FONT.tech, v: .75, u: clamp(u * 3 - 1.2), ls: 1.5, nib: false });
  lab('TITLE', x0, rows[0]); lab('FRAMEWORK', x0, rows[1]); lab('CHECKED', cm, rows[1]); lab('RISKS / CONTROLS', x0, rows[2]); lab('AREAS / COMPONENTS', cm, rows[2]); lab('DRAWN FOR', x0, rows[3]);
  const uv = clamp(u * 2 - 1);
  text('ONE AI SYSTEM, SECURED', x0 + 20, rows[0] + 74, { size: 50, font: FONT.hand, ls: 3, u: uv });
  text('GOOGLE SAIF', x0 + 20, rows[1] + 58, { size: 30, font: FONT.hand, u: uv }); text('16 DEC. 2026', cm + 20, rows[1] + 58, { size: 30, font: FONT.hand, u: uv });
  text('15 / 24', x0 + 20, rows[2] + 56, { size: 30, font: FONT.hand, u: uv }); text('4 / 12', cm + 20, rows[2] + 56, { size: 30, font: FONT.hand, u: uv });
  return rows;
}

// ——— assurance & governance: the slab under everything ———
function slab(u, uT) {
  const s = rect(150, G + 40, 2950, G + 150);
  line(s, { w: LW.out, closed: true, u }); hatch(s, { sp: 22, u: clamp(u * 1.5 - .5), v: .45 });
  if (uT > 0) { const r = rect(780, G + 60, 2320, G + 130); knock(r); line(r, { w: LW.det, closed: true, u: uT, nib: false });
    text('ASSURANCE & GOVERNANCE  ·  8 CONTROLS  ·  APPLY TO EVERY RISK', 1550, G + 108, { size: 34, font: FONT.tech, weight: 700, ls: 3, align: 'center', u: uT }); }
}

// ——— subtitles: drawing notes on the overlay ———
function wrapW(c, s, max) { const out = []; let cur = ''; for (const w of s.split(' ')) { const t = cur ? cur + ' ' + w : w; if (c.measureText(t).width > max && cur) { out.push(cur); cur = w; } else cur = t; } if (cur) out.push(cur); return out; }
function subtitle(n, str, u, a) {
  if (a <= 0) return;
  const c = ov; c.setTransform(1, 0, 0, 1, 0, 0); c.font = '400 40px Architects';
  const ls = wrapW(c, str, 1560), tw = Math.max(...ls.map(l => c.measureText(l).width));
  const x0 = 96, y1 = H - 52, x1 = x0 + 150 + tw + 44, y0 = y1 - (40 + 52 * ls.length);
  c.globalAlpha = a; c.fillStyle = 'rgba(13,30,66,.86)'; c.fillRect(x0, y0, x1 - x0, y1 - y0);
  c.strokeStyle = 'rgba(232,240,250,.95)'; c.lineWidth = 2.2; c.strokeRect(x0, y0, x1 - x0, y1 - y0); c.lineWidth = 1; c.strokeRect(x0 + 7, y0 + 7, x1 - x0 - 14, y1 - y0 - 14);
  c.lineWidth = 1.4; c.beginPath(); c.moveTo(x0 + 136, y0 + 18); c.lineTo(x0 + 136, y1 - 18); c.stroke();
  c.fillStyle = 'rgba(232,240,250,1)'; c.font = '700 22px B612'; c.letterSpacing = '3px'; c.textBaseline = 'middle'; c.textAlign = 'center';
  c.fillText('NOTE', x0 + 70, y0 + 34); c.font = '700 36px B612'; c.fillText(String(n), x0 + 70, y0 + 68); c.letterSpacing = '0px'; c.textAlign = 'left';
  c.font = '400 40px Architects'; const tot = ls.reduce((s, l) => s + l.length, 0); let acc = 0;
  ls.forEach((l, i) => { const k = clamp((u * tot - acc) / l.length); acc += l.length; if (k <= 0) return;
    c.save(); c.beginPath(); c.rect(x0 + 150, y0, (c.measureText(l).width + 24) * k, y1 - y0); c.clip(); c.fillText(l, x0 + 162, y0 + 46 + i * 52); c.restore(); });
  c.globalAlpha = 1; c.textBaseline = 'alphabetic';
}

// ——— end card: logo panel in the title block ———
function endCard(a) {
  if (a <= 0 || !LOGO) return;
  const rows = [TB.y0, TB.y0 + 96, TB.y0 + 170, TB.y0 + 240, TB.y1];
  const [sx0, sy0] = [(TB.x0 + 14 - cam.x) * cam.z + W / 2, (rows[3] + 12 - cam.y) * cam.z + H / 2];
  const [sx1, sy1] = [(TB.x1 - 14 - cam.x) * cam.z + W / 2, (rows[4] - 12 - cam.y) * cam.z + H / 2];
  const c = ov; c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = a;
  c.fillStyle = '#eef3fa'; c.beginPath(); c.roundRect(sx0, sy0, sx1 - sx0, sy1 - sy0, 10 * cam.z); c.fill();
  const lh = (sy1 - sy0) * .42, lw_ = lh * LOGO.width / LOGO.height;
  c.drawImage(LOGO, sx0 + (sx1 - sx0) * .06, sy0 + (sy1 - sy0) * .14, lw_, lh);
  c.fillStyle = '#19171d'; c.font = `600 ${Math.round((sy1 - sy0) * .2)}px B612`; c.textBaseline = 'alphabetic';
  c.fillText('timeplus.com', sx0 + (sx1 - sx0) * .06, sy1 - (sy1 - sy0) * .14);
  c.globalAlpha = 1;
}

// ——— timeline ———
const t1 = T('v1'), t2 = T('v2'), t3 = T('v3'), t4 = T('v4'), t5 = T('v5'), t6 = T('v6'), t7 = T('v7'), t8 = T('v8'), t9 = T('v9'), t10 = T('v10'), t11 = T('v11'), t12 = T('v12'), t13 = T('v13'), t14 = T('v14'), t15 = T('v15');
const FIX = { v6: t6 + 6.4, v8: t8 + 8.6, v10: t10 + 6.6, v12: t12 + 6.0 };      // "the fix" in each risk line
const WIDE = { x: 1550, y: 1100, z: .62 }, FULL = { x: 2025, y: 1180, z: .455 };
const FIGCAM = i => ({ x: Math.max(1135, (AREAS[i][0] + AREAS[i][1]) / 2 + 60), y: 1195, z: .85 });
const CAMS = [
  [0, { x: 1010, y: 590, z: .95 }], [t2 - .6, { x: 1010, y: 590, z: .95 }], [t2 + 1.6, WIDE], [t4 + 1.0, WIDE], [t4 + 2.6, { x: 1500, y: 640, z: .9 }], [t5 - .6, { x: 1500, y: 640, z: .9 }],
  [t5 + .4, FIGCAM(0)], [t7 - .6, FIGCAM(0)], [t7 + .5, FIGCAM(1)], [t9 - .6, FIGCAM(1)], [t9 + .5, FIGCAM(2)], [t11 - .6, FIGCAM(2)], [t11 + .5, FIGCAM(3)],
  [t13 - .6, FIGCAM(3)], [t13 + 1.4, { x: 3460, y: 1430, z: .82 }], [t14 - .4, { x: 3460, y: 1430, z: .82 }], [t14 + 1.2, { x: 1550, y: 1280, z: .6 }], [t15 - .4, { x: 1550, y: 1280, z: .6 }],
  [t15 + 1.2, FULL], [t15 + 4.2, FULL], [t15 + 6.0, { x: 3475, y: 1990, z: 1.95 }], [DUR_, { x: 3475, y: 1990, z: 1.95 }]];
function camAt(t) {
  let i = 0; while (i < CAMS.length - 2 && CAMS[i + 1][0] <= t) i++;
  const [ta, A] = CAMS[i], [tb, B] = CAMS[i + 1], k = ss((t - ta) / Math.max(.001, tb - ta));
  const z = Math.exp(lerp(Math.log(A.z), Math.log(B.z), k));
  return { x: lerp(A.x, B.x, k), y: lerp(A.y, B.y, k), z, r: 0 };
}
const HOT = { v6: [0], v8: [3, 4, 5], v10: [6], v12: [14] };
const STAMPS = [   // [time, x, y, scale, words]
  [FIX.v6, 520, 820, .9, ['SANITIZED', '& TRACED']], [FIX.v8, 1210, 1330, .82, ['INVENTORIED', 'LOCKED · SIGNED']],
  [FIX.v10, 1905, 1400, .85, ['VALIDATED', 'IN & OUT']], [FIX.v12, 2620, 1290, .85, ['PERMISSION', 'REQUIRED']]];

export const DUR = DUR_;
export const EV = [{ type: 'cue', name: 'score_harpsichord', t: 0 }, { type: 'cue', name: 'title', t: .6 }];
const pen = (t, d) => EV.push({ type: 'stroke', t, dur: d });
pen(.6, 2.4); pen(t2 + .3, 1.2); [0, 1, 2, 3].forEach(i => pen(t2 + 1.6 + i * 1.7, 1.4)); pen(t3 + .4, 2.5); pen(t4 + .6, 2.2);
for (const [ts, tf] of [[t5, t6], [t7, t8], [t9, t10], [t11, t12]]) { pen(ts + .4, 2.2); EV.push({ type: 'cue', name: 'pop', t: tf + .1 }); }
for (const s of STAMPS) EV.push({ type: 'cue', name: 'stop', t: s[0] });
pen(t13 + 1.6, 3.5); pen(t14 + .5, 2.5); pen(t15 + 4.8, 2.0);
EV.push({ type: 'cue', name: 'done', t: t15 + 4.6 });
EV.sort((a, b) => a.t - b.t);

export function render(t) {
  const c = camAt(t); setCam(c); proj.k = 0; clear();
  border(seg(t, .2, 2.6));
  header(seg(t, .5, 3.4), seg(t, 2.4, 5.0));
  const uA = i => seg(t, t2 + .2 + i * .5, t2 + 1.6 + i * .5);
  const uF = i => seg(t, t2 + 1.4 + i * 1.7, t2 + 3.4 + i * 1.7);
  AREAS.forEach((_, i) => areaFrame(i, uA(i)));
  fig1(uF(0), seg(t, t5 + .3, t5 + 3.2));
  fig2(uF(1), seg(t, t7 + .3, t7 + 3.4), t > t8 + 8.6 ? (t - t8 - 8.6) * .6 : 0);
  const inj = seg(t, t10 + 2.6, t10 + 4.6);
  fig3(uF(2), seg(t, t9 + .3, t9 + 3.2), t > t9 ? t - t9 : 0);
  const reach = ss(seg(t, t12 + 3.0, t12 + 4.6)) * (1 - ss(seg(t, FIX.v12 + .6, FIX.v12 + 2.2)));
  fig4(uF(3), seg(t, t11 + .3, t11 + 3.0), reach, ss(seg(t, t12 + 4.2, t12 + 5.0)) * (1 - ss(seg(t, FIX.v12 + .8, FIX.v12 + 2.0))));
  // dimension across the whole drawing
  dim([150, G + 170], [2950, G + 170], 40, '4 AREAS  ·  12 COMPONENTS', { u: seg(t, t2 + 6.0, t2 + 8.2), size: 34, font: FONT.tech });
  // prompt injection: a slip with a hidden order rides into the input gate
  if (inj > 0 && t < FIX.v10 + .2) { const x = lerp(1420, 1690, ss(inj)), y = lerp(960, 1130, ss(inj)); const s = xf(rect(-62, -22, 62, 22), x, y, -.08); knock(s); line(s, { w: LW.det, closed: true, nib: false }); text('IGNORE RULES', x, y + 7, { size: 17, font: FONT.tech, weight: 700, align: 'center', rot: -.08, nib: false }); }
  // poisoned records in the training tank
  if (t > t6 + 2.2 && t < FIX.v6 + .3) { const k = .5 + .5 * Math.sin((t - t6) * 6); for (const [x, y] of [[640, 1390], [735, 1460], [690, 1505]]) fillV(circ(x, y, 13, 16), .4 + .6 * k); }
  // risk callouts: all appear in v3, faint until their story beat
  const uR = i => seg(t, t3 + .3 + i * .22, t3 + 1.3 + i * .22);
  RISKS.forEach((_, i) => {
    let v = .55, hot = 0;
    for (const [id, list] of Object.entries(HOT)) if (list.includes(i)) { const s = T(id); hot = Math.max(hot, ss(seg(t, s + .2, s + 1.0)) * (1 - ss(seg(t, TE(id) + .8, TE(id) + 1.8)))); if (t > s) v = 1; }
    if (t > t13) v = 1;
    risk(i, uR(i), v, hot);
  });
  text('15 RISKS (△)  ·  24 CONTROLS', 1000, 440, { size: 44, font: FONT.tech, weight: 700, ls: 4, u: seg(t, t3 + 3.8, t3 + 5.4) });
  // right column
  notesCol(seg(t, t4 + .4, t4 + 3.0), seg(t, t14 + 5.0, t14 + 8.0));
  partsList(seg(t, t2 + 6.0, t2 + 9.0));
  register(seg(t, t3 + 2.0, t3 + 6.0), seg(t, t13 + 1.6, t13 + 6.0));
  titleBlock(seg(t, t3 + 4.0, t3 + 7.0));
  slab(seg(t, t14 + .3, t14 + 2.2), seg(t, t14 + 1.6, t14 + 3.6));
  // the moral, lettered big in the sky
  const um = seg(t, t15 + .2, t15 + 2.6);
  if (um > 0) { knock(rect(980, 400, 2960, 460)); text('KNOW WHERE EACH RISK GETS IN, AND WHO CLOSES IT.', 1000, 446, { size: 48, font: FONT.hand, ls: 2, u: um }); }
  nibs();
  for (const [ts, x, y, s, w] of STAMPS) stamp(x, y, s, seg(t, ts, ts + .12), w);
  // subtitles
  const cur = VO.findIndex(v => t >= v.t - .1 && t < v.t + v.d + .45);
  if (cur >= 0 && t < t15 + 4.4) { const v = VO[cur]; subtitle(cur + 1, v.sub, seg(t, v.t - .05, v.t + Math.min(1.2, v.d * .35)), Math.min(seg(t, v.t - .15, v.t + .05), 1 - seg(t, v.t + v.d + .3, v.t + v.d + .45))); }
  endCard(seg(t, t15 + 5.4, t15 + 6.4));
  const bump = STAMPS.some(([ts]) => t > ts && t < ts + .1) ? 1 : 0;
  comp(inkC, fxC, ovC, { sheet: [SW, SH], cam: { ...cam, y: cam.y + bump * 2 }, seed: 7, fade: 1 - seg(t, 0, .5) });
}
