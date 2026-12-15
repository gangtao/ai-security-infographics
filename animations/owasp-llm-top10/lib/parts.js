// ================= LLM01 Prompt Injection — drawings =================
// One finished sketchnote page. World coordinates = screen (1920x1080), camera locked on the whole page.
// ?base=1 draws the same page with the library's Sketchnote settings (yellow, Kalam/Patrick Hand) for the side-by-side.
const FT = 'KB';     // titles, banners, keywords
const FN = 'PH';     // notes
const SZ = 1;        // Inter runs wider than the hand faces: same line length on the page

// --- small drawings, all with the same pen / marker / paper-fill order ---
function person(cx, cy, t0) {
  const head = ell(cx, cy - 92, 34, 34, 0, TAU, 50);
  const body = bez([cx - 62, cy + 70], [cx - 58, cy - 20], [cx - 30, cy - 46], [cx, cy - 48]).concat(bez([cx, cy - 48], [cx + 30, cy - 46], [cx + 58, cy - 20], [cx + 62, cy + 70]));
  dropShadow(body, 9, 10, t0 + 0.4);
  FILL(body, t0); MRK([body], { col: GRY, w: 14 }, t0 + 0.2, 0.1);
  MRK([body, shift(body, -8, -8)], { col: GRY2, w: 12 }, t0 + 0.3, 0.08);
  INK_(body, { closed: true, w: 3.2, amp: 0.9 }, t0, 0.16);
  FILL(head, t0 + 0.1); MRK([head, shift(head, -7, -8)], { col: GRY, w: 10 }, t0 + 0.3, 0.06);
  INK_(head, { closed: true, w: 3.2, amp: 0.7 }, t0 + 0.1, 0.1);
  return t0 + 0.5;
}
function robot(cx, cy, t0) {
  const head = rrect(cx - 96, cy - 150, 192, 140, 30);
  const bodyP = rrect(cx - 78, cy + 4, 156, 128, 22);
  dropShadow(bodyP, 10, 11, t0 + 0.5);
  FILL(bodyP, t0 + 0.2); MRK([bodyP], { col: GRY, w: 14 }, t0 + 0.4, 0.1); INK_(bodyP, { closed: true, w: 3.2, amp: 0.8 }, t0 + 0.2, 0.12);
  INK_(line(cx - 78, cy + 50, cx - 118, cy + 92), { w: 3.2, amp: 0.6 }, t0 + 0.3, 0.06);
  INK_(line(cx + 78, cy + 50, cx + 118, cy + 92), { w: 3.2, amp: 0.6 }, t0 + 0.3, 0.06);
  INK_(line(cx, cy - 150, cx, cy - 188), { w: 3, amp: 0.4 }, t0, 0.05);
  const bulb = ell(cx, cy - 198, 11, 11, 0, TAU, 24);
  FILL(bulb, t0); MRK([bulb], { col: GRY2, w: 8 }, t0 + 0.06, 0.04); INK_(bulb, { closed: true, w: 2.8, amp: 0.3 }, t0, 0.05);
  dropShadow(head, 10, 11, t0 + 0.45);
  FILL(head, t0); MRK([head], { col: GRY, w: 14 }, t0 + 0.3, 0.1);
  INK_(head, { closed: true, w: 3.4, amp: 0.9 }, t0, 0.14);
  const face = rrect(cx - 70, cy - 128, 140, 96, 20);
  FILL(face, t0 + 0.12); INK_(face, { closed: true, w: 2.6, amp: 0.6 }, t0 + 0.12, 0.1);
  for (const dx of [-30, 30]) { const e = ell(cx + dx, cy - 88, 11, 13, 0, TAU, 24); MRK([e], { col: INKM(0.9), w: 8, edge: false, op: 'source-over' }, t0 + 0.24, 0.03); }
  INK_(bez([cx - 24, cy - 56], [cx - 10, cy - 46], [cx + 10, cy - 46], [cx + 24, cy - 56], 16), { w: 3, amp: 0.4 }, t0 + 0.26, 0.05);
  // the chest panel: a small "model" light
  const pan = rrect(cx - 40, cy + 34, 80, 40, 8); INK_(pan, { closed: true, w: 2.4, amp: 0.4, passes: 1 }, t0 + 0.32, 0.05);
  for (let i = 0; i < 3; i++) INK_(line(cx - 28 + i * 22, cy + 46, cx - 28 + i * 22, cy + 62), { w: 2.2, amp: 0.2, passes: 1 }, t0 + 0.34, 0.03);
  return t0 + 0.6;
}
function scribble(x, y, w, t0) {   // a line of unreadable page text
  const p = []; for (let i = 0; i <= 30; i++) { const u = i / 30; p.push([x + w * u, y + Math.sin(u * 40 + x) * 2.4]); }
  return INK_(p, { w: 2.2, amp: 0.8, passes: 1, col: INK2 }, t0, 0.08);
}
function webPage(x, y, w, h, t0) {
  const win = rrect(x, y, w, h, 16);
  dropShadow(win, 10, 11, t0 + 0.3);
  FILL(win, t0); INK_(win, { closed: true, w: 3.2, amp: 1 }, t0, 0.2);
  const bar = [[x, y + 52], [x + w, y + 52]]; INK_(bar, { w: 2.6, amp: 0.6 }, t0 + 0.15, 0.06);
  const barFill = rrect(x + 4, y + 4, w - 8, 46, 12); MRK([barFill], { col: GRY, w: 12, edge: false }, t0 + 0.2, 0.06);
  [0, 1, 2].forEach(i => { const d = ell(x + 30 + i * 26, y + 27, 7, 7, 0, TAU, 16); INK_(d, { closed: true, w: 2, amp: 0.2, passes: 1 }, t0 + 0.2, 0.03); });
  const url = rrect(x + 120, y + 14, w - 150, 26, 12); INK_(url, { closed: true, w: 2, amp: 0.4, passes: 1 }, t0 + 0.22, 0.05);
  TXT('cheap-flights.example', x + 136, y + 35, 19 * (BASE ? 1 : 0.92), { f: FN, col: INK2, jit: 0.4 }, t0 + 0.25, 0.2);
  // a picture block and lines of text
  const img = rrect(x + 30, y + 80, 150, 104, 10); FILL(img, t0 + 0.3); MRK([img], { col: GRY, w: 12 }, t0 + 0.34, 0.06); INK_(img, { closed: true, w: 2.4, amp: 0.5 }, t0 + 0.3, 0.06);
  INK_([[x + 44, y + 170], [x + 86, y + 118], [x + 116, y + 150], [x + 136, y + 128], [x + 168, y + 170]], { w: 2.2, amp: 0.4, passes: 1 }, t0 + 0.36, 0.05);
  TXT('Weekend deals', x + 202, y + 112, 30 * SZ, { f: FT, jit: 0.5 }, t0 + 0.4);
  [140, 170].forEach((dy, i) => scribble(x + 202, y + dy, w - 240, t0 + 0.5 + i * 0.05));
  [218, 248].forEach((dy, i) => scribble(x + 30, y + dy, w - 60, t0 + 0.6 + i * 0.05));
  return t0 + 0.7;
}
function envelope(cx, cy, t0) {
  const w = 190, h = 124, x = cx - w / 2, y = cy - h / 2;
  const body = rrect(x, y, w, h, 10);
  dropShadow(body, 9, 10, t0 + 0.3);
  FILL(body, t0); MRK([body], { col: ACCF, w: 16 }, t0 + 0.2, 0.1);
  INK_(body, { closed: true, w: 3.2, amp: 0.8 }, t0, 0.14);
  INK_([[x + 6, y + 8], [cx, cy + 14], [x + w - 6, y + 8]], { w: 3, amp: 0.6 }, t0 + 0.12, 0.08);
  return t0 + 0.4;
}
function fileIcon(cx, cy, rot, t0) {
  const p = [[-22, -28], [10, -28], [22, -16], [22, 28], [-22, 28]].map(([a, b]) => [cx + a * Math.cos(rot) - b * Math.sin(rot), cy + a * Math.sin(rot) + b * Math.cos(rot)]);
  FILL(p, t0); MRK([p], { col: GRY, w: 10 }, t0 + 0.04, 0.04); INK_(p, { closed: true, w: 2.4, amp: 0.4, passes: 1 }, t0, 0.05);
  for (let i = 0; i < 3; i++) { const a = -12, b = -8 + i * 11, a2 = 12; INK_([[cx + a * Math.cos(rot) - b * Math.sin(rot), cy + a * Math.sin(rot) + b * Math.cos(rot)], [cx + a2 * Math.cos(rot) - b * Math.sin(rot), cy + a2 * Math.sin(rot) + b * Math.cos(rot)]], { w: 1.8, amp: 0.2, passes: 1 }, t0 + 0.05, 0.02); }
  return t0 + 0.1;
}
function bubble(x, y, w, h, tx, ty, t0) {   // speech bubble with a tail toward (tx, ty)
  const p = rrect(x, y, w, h, 26);
  const tail = [[x + w * 0.3, y + h - 2], [tx, ty], [x + w * 0.46, y + h - 2]];
  FILL(p.concat([]), t0); FILL(tail, t0);
  INK_(p, { closed: true, w: 3, amp: 0.8 }, t0, 0.14);
  INK_(tail, { w: 3, amp: 0.5 }, t0 + 0.1, 0.06);
  INK_(line(x + w * 0.3 + 3, y + h - 2, x + w * 0.46 - 3, y + h - 2), { w: 5, amp: 0, passes: 1, col: PAPER }, t0 + 0.16, 0.02);
  return t0 + 0.2;
}
function tag(x, y, label, t0) {   // a small Timeplus-style tag: square-ish, accent fill, the label written on it
  const s = 30 * (BASE ? 1 : 0.9);
  const w = (BASE ? 120 : 118), h = 50, p = rrect(x, y, w, h, BASE ? 12 : 6);
  dropShadow(p, 6, 7, t0 + 0.2, 0.08, { w: 10 });
  FILL(p, t0); MRK([p], { col: YEL, w: 14 }, t0 + 0.1, 0.1);
  INK_(p, { closed: true, w: 2.8, amp: 0.6 }, t0, 0.1);
  return TXT(label, x + w / 2, y + h / 2 + s * 0.36, s, { f: FT, align: 'center', jit: 0.4 }, t0 + 0.2);
}


