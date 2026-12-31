# Session handoff

**Last integrated** — Chapter 24. The whole game is playable from Narita to eight endings, in 72 scenes. A complete run is about 20,000 words, or roughly two and a quarter hours at 150 words per minute. The full script is about 41,000.

**Last change** — The user’s rewrite notes, across all 72 scenes. Voices are pulled apart (see rule 3 in [WRITING_RULES.md](WRITING_RULES.md)), Akane is a tsundere, Will is louder and speaks less, and the women have quarrels of their own (PT-053 to PT-056). The pageant and the power cord joke are explained in Chapter 1. Backgrounds and portraits fade. Each place has its own music. The Gallery hides outfits until the story reaches them.

**Plain-language pass** — All 72 scenes were read for lines that sound machine-written, after the user said Scene 2 still sounded a bit AI. 262 lines changed, 246 of them narration: polished similes, clever closing sentences, objects with feelings and lines that explained the joke. No ID, gate, choice or story event changed. Akane now says the final is the day after tomorrow (61-014) and Dave’s mother calls at five in the morning Chicago time (62-002), which fixes the dates and the time difference. To undo the pass, reverse [drafts/plain-language-pass.diff](drafts/plain-language-pass.diff).

**Next target** — The user’s read of Chapter 1 with the new voices, starting at [Scene 2](../src/story/02.txt). Then the six board photographs in [ART_NEEDED.md](ART_NEEDED.md), which other agents draw. The game borrows portraits until then.

**Waiting on the user** — Scene 2 is now a broader take on Version 3 in [drafts/02.md](drafts/02.md), after the user said they prefer ridiculous parodies whose lines make sense. The user has not chosen a version by name or read this one. The scene it replaced is in [drafts/02-previous.txt](drafts/02-previous.txt). If they like it, it sets the standard for the other scenes.

**Undecided** — Whether Akane is now mean enough or too mean, whether Will still talks too much, and whether the new music suits each place. Nobody has listened to the music yet.

**Awaiting approval** — [EXPANSION_PLAN.md](EXPANSION_PLAN.md) proposes about 10,000 words per route. The user asked for the plan before committing. Do not start writing it without their answer.

**What to look at first**

- **Pacing** — Chapter 1 runs about 3,850 words, 270 more than before the rewrite because it now explains the pageant, and Chapter 2 about 2,300. Most later chapters run 450 to 900. The opening is slow by comparison and its clubroom scene is the slowest part. Either trim Chapters 1 and 2 or expand the chapters the user likes.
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

**Portrait update** — The six everyday determined poses now differ. Akane also has an angry portrait in the gallery and at 2-071, 9-047 through 9-051 and 44-021 (overrule only). Dialogue, choices and story continuity are unchanged.
