// ================= parts2.js: more drawings for LLM02–LLM10 (same pen / marker / paper-fill order as parts.js) =================
// obj(): one closed shape the Sketchnote way: paper fill, grey (or yellow) marker, fineliner outline, drop shadow.
function obj(pts, t0, o = {}) {
  const { mk = GRY, w = 3.2, amp = 0.8, d = 0.14, shadow = true } = o;
  if (shadow) dropShadow(pts, 9, 10, t0 + d + 0.1);
  FILL(pts, t0); if (mk) MRK([pts], { col: mk, w: 14 }, t0 + d * 0.8, 0.1);
  return INK_(pts, { closed: true, w, amp }, t0, d);
}
const rot = (pts, cx, cy, a) => pts.map(([x, y]) => [cx + (x - cx) * Math.cos(a) - (y - cy) * Math.sin(a), cy + (x - cx) * Math.sin(a) + (y - cy) * Math.cos(a)]);
function lines(x, y, w, n, gap, t0, o = {}) { for (let i = 0; i < n; i++) scribble(x, y + i * gap, w * (i === n - 1 && n > 2 ? 0.6 : 1), t0 + i * 0.05); return t0 + n * 0.05 + 0.08; }
function dot(x, y, t0, mk = YEL) { const c = ell(x, y, 8, 8, 0, TAU, 20); if (mk) MRK([c], { col: mk, w: 8 }, t0 + 0.04, 0.05); return INK_(c, { closed: true, w: 2.2, amp: 0.3, passes: 1 }, t0, 0.06); }
function label(s, x, y, t0, size = 32, o = {}) { return TXT(s, x, y, size, { f: o.note ? FN : FT, align: o.align || 'center', col: o.col }, t0, o.d); }

