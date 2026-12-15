# OWASP Top 10 for LLM Applications 2026, explained in sketchnotes

Short narrated explainer films, one per risk, and one full film. Each one draws a single sketchnote page: a concrete everyday example,
what goes wrong, the fix, and a one-line moral. English narration with subtitles, about 40 seconds each, 1920×1080.

| Episode | Risk | The story | Moral | Film (720p) |
|---|---|---|---|---|
| LLM01 | Prompt Injection | A web page hides an order; the assistant summarizing it obeys and mails your files away. | "A note is information, never a boss." | [40 s](llm01-prompt-injection/llm01-prompt-injection-720p.mp4) · [srt](llm01-prompt-injection/subtitles_en.srt) |
| LLM02 | Sensitive Information Disclosure | Asked about pay, the company assistant searches every file it can reach, including HR's salary list. | "If you can't open a file, your AI shouldn't either." | [43 s](llm02-sensitive-information-disclosure/llm02-sensitive-information-disclosure-720p.mp4) · [srt](llm02-sensitive-information-disclosure/subtitles_en.srt) |
| LLM03 | Excessive Agency | An inbox helper that only needed to read and sort can also delete, so a year of email goes. | "Hand over one key, not the whole ring." | [39 s](llm03-excessive-agency/llm03-excessive-agency-720p.mp4) · [srt](llm03-excessive-agency/subtitles_en.srt) |
| LLM04 | Supply Chain | Generated code imports a package name the AI made up; an attacker published it first. | "Know where every part came from." | [42 s](llm04-supply-chain/llm04-supply-chain-720p.mp4) · [srt](llm04-supply-chain/subtitles_en.srt) |
| LLM05 | Data and Model Poisoning | A planted page in the help bot's library sends you to a fake login page. | "An AI is only as good as what it learned." | [40 s](llm05-data-and-model-poisoning/llm05-data-and-model-poisoning-720p.mp4) · [srt](llm05-data-and-model-poisoning/subtitles_en.srt) |
| LLM06 | Unbounded Consumption | An agent retries a failing tool all night; one request uses up the month's budget. | "Every loop needs a way out." | [39 s](llm06-unbounded-consumption/llm06-unbounded-consumption-720p.mp4) · [srt](llm06-unbounded-consumption/subtitles_en.srt) |
| LLM07 | Misinformation | A lawyer's AI cites court cases that don't exist, and sounds just as sure. | "Confident is not the same as correct." | [41 s](llm07-misinformation/llm07-misinformation-720p.mp4) · [srt](llm07-misinformation/subtitles_en.srt) |
| LLM08 | Hidden Context Exposure | A user asks the chatbot to repeat its instructions; out come an internal address and a key. | "Assume anything the AI can see, users can see too." | [45 s](llm08-hidden-context-exposure/llm08-hidden-context-exposure-720p.mp4) · [srt](llm08-hidden-context-exposure/subtitles_en.srt) |
| LLM09 | Vector and Embedding Weaknesses | Two companies share one search index; your question lands next to their contract. | "Close in meaning is not permission to see." | [42 s](llm09-vector-and-embedding-weaknesses/llm09-vector-and-embedding-weaknesses-720p.mp4) · [srt](llm09-vector-and-embedding-weaknesses/subtitles_en.srt) |
| LLM10 | Improper Output Handling | An app runs the SQL its AI writes; a tricky question becomes a delete. | "Read it before you run it." | [43 s](llm10-improper-output-handling/llm10-improper-output-handling-720p.mp4) · [srt](llm10-improper-output-handling/subtitles_en.srt) |

**The full film** (7 min 21 s: intro, the ten episodes, and an outro with three habits):
[full/owasp-llm-top10-2026-720p.mp4](full/owasp-llm-top10-2026-720p.mp4). Chapters:

```
0:00  intro
0:16  llm01-prompt-injection
0:54  llm02-sensitive-information-disclosure
1:37  llm03-excessive-agency
2:14  llm04-supply-chain
2:55  llm05-data-and-model-poisoning
3:34  llm06-unbounded-consumption
4:11  llm07-misinformation
4:51  llm08-hidden-context-exposure
5:35  llm09-vector-and-embedding-weaknesses
6:15  llm10-improper-output-handling
6:57  outro
```

The 1080p files of every episode and of the full film are attached to the repository's
[Releases](https://github.com/gangtao/ai-security-infographics/releases). The interactive
[OWASP page](../../owasp.html) has a play button on every LLM risk.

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
  parts2.js         more drawings (documents, keys, parcels, receipts, index clouds, ...)
  plan.py           times the narration (timeline.json) from the generated voice
  mix_ep.py         voice + pen sounds + a small plucked score, music ducked under the voice
  sheet.sh, remix.sh, full.sh   contact sheets, sound-only rebuilds, and the full film
llmNN-<name>/   one folder per episode: film.js (the page and the camera), voice/lines.json (the script),
                timeline.json, TREATMENT.md (LLM01), poster.jpg, subtitles_en.srt, the 720p film
intro/, outro/  the first and last pages of the full film
full/           the full film (720p) and its chapter list
build.sh        sh build.sh llm01-prompt-injection    (or: sh build.sh all)
```

To rebuild, get the library and its tools (Node, ffmpeg, Python; it downloads the Kokoro voice model and the CC0 sample
libraries, which are not kept here):

```bash
git clone https://github.com/lemomo-ai/lemo-opuscar ~/lemo-opuscar
cd ~/lemo-opuscar && sh plugin/skills/lemo-opuscar/scripts/setup.sh deps voice
```

then `sh build.sh <episode>` here (`LIB=/path/to/lemo-opuscar` if it is elsewhere), `sh build.sh all`,
and `sh lib/full.sh` for the full film. A new episode: write `voice/lines.json`, run `tts.py` and `python3 lib/plan.py <episode>`,
then write `film.js` against the voice times (`V('v4', 0.3)`), check it with `sh lib/sheet.sh <episode> 2 8 20 ...`, and build.

## Credits and licences

- Style, engine code and mix technique: [Lemo-Opuscar](https://github.com/lemomo-ai/lemo-opuscar) by Lemomo (LemoLab).
  Code under the [MIT License](lib/LICENSE-lemo-opuscar-MIT.txt); its docs (CC BY-NC 4.0,
  https://creativecommons.org/licenses/by-nc/4.0/) were followed under the library's permission for making one's own films,
  and none are copied here. Changed: the drawings, stories, episode template and mix are new.
- Fonts: Kalam, Patrick Hand, Inter, SIL Open Font License 1.1 (`lib/fonts/`).
- Voice: Kokoro v1.0, Apache 2.0. Music samples: CC0 (FreePats, Versilian Studios). Full list in [CREDITS](CREDITS).
- The Timeplus logo is a trademark of Timeplus and is not licensed for reuse.
- Risk names are from the OWASP Top 10 for LLM Applications 2026 (OWASP GenAI Security Project); the stories are illustrative.
