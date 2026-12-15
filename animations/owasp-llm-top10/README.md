# OWASP Top 10 for LLM Applications 2026, explained in sketchnotes

Short narrated explainer films, one per risk. Each one draws a single sketchnote page: a concrete everyday example,
what goes wrong, the fix, and a one-line moral. English narration with subtitles, about 40 seconds each, 1920×1080.

| Episode | Risk | Film (720p) | Subtitles |
|---|---|---|---|
| LLM01 | Prompt Injection | [mp4](llm01-prompt-injection/llm01-prompt-injection-720p.mp4) | [srt](llm01-prompt-injection/subtitles_en.srt) |

More episodes (LLM02–LLM10) and a full film are on the way. The 1080p files are attached to the repository's Releases.

## How they are made

Everything is drawn in code, frame by frame, with the **Sketchnote** style of
[Lemo-Opuscar by Lemomo (LemoLab)](https://github.com/lemomo-ai/lemo-opuscar): fineliner, grey marker, one yellow,
Kalam and Patrick Hand lettering written stroke by stroke. The narration is the offline Kokoro voice `am_michael`.

```
lib/            shared engine and parts
  base_index.html   Lemo-Opuscar Sketchnote engine (MIT, lib/LICENSE-lemo-opuscar-MIT.txt); make_page.py copies lines of it into each page
  parts.js          the drawings (person, assistant, web page, ...) and the Timeplus sticker
  common.js         the episode template: voice-first timing, header, "the fix" box, moral, camera
  make_page.py      builds <episode>/index.html
  plan.py           times the narration (timeline.json) from the generated voice
  mix_ep.py         voice + pen sounds + a small plucked score, music ducked under the voice
llmNN-<name>/   one folder per episode: film.js (the page and the camera), voice/lines.json (the script),
                timeline.json, TREATMENT.md (LLM01), poster.jpg, subtitles_en.srt, the 720p film
build.sh        sh build.sh llm01-prompt-injection    (or: sh build.sh all)
```

To rebuild, get the library and its tools (Node, ffmpeg, Python; it downloads the Kokoro voice model and the CC0 sample
libraries, which are not kept here):

```bash
git clone https://github.com/lemomo-ai/lemo-opuscar ~/lemo-opuscar
cd ~/lemo-opuscar && sh plugin/skills/lemo-opuscar/scripts/setup.sh deps voice
```

then `sh build.sh <episode>` here (`LIB=/path/to/lemo-opuscar` if it is elsewhere).

## Credits and licences

- Style, engine code and mix technique: [Lemo-Opuscar](https://github.com/lemomo-ai/lemo-opuscar) by Lemomo (LemoLab).
  Code under the [MIT License](lib/LICENSE-lemo-opuscar-MIT.txt); its docs (CC BY-NC 4.0,
  https://creativecommons.org/licenses/by-nc/4.0/) were followed under the library's permission for making one's own films,
  and none are copied here. Changed: the drawings, stories, episode template and mix are new.
- Fonts: Kalam, Patrick Hand, Inter, SIL Open Font License 1.1 (`lib/fonts/`).
- Voice: Kokoro v1.0, Apache 2.0. Music samples: CC0 (FreePats, Versilian Studios). Full list in [CREDITS](CREDITS).
- The Timeplus logo is a trademark of Timeplus and is not licensed for reuse.
- Risk names are from the OWASP Top 10 for LLM Applications 2026 (OWASP GenAI Security Project); the stories are illustrative.
