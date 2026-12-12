# AI security frameworks, one diagram each

Five interactive infographics, styled after the Timeplus site (Inter, ink #19171D, pink #D53F8C), each fitting a whole framework into one diagram:

| Page | Framework | Version shown | Diagram |
|---|---|---|---|
| `owasp.html` | OWASP Top 10 for LLM Applications + Top 10 for Agentic Applications | both 2026 | two ranked lists joined by shared root causes |
| `nist-ai-rmf.html` | NIST AI RMF (AI 100-1) | 1.0 (Jan 2023); notes the SI RMF 2.0 draft of 9 Dec 2026 | wheel of 4 functions, 19 categories, 72 subcategories |
| `nist-ai-600-1.html` | NIST AI 600-1 Generative AI Profile | Jul 2024 | heat map of 12 risks × 19 RMF categories, 212 actions |
| `iso-42001.html` | ISO/IEC 42001 | 2023, edition 1 | PDCA clauses 4–10, 38 Annex A controls, Annex C |
| `mitre-atlas.html` | MITRE ATLAS | data release 2026.11 | full tactic × technique matrix |

Plain static files: open `index.html`, or serve the folder with any static host (GitHub Pages works as is). No build step.

## Data

- `data/atlas.js` is generated from `mitre-atlas/atlas-data` `dist/v6/ATLAS-2026.11.yaml` (Apache-2.0).
- `data/rmf.js` holds the AI RMF 1.0 core text (US Government work).
- `data/genai.js` holds the NIST AI 600-1 risks and suggested actions (US Government work), parsed from IBM AI Atlas Nexus and checked against the CSA standards dataset.
- OWASP and ISO content is summarised in our own words inside the pages. ISO/IEC 42001 text is copyrighted by ISO; only clause and control numbers and titles are used.

Versions checked 12 Dec 2026.

## Post images

`posts/` holds one 1080×1350 social image per framework (PNG at 2x), with the HTML each is rendered from. To change one, edit `posts/gen.py`, then run `python3 posts/gen.py && sh posts/render.sh` (needs Google Chrome).
