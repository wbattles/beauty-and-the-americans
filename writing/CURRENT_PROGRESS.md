# Session handoff

**Last integrated** — Chapter 24. The whole game is playable from Narita to eight endings, in 72 scenes. A complete run is about 20,000 words, or roughly two and a quarter hours at 150 words per minute. The full script is about 41,000.

**Next target** — The user’s edit. They asked to build all five routes and then see whether anything drags, with Hikari the first candidate for cutting. Nothing has been read by anybody but its author.

**Awaiting approval** — [EXPANSION_PLAN.md](EXPANSION_PLAN.md) proposes about 10,000 words per route. The user asked for the plan before committing. Do not start writing it without their answer.

**What to look at first**

- **Pacing** — Chapter 1 runs about 3,500 words and Chapter 2 about 2,200. Most later chapters run 450 to 850. The opening is slow by comparison and its clubroom scene is the slowest part. Either trim Chapters 1 and 2 or expand the chapters the user likes.
- **Cutting Hikari** — Her route lines are gated by withhikari, darkhikari, afterhikari, helphikari, hikariclose, hikariwin and hikarifell. She also speaks in many shared scenes and stands in the contest, so she can lose her route and stay as a rival and friend.
- **Balance** — Thresholds come from simulated runs, not from players.

**Settled decisions**

- All five candidates are romantic routes. Dave helps one win and gets with her. Akane’s is the main ending.
- Will has no romance. He is the friend on every route.
- The best friend is Will. He was called Jacob until the user renamed him.
- The protagonist is Dave. The source DOCX stays unchanged.
- Pageant research and the liberties taken are in [RESEARCH.md](RESEARCH.md).

**Left open on purpose** — Who filed the second report. Who posted the first clip. Who drew Angry-chan. The names of the chair, producer, photographer, curator and the boy with the armband. Who called “Two steps” at the watermelon. Any surname for the Americans.

**Integration boundary** — Scenes are grouped by episodes in src/engine/game.ts. A finished chapter rests on its last line, so do not add lines after the last line of a chapter once anybody has saves there. A gate can join two answers with &. Gates that follow from several answers, such as yumiwin or notakane, are listed in derived in the same file. A line reading !end followed by an ending name closes the game.

**Distribution** — The user wants the game to be downloadable. The Electron app is in desktop/ and described in [README](../README.md). The app still needs an icon. All delivered art is in the game. Will’s beach shirt has flowers on it (38-011) and the photographer adds the fireworks later (41-008), both to match the pictures.

**Outstanding before public distribution** — Timed blind read, physical-device checks and an asset permissions review.

**Art** — The user has other agents making the art. Do not generate any. Keep [ART_NEEDED.md](ART_NEEDED.md) current when a scene needs a new place, outfit or picture.
