# AI security frameworks, one diagram each

Seven interactive infographics, styled after the Timeplus site (Inter, ink #19171D, pink #D53F8C), each fitting a whole framework into one diagram:

| Page | Framework | Version shown | Diagram |
|---|---|---|---|
| `owasp.html` | OWASP Top 10 for LLM Applications + Top 10 for Agentic Applications | both 2026 | two ranked lists joined by shared root causes |
| `nist-ai-rmf.html` | NIST AI RMF (AI 100-1) | 1.0 (Jan 2023); notes the SI RMF 2.0 draft of 9 Dec 2026 | wheel of 4 functions, 19 categories, 72 subcategories |
| `nist-ai-600-1.html` | NIST AI 600-1 Generative AI Profile | Jul 2024 | heat map of 12 risks × 19 RMF categories, 212 actions |
| `iso-42001.html` | ISO/IEC 42001 | 2023, edition 1 | PDCA clauses 4–10, 38 Annex A controls, Annex C |
| `saif.html` | Google Secure AI Framework (SAIF) | saif.google risk map, checked 16 Dec 2026 (no version shown; framework introduced Jun 2023) | 4 areas and 12 components, 15 risks where they enter, 24 controls, agent extension |
| `mitre-atlas.html` | MITRE ATLAS | data release 2026.11 | full tactic × technique matrix |
| `maestro.html` | CSA MAESTRO (agentic AI threat modeling) | Feb 2025 (v2 expected Jan 2027) | 7 layers, 50 layer threats, 5 cross-layer threats, 6-step process |

Films (short narrated explainers, 720p in the repo, 1080p in [Releases](https://github.com/gangtao/ai-security-infographics/releases)):

- [OWASP Top 10 for LLM Applications 2026, explained in sketchnotes](animations/owasp-llm-top10/), one per risk and a full film.
- [OWASP Top 10 for Agentic Applications 2026, explained with stick figures](animations/owasp-agentic-top10/), one per risk and a full film.
- [AI security frameworks, explained](animations/frameworks/): a 1.5–2.5 minute intro per framework, each in its own style
  (NIST AI RMF as a whiteboard, NIST AI 600-1 as pictogram motion, ISO/IEC 42001 as an instruction manual, Google SAIF as a
  blueprint, MITRE ATLAS as a transit map, CSA MAESTRO as an exploded teardown). Each framework page has a "Watch the explainer" button, and each
  card on `index.html` a play icon.

Plain static files: open `index.html`, or serve the folder with any static host (GitHub Pages works as is). No build step.

## Data

- `data/atlas.js` is generated from `mitre-atlas/atlas-data` `dist/v6/ATLAS-2026.11.yaml` (Apache-2.0).
- `data/rmf.js` holds the AI RMF 1.0 core text (US Government work).
- `data/maestro.js` holds the MAESTRO layers and threat names from CSA's framework post, with one-line descriptions in our own words.
- `data/saif.js` holds Google SAIF's components, risks and controls with their risk mapping and who can apply them, from saif.google (names are Google's; one-line descriptions in our own words; risk placement is our reading of the map).
- `data/genai.js` holds the NIST AI 600-1 risks and suggested actions (US Government work), parsed from IBM AI Atlas Nexus and checked against the CSA standards dataset.
- OWASP and ISO content is summarised in our own words inside the pages. ISO/IEC 42001 text is copyrighted by ISO; only clause and control numbers and titles are used.

Versions checked 12 Dec 2026; Google SAIF 16 Dec 2026.

## Post images

`posts/ai-security-frameworks.pdf` is all posters as one 8-page carousel (cover, then governance to attacks: ISO/IEC 42001, NIST AI RMF, NIST AI 600-1, Google SAIF, OWASP, CSA MAESTRO, MITRE ATLAS), ready for a LinkedIn document post.

`posts/` holds one 1080×1350 social image per framework (PNG at 2x), with the HTML each is rendered from. To change one, edit `posts/gen.py`, then run `python3 posts/gen.py && sh posts/render.sh` (needs Google Chrome).

## Other frameworks, for later

Not built yet. Versions not re-checked; confirm before adding one.

| Framework | Kind | What it covers |
|---|---|---|
| EU AI Act | Regulation | Risk tiers (prohibited, high-risk, transparency, general-purpose AI models) with obligations phased in over several years |
| UK AI Cyber Security Code of Practice / ETSI EN 304 223 | Baseline standard | 13 security principles across the AI life cycle |
| CSA AI Controls Matrix (AICM) | Control framework | About 240 controls, mapped to ISO/IEC 42001, NIST AI RMF and the EU AI Act |
| Databricks AI Security Framework (DASF) | Control framework | Risks and controls per component of a data and AI platform |
| NIST AI 100-2 | Threat taxonomy | Adversarial machine learning attacks (evasion, poisoning, privacy, misuse), including attacks on generative AI |
| OWASP AI Exchange / AIVSS | Knowledge base, scoring | OWASP's AI security knowledge base and a vulnerability scoring system for AI and agents |
| NIST Cyber AI Profile | Profile | Applies NIST CSF 2.0 to AI (draft) |
| ISO/IEC 23894 and ISO/IEC 42005 | Guidance standards | AI risk management guidance and AI system impact assessment, companions to ISO/IEC 42001 |
| [ISECOM OSSTMM 4](https://www.isecom.org/osstmm.html), Facet 11: AI Security Testing | Security testing methodology | How to test the operational security of models, agents and retrieval-augmented systems (prompt and context surfaces, training-data provenance, retrieval, agent actions; prompt injection, jailbreaks, tool misuse), plus 15 trust controls for AI agents. Released in parts ("facets"); Facet 1 is version 4.0.6 of 1 Dec 2026, some facets are early access for ISECOM members. Checked 16 Dec 2026 |
