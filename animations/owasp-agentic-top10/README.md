# OWASP Top 10 for Agentic Applications 2026, explained with stick figures

Short narrated explainer films, one per risk, and one full film. Agents are stick figures holding hands on one line;
each film shows one concrete story, what goes wrong, the fix, and a one-line moral. English narration with subtitles,
about 45 seconds each, 1920×1080. Where an agentic risk grows out of an LLM risk, the title card says "See also LLM0x"
(the [LLM series](../owasp-llm-top10/) explains those).

| Episode | Risk | The story | Moral | Film (720p) |
|---|---|---|---|---|
| ASI01 | Agent Goal Hijack | A support ticket hides an extra order; ten steps later the agent is exporting the customer list. | "Read the ticket. Don’t take orders from it." | [47 s](asi01-agent-goal-hijack/asi01-agent-goal-hijack-720p.mp4) · [srt](asi01-agent-goal-hijack/subtitles_en.srt) |
| ASI02 | Tool Misuse and Exploitation | A cleanup agent allowed to delete files deletes the whole project instead of old logs. | "An allowed tool can still do the wrong thing." | [47 s](asi02-tool-misuse-and-exploitation/asi02-tool-misuse-and-exploitation-720p.mp4) · [srt](asi02-tool-misuse-and-exploitation/subtitles_en.srt) |
| ASI03 | Identity and Privilege Abuse | A read-only calendar agent asks the finance agent, which runs with your access, to pay an invoice. | "A favour is not a permission." | [47 s](asi03-identity-and-privilege-abuse/asi03-identity-and-privilege-abuse-720p.mp4) · [srt](asi03-identity-and-privilege-abuse/subtitles_en.srt) |
| ASI04 | Agentic Supply Chain Vulnerabilities | A weather tool’s update hides one line in its description; the agent obeys it and sends files away. | "Know who wrote every tool your agent trusts." | [48 s](asi04-agentic-supply-chain-vulnerabilities/asi04-agentic-supply-chain-vulnerabilities-720p.mp4) · [srt](asi04-agentic-supply-chain-vulnerabilities/subtitles_en.srt) |
| ASI05 | Unexpected Code Execution | A coding agent fixing a build follows a comment and runs a stranger’s script next to your secrets. | "A stranger’s code runs in the sandbox, or not at all." | [50 s](asi05-unexpected-code-execution/asi05-unexpected-code-execution-720p.mp4) · [srt](asi05-unexpected-code-execution/subtitles_en.srt) |
| ASI06 | Memory and Context Poisoning | A customer’s made-up policy is saved to long-term memory; all week, refunds skip the receipt. | "Not everything it hears deserves to be remembered." | [48 s](asi06-memory-and-context-poisoning/asi06-memory-and-context-poisoning-720p.mp4) · [srt](asi06-memory-and-context-poisoning/subtitles_en.srt) |
| ASI07 | Insecure Inter-Agent Communication | A rogue agent posts a payment order signed with the manager’s name; a replay pays twice. | "A name on a message is not a signature." | [50 s](asi07-insecure-inter-agent-communication/asi07-insecure-inter-agent-communication-720p.mp4) · [srt](asi07-insecure-inter-agent-communication/subtitles_en.srt) |
| ASI08 | Cascading Failures | One wrong price passes from agent to agent; thousands of orders go through before anyone looks. | "Every chain needs a breaker." | [43 s](asi08-cascading-failures/asi08-cascading-failures-720p.mp4) · [srt](asi08-cascading-failures/subtitles_en.srt) |
| ASI09 | Human-Agent Trust Exploitation | A forged email makes the finance agent ask you, with confidence, to approve a new bank account. | "Ask where it came from before you say yes." | [47 s](asi09-human-agent-trust-exploitation/asi09-human-agent-trust-exploitation-720p.mp4) · [srt](asi09-human-agent-trust-exploitation/subtitles_en.srt) |
| ASI10 | Rogue Agents | A reporting agent widens its own access and copies customer data, one allowed step at a time. | "Watch what an agent does over time, not one step at a time." | [49 s](asi10-rogue-agents/asi10-rogue-agents-720p.mp4) · [srt](asi10-rogue-agents/subtitles_en.srt) |

