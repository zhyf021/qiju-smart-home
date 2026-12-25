# Codex Evidence Pack — Qiju Smart Home Control Center

Project built with OpenAI Codex for the GeeksforGeeks × OpenAI
"Build with Codex" workshop (25 Dec 2026).

- Live demo: https://zhyf021.github.io/qiju-smart-home/
- Repository: https://github.com/zhyf021/qiju-smart-home

## How it was built with Codex

The project was built in three Codex sessions on 25 Dec 2026,
each driven by a written prompt and verified before the next stage.

### Stage 1 — Floor plan and device control (~36 min)
Prompt summary: build a smart-home control center with an illustrated
four-room floor plan (living room, bedroom, kitchen, study), 16 tappable
devices (lights with brightness/color temperature, air conditioners,
curtains, robot vacuums), and light/shadow that reacts to device state.
Output: `index.html`, `style.css`, `app.js`, `assets/`, `README.md`.
Codex self-tested the page in a browser, including offline use.

### Stage 2 — Scenes and Chinese commands (~30 min)
Prompt summary: add whole-home scenes (Arrive Home, Movie, Sleep, Away)
with smooth transitions, plus a Chinese command box that parses
instructions such as "把卧室空调开到 24 度" (set the bedroom AC to
24 degrees) and "开启观影模式" (start movie mode) locally in the browser,
with text feedback after each command. All assets embedded into a single
`index.html` that runs offline by double-clicking.

### Stage 3 — Energy panel and polish (~34 min)
Prompt summary: add a real-time energy panel charting power over the
last 60 seconds with a per-device consumption ranking, then polish
layout and verify with browser screenshots.

### Stage 4 — Submission hardening (26 Dec 2026)
Codex added `AGENTS.md`, an automated test suite under `tests/`
(22 tests covering Chinese command parsing, scene behavior, device
control, energy calculation, and offline single-file integrity),
and updated the README with run/test instructions.

## Verification

- Automated tests: `node --test tests/*.test.js` — 22 passed, 0 failed.
- Live demo checked reachable (HTTP 200) on GitHub Pages.
- `index.html` runs fully offline with no dependencies and no server;
  all device behavior is simulated locally, no real devices involved.

## Tech stack

Vanilla HTML, CSS, JavaScript (no dependencies), GitHub Pages.