// a sheet of paper with a folded corner and a title
function doc(x, y, w, h, title, t0, o = {}) {
  const f = 34, p = [[x, y], [x + w - f, y], [x + w, y + f], [x + w, y + h], [x, y + h]];
  obj(p, t0, { mk: o.mk === undefined ? null : o.mk });
  INK_([[x + w - f, y], [x + w - f + 2, y + f - 2], [x + w, y + f]], { w: 2.6, amp: 0.4 }, t0 + 0.14, 0.05);
  let e = t0 + 0.2;
  if (title) e = TXT(title, x + 24, y + 50, o.ts || 30, { f: FT }, t0 + 0.2, o.td);
  if (o.n !== 0) e = lines(x + 24, y + (title ? 90 : 50), w - 60, o.n || 4, o.gap || 30, e);
  return e;
}
// a padlock
function lock(cx, cy, s, t0) {
  const b = rrect(cx - 26 * s, cy - 4 * s, 52 * s, 40 * s, 8 * s);
  const sh = ell(cx, cy - 4 * s, 17 * s, 22 * s, Math.PI, TAU, 30);
  INK_(sh, { w: 4 * s, amp: 0.3 }, t0, 0.08);
  obj(b, t0 + 0.08, { mk: YEL, d: 0.1, shadow: false });
  return INK_(line(cx, cy + 10 * s, cx, cy + 22 * s), { w: 3.4 * s, amp: 0.2, passes: 1 }, t0 + 0.2, 0.04);
}
// a key: ring end, shaft, teeth; rotated by a around (cx, cy)
function key(cx, cy, a, t0, mk = GRY) {
  const head = rot(ell(cx, cy, 20, 20, 0, TAU, 30), cx, cy, a);
  const sh = rot([[cx + 20, cy - 6], [cx + 92, cy - 6], [cx + 92, cy + 4], [cx + 84, cy + 4], [cx + 84, cy + 16], [cx + 74, cy + 16], [cx + 74, cy + 6], [cx + 66, cy + 6], [cx + 66, cy + 14], [cx + 56, cy + 14], [cx + 56, cy + 6], [cx + 20, cy + 6]], cx, cy, a);
  FILL(sh, t0); FILL(head, t0); MRK([head], { col: mk, w: 10 }, t0 + 0.08, 0.06); MRK([sh], { col: mk, w: 10 }, t0 + 0.08, 0.06);
  INK_(sh, { closed: true, w: 2.6, amp: 0.4 }, t0, 0.08);
  INK_(head, { closed: true, w: 2.8, amp: 0.4 }, t0 + 0.04, 0.07);
  return INK_(rot(ell(cx, cy, 7, 7, 0, TAU, 16), cx, cy, a), { closed: true, w: 2.2, amp: 0.2, passes: 1 }, t0 + 0.1, 0.04);
}
// a trash can
function trashCan(cx, cy, t0) {
  const body = [[cx - 70, cy - 60], [cx + 70, cy - 60], [cx + 56, cy + 90], [cx - 56, cy + 90]];
  obj(body, t0, { d: 0.14 });
  const lid = rrect(cx - 84, cy - 84, 168, 22, 8); obj(lid, t0 + 0.14, { d: 0.08, shadow: false });
  INK_(rrect(cx - 20, cy - 98, 40, 16, 6), { closed: true, w: 2.6, amp: 0.3 }, t0 + 0.2, 0.05);
  for (const dx of [-30, 0, 30]) INK_(line(cx + dx, cy - 40, cx + dx * 0.85, cy + 72), { w: 2.4, amp: 0.4, passes: 1 }, t0 + 0.24, 0.04);
  return t0 + 0.4;
}
// a small envelope (an email), rotated
function mail(cx, cy, a, t0, mk = GRY) {
  const w = 70, h = 46, b = rot(rrect(cx - w / 2, cy - h / 2, w, h, 6), cx, cy, a);
  FILL(b, t0); MRK([b], { col: mk, w: 10 }, t0 + 0.04, 0.05);
  INK_(b, { closed: true, w: 2.4, amp: 0.4, passes: 1 }, t0, 0.06);
  return INK_(rot([[cx - w / 2 + 4, cy - h / 2 + 5], [cx, cy + 4], [cx + w / 2 - 4, cy - h / 2 + 5]], cx, cy, a), { w: 2.2, amp: 0.3, passes: 1 }, t0 + 0.05, 0.04);
}
// a parcel (a package): box with tape and a label
function parcel(cx, cy, name, t0) {
  const w = 250, h = 170, x = cx - w / 2, y = cy - h / 2;
  const top = [[x, y], [x + 40, y - 46], [x + w + 40, y - 46], [x + w, y]], side = [[x + w, y], [x + w + 40, y - 46], [x + w + 40, y + h - 46], [x + w, y + h]];
  const front = rrect(x, y, w, h, 4);
  dropShadow(front, 10, 11, t0 + 0.4);
  obj(front, t0, { mk: GRY, d: 0.14, shadow: false }); obj(top, t0 + 0.1, { mk: GRY2, d: 0.1, shadow: false }); obj(side, t0 + 0.16, { mk: GRY2, d: 0.1, shadow: false });
  MRK([[[cx - 18, y], [cx + 18, y], [cx + 58, y - 46], [cx + 22, y - 46]]], { col: YEL, w: 12 }, t0 + 0.26, 0.06);
  MRK([rrect(cx - 18, y, 36, 60, 2)], { col: YEL, w: 12 }, t0 + 0.28, 0.06);
  const lb = rrect(x + 22, y + 76, w - 44, 64, 8); FILL(lb, t0 + 0.32); INK_(lb, { closed: true, w: 2.4, amp: 0.4 }, t0 + 0.32, 0.08);
  return TXT(name, cx, y + 118, 28, { f: FN, align: 'center' }, t0 + 0.4, 0.6);
}
// a hooded stranger (the attacker): a person whose head and body are inked dark
function stranger(cx, cy, t0) {
  const hood = ell(cx, cy - 92, 40, 42, 0, TAU, 50);
  const body = bez([cx - 62, cy + 70], [cx - 58, cy - 20], [cx - 30, cy - 46], [cx, cy - 48]).concat(bez([cx, cy - 48], [cx + 30, cy - 46], [cx + 58, cy - 20], [cx + 62, cy + 70]));
  dropShadow(body, 9, 10, t0 + 0.4);
  FILL(body, t0); MRK([body], { col: GRYD, w: 14 }, t0 + 0.2, 0.1); MRK([body], { col: GRY2, w: 12, ang: 0.6 }, t0 + 0.3, 0.08);
  INK_(body, { closed: true, w: 3.2, amp: 0.9 }, t0, 0.16);
  FILL(hood, t0 + 0.1); MRK([hood], { col: GRYD, w: 12 }, t0 + 0.24, 0.08); INK_(hood, { closed: true, w: 3.2, amp: 0.7 }, t0 + 0.1, 0.1);
  const face = ell(cx, cy - 86, 24, 26, 0, TAU, 40); FILL(face, t0 + 0.3); INK_(face, { closed: true, w: 2.6, amp: 0.4 }, t0 + 0.3, 0.06);
  for (const dx of [-9, 9]) INK_(line(cx + dx - 5, cy - 92, cx + dx + 5, cy - 90), { w: 3.4, amp: 0.2, passes: 1 }, t0 + 0.38, 0.03);
  return INK_(bez([cx - 8, cy - 74], [cx - 3, cy - 77], [cx + 3, cy - 77], [cx + 8, cy - 74], 10), { w: 2.6, amp: 0.2, passes: 1 }, t0 + 0.42, 0.03);
}
// a laptop
function laptop(cx, cy, t0) {
  const scr = rrect(cx - 120, cy - 150, 240, 160, 12), base = [[cx - 150, cy + 10], [cx + 150, cy + 10], [cx + 170, cy + 40], [cx - 170, cy + 40]];
  obj(base, t0, { mk: GRY, d: 0.1 }); obj(scr, t0 + 0.08, { mk: null, d: 0.14 });
  return INK_(rrect(cx - 104, cy - 134, 208, 128, 6), { closed: true, w: 2.2, amp: 0.4, passes: 1 }, t0 + 0.2, 0.06);
}
// a little bug (malware)
function bug(cx, cy, s, t0) {
  const b = ell(cx, cy, 22 * s, 28 * s, 0, TAU, 36);
  for (const sd of [-1, 1]) for (const k of [-1, 0, 1]) INK_(line(cx + sd * 18 * s, cy + k * 14 * s, cx + sd * 36 * s, cy + k * 18 * s - 6 * s), { w: 2.6, amp: 0.2, passes: 1 }, t0 + 0.12, 0.03);
  INK_(line(cx - 8 * s, cy - 26 * s, cx - 16 * s, cy - 42 * s), { w: 2.4, amp: 0.2, passes: 1 }, t0 + 0.1, 0.03);
  INK_(line(cx + 8 * s, cy - 26 * s, cx + 16 * s, cy - 42 * s), { w: 2.4, amp: 0.2, passes: 1 }, t0 + 0.1, 0.03);
  FILL(b, t0); MRK([b], { col: INKM(0.85), w: 10, edge: false, op: 'source-over' }, t0 + 0.04, 0.06);
  return INK_(b, { closed: true, w: 2.6, amp: 0.3 }, t0, 0.06);
}
// a receipt with a torn bottom edge
function receipt(x, y, w, h, t0) {
  const p = [[x, y], [x + w, y], [x + w, y + h]]; const n = 10;
  for (let i = 1; i <= n; i++) p.push([x + w - w * i / n, y + h + (i % 2 ? 14 : 0)]);
  obj(p, t0, { mk: null, d: 0.16 });
  return t0 + 0.2;
}
// a coin
function coin(cx, cy, t0) { const c = ell(cx, cy, 30, 30, 0, TAU, 36); FILL(c, t0); MRK([c], { col: YEL, w: 12 }, t0 + 0.04, 0.06); INK_(c, { closed: true, w: 2.8, amp: 0.4 }, t0, 0.06); return TXT('$', cx, cy + 12, 34, { f: FT, align: 'center', jit: 0.3 }, t0 + 0.08, 0.1); }
// a loop arrow (retry) around (cx, cy)
function loopArrow(cx, cy, r, t0, d = 0.5) {
  const P = ell(cx, cy, r, r * 0.8, -1.2, TAU - 1.6, 60);
  return inkArrow(P, { w: 3.2, amp: 0.6, head: 16 }, t0, d);
}
// a judge's gavel and its block
function gavel(cx, cy, t0) {
  const blk = rrect(cx - 80, cy + 50, 160, 30, 8); obj(blk, t0, { mk: GRY, d: 0.08 });
  const handle = rot(rrect(cx - 10, cy - 30, 140, 18, 8), cx, cy, -0.5); obj(handle, t0 + 0.1, { mk: GRY, d: 0.08, shadow: false });
  const head = rot(rrect(cx - 60, cy - 50, 70, 56, 10), cx, cy, -0.5); return obj(head, t0 + 0.18, { mk: GRY2, d: 0.1 });
}
// a database cylinder
function database(cx, cy, t0, mk = GRY) {
  const w = 120, h = 140, top = ell(cx, cy - h / 2, w, 32, 0, TAU, 50);
  const body = ell(cx, cy - h / 2, w, 32, 0, Math.PI, 30).concat(ell(cx, cy + h / 2, w, 32, Math.PI, 0, 30).reverse()).reverse();
  const side = [[cx - w, cy - h / 2], ...ell(cx, cy + h / 2, w, 32, Math.PI, 0, 40), [cx + w, cy - h / 2]];
  dropShadow(side, 10, 11, t0 + 0.3);
  FILL(side, t0); MRK([side], { col: mk, w: 14 }, t0 + 0.15, 0.1); INK_(side, { w: 3.2, amp: 0.7 }, t0, 0.14);
  FILL(top, t0 + 0.12); INK_(top, { closed: true, w: 3.2, amp: 0.6 }, t0 + 0.12, 0.1);
  for (const k of [-0.15, 0.2]) INK_(ell(cx, cy + h * k, w, 32, 0, Math.PI, 30), { w: 2.4, amp: 0.4, passes: 1 }, t0 + 0.22, 0.06);
  return t0 + 0.35;
}
// a door, slightly open
function door(x, y, t0) {
  const fr = rrect(x, y, 140, 230, 4); obj(fr, t0, { mk: GRYD, d: 0.12 });
  const lf = [[x + 6, y + 6], [x + 96, y + 26], [x + 96, y + 214], [x + 6, y + 224]]; obj(lf, t0 + 0.12, { mk: GRY, d: 0.1, shadow: false });
  return dot(x + 80, y + 122, t0 + 0.24, null);
}
// a chat reply card: a rounded box with a small tail at the bottom left
function card(x, y, w, h, t0, o = {}) {
  const p = rrect(x, y, w, h, 20), tail = [[x + 40, y + h - 2], [x + 22, y + h + 30], [x + 74, y + h - 2]];
  dropShadow(p, 9, 10, t0 + 0.2); FILL(p, t0); FILL(tail, t0); if (o.mk) MRK([p], { col: o.mk, w: 16 }, t0 + 0.1, 0.1);
  INK_(p, { closed: true, w: 3, amp: 0.8 }, t0, 0.14); INK_(tail, { w: 3, amp: 0.5 }, t0 + 0.1, 0.05);
  return INK_(line(x + 44, y + h - 2, x + 70, y + h - 2), { w: 5, amp: 0, passes: 1, col: PAPER }, t0 + 0.16, 0.02);
}
// a web page with its own address and heading (a generic version of webPage)
function page2(x, y, w, h, url, title, t0, n = 3) {
  const win = rrect(x, y, w, h, 16); dropShadow(win, 10, 11, t0 + 0.3);
  FILL(win, t0); INK_(win, { closed: true, w: 3.2, amp: 1 }, t0, 0.2);
  INK_([[x, y + 52], [x + w, y + 52]], { w: 2.6, amp: 0.6 }, t0 + 0.15, 0.06);
  MRK([rrect(x + 4, y + 4, w - 8, 46, 12)], { col: GRY, w: 12, edge: false }, t0 + 0.2, 0.06);
  [0, 1, 2].forEach(i => INK_(ell(x + 30 + i * 26, y + 27, 7, 7, 0, TAU, 16), { closed: true, w: 2, amp: 0.2, passes: 1 }, t0 + 0.2, 0.03));
  INK_(rrect(x + 120, y + 14, w - 150, 26, 12), { closed: true, w: 2, amp: 0.4, passes: 1 }, t0 + 0.22, 0.05);
  TXT(url, x + 136, y + 35, 19, { f: FN, col: INK2, jit: 0.4 }, t0 + 0.25, 0.25);
  let e = title ? TXT(title, x + 30, y + 104, 32, { f: FT, jit: 0.5 }, t0 + 0.4) : t0 + 0.4;
  if (n) e = lines(x + 30, y + 140, w - 60, n, 30, e);
  return e;
}
// a scatter of points (an index of document vectors); returns their positions
function cloud(cx, cy, rx, ry, n, t0, seed = 1) {
  const pts = []; let s = seed * 9301;
  const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  for (let i = 0; i < n; i++) { const a = r() * TAU, k = Math.sqrt(r()); pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]); }
  const bnd = ell(cx, cy, rx + 40, ry + 34, 0, TAU, 80);
  INK_(bnd, { closed: true, w: 2.6, amp: 1.6, dash: [14, 10], col: INK2 }, t0, 0.3);
  pts.forEach((p, i) => INK_(ell(p[0], p[1], 7, 7, 0, TAU, 14), { closed: true, w: 2.4, amp: 0.3, passes: 1 }, t0 + 0.3 + i * 0.02, 0.03));
  return pts;
}
// a small building (a company)
function building(cx, cy, name, t0, mk = GRY) {
  const b = rrect(cx - 70, cy - 90, 140, 180, 6); obj(b, t0, { mk, d: 0.14 });
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) INK_(rrect(cx - 52 + c * 38, cy - 70 + r * 44, 26, 26, 4), { closed: true, w: 2, amp: 0.2, passes: 1 }, t0 + 0.16 + (r * 3 + c) * 0.015, 0.02);
  return TXT(name, cx, cy + 130, 32, { f: FT, align: 'center' }, t0 + 0.3, 0.3);
}
// a stack of pages (a library of documents)
function stack(x, y, w, h, n, t0) {
  for (let i = n - 1; i >= 0; i--) { const p = rrect(x + i * 14, y - i * 14, w, h, 8); FILL(p, t0 + (n - 1 - i) * 0.08); MRK([p], { col: GRY, w: 12 }, t0 + (n - 1 - i) * 0.08 + 0.04, 0.05); INK_(p, { closed: true, w: 2.8, amp: 0.6 }, t0 + (n - 1 - i) * 0.08, 0.08); }
  dropShadow(rrect(x, y, w, h, 8), 9, 10, t0 + n * 0.08);
  return t0 + n * 0.08 + 0.1;
}
// a moon and stars (night)
function moon(cx, cy, t0) {
  const m = ell(cx, cy, 34, 34, -2.2, 2.2, 40).concat(ell(cx + 14, cy - 4, 26, 28, 1.9, -1.9, 30));
  FILL(m, t0); MRK([m], { col: YEL, w: 12 }, t0 + 0.06, 0.08); INK_(m, { closed: true, w: 2.8, amp: 0.4 }, t0, 0.1);
  return sparks(cx + 70, cy - 20, 6, 18, [-1.57, 0, 1.57, 3.14], t0 + 0.12, 0.12);
}
// a cross-out (two quick strokes)
function crossOut(cx, cy, r, t0) { MST(line(cx - r, cy - r * 0.8, cx + r, cy + r * 0.8), { col: INKM(0.85), w: 6 }, t0, 0.08); return MST(line(cx + r, cy - r * 0.8, cx - r, cy + r * 0.8), { col: INKM(0.85), w: 6 }, t0 + 0.1, 0.08); }