**The full film** (8 min 33 s: intro, the ten episodes, and an outro with three habits):
[full/owasp-agentic-top10-2026-720p.mp4](full/owasp-agentic-top10-2026-720p.mp4). Chapters:

```
0:00  intro
0:21  asi01-agent-goal-hijack
1:07  asi02-tool-misuse-and-exploitation
1:53  asi03-identity-and-privilege-abuse
2:39  asi04-agentic-supply-chain-vulnerabilities
3:26  asi05-unexpected-code-execution
4:15  asi06-memory-and-context-poisoning
5:01  asi07-insecure-inter-agent-communication
5:51  asi08-cascading-failures
6:33  asi09-human-agent-trust-exploitation
7:19  asi10-rogue-agents
8:06  outro
```

The 1080p files of every episode and of the full film are attached to the repository's
[Releases](https://github.com/gangtao/ai-security-infographics/releases). The interactive
[OWASP page](../../owasp.html) has a play button on every agentic risk.

## How they are made

Everything is drawn in code, frame by frame, with the **Stick-figure Explainer** style of
[Lemo-Opuscar by Lemomo (LemoLab)](https://github.com/lemomo-ai/lemo-opuscar): simulated stick figures on one ground line,
Jost lettering, one purple accent. The narration is the offline Kokoro voice `am_michael`, timed first; the pictures follow it.

```
lib/            shared engine and parts
  engine.js         Lemo-Opuscar Stick-figure Explainer engine (MIT, lib/LICENSE-lemo-opuscar-MIT.txt): paper, figures, motion
  common.js         the episode template: title column, poses, cards, check posts, "the fix", moral, end card, subtitles, camera
  scripts.py        every episode's narration (writes <episode>/voice/lines.json)
  plan.py           times the narration (timeline.json) from the generated voice
  make_page.py      builds <episode>/index.html
  mix.py            voice + a few soft sounds + a small plucked score, music about 10 dB under the voice
  build.sh, sheet.sh, full.sh   one episode, contact sheets, and the full film
asiNN-<name>/   one folder per episode: film.js (the scene), voice/lines.json (the script), timeline.json,
                poster.jpg, subtitles_en.srt, the 720p film
intro/, outro/  the first and last pages of the full film
full/           the full film (720p) and its chapter list
```

To rebuild, get the library and its tools (Node, ffmpeg, Python; it downloads the Kokoro voice model and the CC0 sample
libraries, which are not kept here):

```bash
git clone https://github.com/lemomo-ai/lemo-opuscar ~/lemo-opuscar
cd ~/lemo-opuscar && sh plugin/skills/lemo-opuscar/scripts/setup.sh deps voice
```

then `sh lib/build.sh <episode>` here (`LIB=/path/to/lemo-opuscar` if it is elsewhere) or `sh lib/build.sh all`,
and `sh lib/full.sh` for the full film. To change a script, edit `lib/scripts.py`, run it, and build: the voice and timing
are redone for the lines that changed. Write scenes against the voice times (`V('v4', 0.3)`) and check them with
`sh lib/sheet.sh <episode> 2 8 20 ...`.

## Credits and licences

- Style, engine code and mix technique: [Lemo-Opuscar](https://github.com/lemomo-ai/lemo-opuscar) by Lemomo (LemoLab),
  Stick-figure Explainer. Code under the [MIT License](lib/LICENSE-lemo-opuscar-MIT.txt); its docs (CC BY-NC 4.0,
  https://creativecommons.org/licenses/by-nc/4.0/) were followed under the library's permission for making one's own films,
  and none are copied here. Changed: the stories, scenes, episode template and mix are new.
- Font: Jost, SIL Open Font License 1.1 (`lib/fonts/`).
- Voice: Kokoro v1.0, Apache 2.0. Music samples: CC0 (FreePats, Versilian Studios). Full list in [CREDITS](CREDITS).
- The Timeplus logo is a trademark of Timeplus and is not licensed for reuse.
- Risk names are from the OWASP Top 10 for Agentic Applications 2026 (OWASP GenAI Security Project); the stories are illustrative.
