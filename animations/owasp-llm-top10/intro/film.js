// @common  Intro of the full film: the ten risks on one page.
const RISKS = ['Prompt Injection', 'Sensitive Information Disclosure', 'Excessive Agency', 'Supply Chain', 'Data and Model Poisoning',
  'Unbounded Consumption', 'Misinformation', 'Hidden Context Exposure', 'Vector and Embedding Weaknesses', 'Improper Output Handling'];
const EP = {
  page() {
    // the title
    ribbon(960, 150, 640, 96, 'OWASP TOP 10', 62, 0.1, { f: FT, td: 0.7 });
    TXT('for LLM Applications 2026', 960, 280, 46, { f: FT, align: 'center' }, 1.0, 0.9);
    MST(bez([700, 300], [850, 308], [1070, 306], [1220, 298], 20), { col: YEL, w: 9 }, 2.0, 0.3);
    TXT('ten ways AI apps go wrong', 960, 346, 30, { f: FN, align: 'center', col: INK2 }, 2.5, 0.8);
    // the list: two columns, written while the narration names the list
    const t0 = V('v2', 0.4), step = (V('v3', 1.4) - t0) / 10;
    RISKS.forEach((n, i) => {
      const col = i < 5 ? 0 : 1, row = i % 5, x = col ? 1000 : 180, y = 440 + row * 100, t = t0 + i * step;
      tag(x, y - 36, `LLM${String(i + 1).padStart(2, '0')}`, t);
      TXT(n, x + 146, y, 34, { f: FT }, t + 0.25, Math.max(0.35, step * 0.7));
    });
    box(120, 380, 1680, 540, V('v3', 1.6), 0.4);
  },
  shots() { return [[0, 960, 230, 1.6], [V('v2', 0.2), 960, 260, 1.45, 'lin'], [V('v2', 1.6), 960, 560, 0.95, 'eio'], [window.DUR, 960, 570, 0.98, 'lin']]; },
  cues() { return { whip: 0.1, user: V('v2', 0.4), robot: V('v3'), swash: window.DUR - 2.6, mv1: V('v2', 0.8) }; },
};
