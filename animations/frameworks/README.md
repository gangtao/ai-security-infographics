# AI security frameworks, explained: six intro films

One short narrated intro per framework, each in its own visual style. They share one voice, English subtitles, the
opening line "AI security frameworks, explained", one accent colour (#D53F8C) and the Timeplus end card. Facts follow the
framework pages and data files in this repository (`data/*.js`). 1920×1080, 30 fps.

| Framework | Style | What it shows | Film (720p) |
|---|---|---|---|
| NIST AI RMF | Whiteboard Explainer | A team ships a support chatbot through govern, map, measure and manage; the seven trustworthy-AI characteristics; draft 2.0 against 1.0. | [1:39](nist-ai-rmf/nist-ai-rmf-720p.mp4) · [srt](nist-ai-rmf/subtitles_en.srt) |
| NIST AI 600-1 | Pictogram Motion | The twelve generative-AI risks as pictograms, the 212 suggested actions by function (Measure 72), Information Integrity's 73, the four themes. | [1:38](nist-ai-600-1/nist-ai-600-1-720p.mp4) · [srt](nist-ai-600-1/subtitles_en.srt) |
| ISO/IEC 42001 | Instruction Manual | Clauses 4–10 as assembly steps in a plan-do-check-act loop, Annex A (38 controls in 9 groups) as the parts list, the Statement of Applicability. | [1:34](iso-42001/iso-42001-720p.mp4) · [srt](iso-42001/subtitles_en.srt) |
| Google SAIF | Blueprint | A patent-style drawing of one AI system (a support assistant that can issue refunds), four figures from data to application; the 15 risks as numbered callouts where they get in, the fixes as stamps, the risk register with owners, assurance and governance under everything. | [2:25](google-saif/google-saif-720p.mp4) · [srt](google-saif/subtitles_en.srt) |
| MITRE ATLAS | Transit Map | Sixteen tactics as metro stations; one attack on a support assistant rides the line (prompt injection, RAG poisoning, exfiltration); mitigations close stations. | [2:00](mitre-atlas/mitre-atlas-720p.mp4) · [srt](mitre-atlas/subtitles_en.srt) |
| CSA MAESTRO | Exploded Teardown | An agent system taken apart into seven layers, one threat each; a compromised library in layer 3 travelling up; 50 layer threats, 5 cross-layer, 6 steps. | [1:31](csa-maestro/csa-maestro-720p.mp4) · [srt](csa-maestro/subtitles_en.srt) |

The 1080p files are attached to the repository's
[Releases](https://github.com/gangtao/ai-security-infographics/releases/tag/framework-intro-films-2026). Each framework
page has a "Watch the explainer" button in its header, and each card on the [home page](../../index.html) has a play icon.

The ISO/IEC 42001 film uses only the clause numbers and titles of the standard and its own words; no text of the standard
is reproduced.

## How they are made

Everything is drawn in code, frame by frame, with styles of
[Lemo-Opuscar by Lemomo (LemoLab)](https://github.com/lemomo-ai/lemo-opuscar). The narration is the offline Kokoro voice
`am_michael`, timed first; the pictures follow it.

```
lib/              shared by the five films
  scripts.py        every film's narration (writes <film>/voice/lines.json)
  plan.py           times the narration (timeline.json) from the generated voice
  make_vo.py        vo.js (voice cues for the page) and subtitles_en.srt
  mix.py            voice + soft sounds + a small score, music about 10 dB under the voice, -14 LUFS
  build.sh, sheet.sh  one film (or all), and contact sheets
  timeplus-logo.png
nist-ai-rmf/      Whiteboard Explainer: engine/wb.js (the style's engine), fonts/, film.js
nist-ai-600-1/    Pictogram Motion: engine.js (the style's engine), fonts/, film.js
iso-42001/        Instruction Manual: iso.js, rig.js, poses.js, page.js (isometric engine, people, page), fonts/, film.js
google-saif/      Blueprint: draw.js + paper.js (the style's engine; stamp ink set to the accent), fonts/, film.js
mitre-atlas/      Transit Map: film.js + gl.js (the style's engine), net.js (the ATLAS network), timeline.js (the story)
csa-maestro/      Exploded Teardown: film.js (three.js scene), fonts/
each film:        index.html, voice/lines.json, timeline.json, subtitles_en.srt, poster.jpg, the 720p film
```

To rebuild, get the library and its tools (Node, ffmpeg, Python; it downloads the Kokoro voice model, three.js and the CC0
sample libraries, which are not kept here):

```bash
git clone https://github.com/lemomo-ai/lemo-opuscar ~/lemo-opuscar
cd ~/lemo-opuscar && sh plugin/skills/lemo-opuscar/scripts/setup.sh deps voice music
```

then `sh lib/build.sh <film>` here (`LIB=/path/to/lemo-opuscar` if it is elsewhere) or `sh lib/build.sh all`. To change
a script, edit `lib/scripts.py` and build: the voice and timing are redone for the films whose lines changed. Scenes are
written against the voice times (`V('v4', 0.3)`); check them with `sh lib/sheet.sh <film> 2 8 20 ...`.

## Credits and licences

- Styles and engine code: [Lemo-Opuscar](https://github.com/lemomo-ai/lemo-opuscar) by Lemomo (LemoLab): Whiteboard
  Explainer, Pictogram Motion, Instruction Manual Art, Blueprint, Transit Map and Exploded Teardown. Code under the
  [MIT License](lib/LICENSE-lemo-opuscar-MIT.txt); its docs (CC BY-NC 4.0, https://creativecommons.org/licenses/by-nc/4.0/)
  were followed under the library's permission for making one's own films, and none are copied here. Changed: the
  scripts, scenes, networks and mix are new.
- Fonts: SIL Open Font License 1.1, licence files next to each font (`<film>/fonts/`).
- Voice: Kokoro v1.0, Apache 2.0. Music samples: CC0. Full list in [CREDITS](CREDITS).
- The Timeplus logo is a trademark of Timeplus and is not licensed for reuse.
- Framework names and terms belong to their publishers: NIST, ISO/IEC, Google, MITRE, the Cloud Security Alliance. The stories
  (the chatbot team, the support-assistant attack) are illustrative.
