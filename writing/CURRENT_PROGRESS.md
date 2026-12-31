# Session handoff

**Last integrated** — Chapter 24. The whole game is playable from Narita to eight endings, in 72 scenes. A complete run is about 45,000 words, or roughly five hours at 150 words per minute. The full script is about 85,000.

**Last change** — The overhaul. All 24 chapters are rewritten, read by first-time players on every route and committed one act at a time on the `overhaul` branch, with a tag after each act. What changed and what to check is in [OVERHAUL_REPORT.md](OVERHAUL_REPORT.md). The version before it is commit fd0c596.

**Plain-language pass** — All 72 scenes were read for lines that sound machine-written, after the user said Scene 2 still sounded a bit AI. 262 lines changed, 246 of them narration: polished similes, clever closing sentences, objects with feelings and lines that explained the joke. No ID, gate, choice or story event changed. Akane now says the final is the day after tomorrow (61-014) and Dave’s mother calls at five in the morning Chicago time (62-002), which fixes the dates and the time difference. To undo the pass, reverse [drafts/plain-language-pass.diff](drafts/plain-language-pass.diff).

**Overhaul so far** — Chapters 1 to 24 are rewritten and read. The plan for Acts I and II is in [SCENE_PLAN.md](SCENE_PLAN.md). Decisions the user may want to change are in [OVERHAUL_REPORT.md](OVERHAUL_REPORT.md).

**Next target** — Nothing is left to write. The overhaul is finished through Chapter 24 and the final read is done. Wait for the user’s notes, which start with the decisions in [OVERHAUL_REPORT.md](OVERHAUL_REPORT.md).

**To fix when we get there**

Nothing. The last entries were cleared in the final read.


**Undecided** — Whether the new fights are funny enough and broad enough, whether Rina’s “You were boring” (45-064) is the right size of hurt, and whether the music suits each place. Nobody has listened to the music yet.

**What to look at first**

- **Pacing** — Chapter 1 runs up to about 4,000 words and Chapters 2 to 13 mostly 1,500 to 3,000. Chapters 16 and 19 to 24 run 700 to 2,000. Readers found Chapters 16 and 17 the slowest.
- **Cutting Hikari** — Her route lines are gated by withhikari, darkhikari, afterhikari, helphikari, hikariclose, hikariwin and hikarifell. She also speaks in many shared scenes and stands in the contest, so she can lose her route and stay as a rival and friend.
- **Balance** — Thresholds come from simulated runs, not from players.

**Settled decisions**

- All five candidates are romantic routes. Dave helps one win and gets with her. Akane’s is the main ending.
- Will has no romance. He is the friend on every route.
- The best friend is Will. He was called Jacob until the user renamed him.
- The protagonist is Dave. The source DOCX stays unchanged.
- Pageant research and the liberties taken are in [RESEARCH.md](RESEARCH.md).

**Left open on purpose** — Who posted the first clip. Who drew Angry-chan. The names of the chair, producer, photographer, curator and the boy with the armband. Who called “Two steps” at the watermelon. Any surname for the Americans.

**Integration boundary** — Scenes are grouped by episodes in src/engine/game.ts. A finished chapter rests on its last line, so do not add lines after the last line of a chapter once anybody has saves there. A gate can join two answers with &. Gates that follow from several answers, such as yumiwin or notakane, are listed in derived in the same file. A line reading !end followed by an ending name closes the game.

**Distribution** — The user wants the game to be downloadable. The Electron app is in desktop/ and described in [README](../README.md). The app still needs an icon. All delivered art is in the game. Will’s beach shirt has flowers on it (38-011) and the photographer adds the fireworks later (41-008), both to match the pictures.

**Outstanding before public distribution** — Timed blind read, physical-device checks and an asset permissions review.

**Art** — The user has other agents making the art. Do not generate any. Keep [ART_NEEDED.md](ART_NEEDED.md) current when a scene needs a new place, outfit or picture.

**Portrait update** — The six everyday determined poses now differ. Akane also has an angry portrait in the gallery and at 2-071, 9-047 through 9-051 and 44-021 (overrule only). Dialogue, choices and story continuity are unchanged.
