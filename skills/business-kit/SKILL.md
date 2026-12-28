---
name: business-kit
description: Make glossy toy-style Indian business explainer videos (vertical Shorts) with the Remotion kit in rohithpandith/video-kit — characters, 10 locations, bill cards, rupee counters, charts, colour cards and caption pills.
---

# business-kit

Remotion 4 kit in `rohithpandith/video-kit` (`src/kit`). Everything is drawn in React/SVG; no image assets, no copied artwork.

## Setup
```bash
# Node 20+ needed. On a fresh Devin VM: download node-v20 linux-x64 tarball, put bin/ on PATH.
npm ci
npm run typecheck
npm run render:test          # out/business-test.mp4, 20 s, 1080x1920, 30 fps
npx remotion still CastSheet out/cast.png --frame=20
npx remotion still LocationSheet out/locations.png --frame=20
npm run studio               # live preview
```

## Pieces (import from `src/kit`)
| Piece | Use |
|---|---|
| `SoftBackground` | cream→peach gradient with drifting blurred colour circles |
| `Character` + `cast.*` | `shopOwner` Mohan, `customer` Lata, `worker` Ravi, `uncle` Gupta ji, `student` Aarav, `banker` Mr. Iyer, `supplier` Kartar, `narrator` Meera. Props: `action` = idle/walk/talk/point/count/shock, `actionStart` (frame the pose starts, put it on the word), `mood`, `x`, `y` (= feet), `height`, `facing`. New people: pass your own `CharacterSpec`. |
| `Location kind=` | kirana, chai, bank, factory, warehouse, office, market, classroom, home, dhaba. `sign` overrides board text. Feet line `FLOOR_Y` = 1340. |
| `BillCard` | rows add one by one (`rowEvery` frames), total counts up, optional `stamp` ("PAID") |
| `RupeeCounter` | rolls ₹ value with Indian grouping (₹1,00,000), pops on landing |
| `BarChart` / `PieChart` | bars grow in turn with ₹ labels; pie sweeps clockwise, `explode` lifts a slice |
| `ColorCard` | full-screen key line, words pop in, `*word*` = highlight colour; themes saffron/ink/teal/plum/mango/coral |
| `CaptionPill` + `timeWords` | small white pill, 1–3 words, current word highlighted. Feed real word times from TTS/Whisper when there is narration. |
| `Shot` | `enter` cut/whip/pop/zoom, `push` slow drift, `scale` (1.3 ≈ medium shot), `focus` |
| `Walker` (demo) | slides a walking character across the floor |

`src/demo/BusinessTest.tsx` is the worked example: a list of beats `{frames, line, enter, scale, body}` played back to back.

## Directing defaults (measured, see `reference/HSxJah-b38E_study.json`)
- Shots ≈ 2 s (median 2.0, range 0.3–5). Cut on the first word of a new phrase.
- ~3 of 4 changes are hard cuts. Use `whip` (0.3 s blur) only for a jump in place or time.
- Turn-taking: speaker close-up → reaction or info card → wider shot to re-establish place. Introduce a character with a medium shot on the word that names them.
- Numbers get their own beat: bill → counter → chart, never two number graphics in one shot.
- Put a `ColorCard` on the one or two lines that carry the point (question, twist, takeaway), not on every line.
- Close-ups (`height` 900–1000, feet below frame) for reactions such as `shock`/`count`; wide sets at `scale` 1.25–1.3.
- These are starting points, not a formula: hold longer for emotion, cut faster for lists.

## Rules
- Original characters and names only; never copy another channel's characters, logo or name.
- Keep `out/` and media out of git; attach renders instead.
- Check renders: `ffprobe`, a full `ffmpeg -f null -` decode, and a contact sheet (`select='not(mod(n\,30))',tile=5x4`).