// the Timeplus logo: a printed sticker pressed onto the page (its own colours, not redrawn), the homepage printed under it
let LOGO = null;
function sticker(cx, cy, p, w = 330) {
  if (!LOGO) return;
  const h = w * LOGO.height / LOGO.width, k = 1 + 0.08 * (1 - eo(p)), a = clamp(p * 3);
  const url = 'timeplus.com', us = Math.round(w * 0.075), gap = us * 1.25;   // URL in Inter, small and clean
  const bw = w + 36, bh = h + 28 + gap + us * 0.4, by = -h / 2 - 14;
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(-0.012); ctx.scale(k, k); ctx.globalAlpha = a;
  ctx.fillStyle = 'rgba(80,80,92,0.14)'; ctx.fill(pathOf(rrect(-bw / 2 + 5, by + 6, bw, bh, 8)));
  ctx.fillStyle = '#ffffff'; ctx.fill(pathOf(rrect(-bw / 2, by, bw, bh, 8)));
  ctx.drawImage(LOGO, -w / 2, -h / 2, w, h);
  ctx.font = `${us}px IM`; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.fillStyle = '#5b5760';
  if ('letterSpacing' in ctx) ctx.letterSpacing = '0.5px';
  ctx.fillText(url, w * 0.06, h / 2 + gap);
  ctx.save(); ctx.translate(-bw / 2 + 12, by + 6); ctx.rotate(-0.5); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = rgba(PL.shd, 0.22); ctx.fillRect(-30, -10, 60, 20); ctx.restore();
  ctx.restore();
}
