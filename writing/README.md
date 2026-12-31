# Writers’ room

Start with [CURRENT_PROGRESS](CURRENT_PROGRESS.md). [STORY_BIBLE](STORY_BIBLE.md) defines the setting and source hierarchy. [WRITING_RULES](WRITING_RULES.md) covers voice, choices and review. The seven files in characters give the cast’s voices and boundaries.

| Question | Record |
| --- | --- |
| Where did we stop? | [Latest playable chapter](chapters/02.md) and [handoff](CURRENT_PROGRESS.md) |
| What happens when? | [Timeline](TIMELINE.md) and [24 chapter map](chapters/INDEX.md) |
| Which choices exist? | [Generated decision ledger](DECISIONS.md) |
| Who knows this? | [Knowledge by witness and flag](continuity/KNOWLEDGE.md) |
| What do we still owe the player? | [Thread register](PLOT_THREADS.md) |
| How does dialogue change the story? | [Bonds, turning points and every answer’s payoff](routes/CHOICES.md) |
| What changes by route? | [Route and ending rules](routes/README.md) |
| How do real campus pageants work? | [Research and liberties](RESEARCH.md) |
| How do I start a scene? | [Scene worksheet](chapters/TEMPLATE.md) |

## Doing the overhaul

Say “do the overhaul” in a new Claude Code session, or type `/overhaul`. It carries on from the last finished chapter, commits each one and keeps going to the end of the story, reading everything again after each act. Decisions the user may want to change go in `OVERHAUL_REPORT.md`. `/overhaul chapter 3` does one chapter. The steps are in [the skill](../.claude/skills/overhaul/SKILL.md).

## Drafting a scene with several agents

`.claude/workflows/scene.js` is a Claude Code workflow that rewrites or adds to scenes. It changes no files, and the user approves the result before anything goes into src/story.

- `/scene 45 make the fight funnier` gives three versions of one scene. One agent works out what everybody wants and hides, three write, two criticize and three revise. Nine agents.
- `/scene chapter 14 more yelling` or `/scene 46-48` gives one version of each scene, written, criticized and revised. Three agents a scene.
- To add material, say so in the notes, as in `/scene 47 add a trip to the bridge after 47-017, Akane's route only`.

## Keeping the themes

[THEMES.md](THEMES.md) lists every moment the approved [outline](OUTLINE.md) needs, by chapter and woman. After rewriting a chapter, raise its “Rewritten through chapter” number and give the line IDs for that chapter’s rows. `npm run writing:check` then fails if a moment is missing or in the wrong chapter, if one of the women goes too long without a moment, or if a secret is said too early. It also follows each thread in the Threads table from its first moment to its payoff. [READ_LOG.md](READ_LOG.md) records that each finished chapter was read after its last change. The check fails until it has been, and until a reader has quoted every thread and found it clear. It cannot tell whether a moment is any good. The user reads each chapter for that.

## Commands from the project root

`npm run writing:play -- Yumi 1 24` prints one player’s whole route as they would see it. Add `lose` for a Dave who stops trying, or answer names such as `packs boarding` to pick those.

- `npm run writing:brief -- 2` prints the chapter card, matching witnesses, open commitments due by that chapter and source references. Add `task=booth favor=limits mic=rehearse` to narrow it. The tool infers prerequisites. Unspecified outcomes remain alternatives.
- `npm run writing:sync` rebuilds DECISIONS.md and [the evidence excerpts](continuity/EVIDENCE.md) from the playable script. Review changes before accepting a deleted option or callback. Keep editorial intent in the chapter recap and thread register.
- `npm run writing:check` validates the documents against compiled story lines and checks for stale generated output. It runs before the test suite. Build before browser tests.
- `npm run writing:brief -- 15 route=helpyumi` prints one chapter as one path sees it. Every chapter is playable.

## Updating the records

The rows in INDEX, KNOWLEDGE and PLOT_THREADS are machine-readable Markdown. Keep their column order, use one line per row and avoid vertical bars inside cells. A dash means no gate or no payoff line. Use a single option ID as a gate, such as company, which implies tea. Split independent facts into separate rows. A line that needs two answers joins them with &, such as rideyumi&company. Name only confirmed witnesses, separated by commas. Duplicate a fact at a later line when someone else learns it. The first reference uses the engine’s scene-line ID, e.g. 5-071. The order of lines in a file determines time.

Each thread has an owner in the prose, source, gate, target chapter, status and expected payoff. Use open, ongoing or resolved. A resolved thread requires a reachable payoff line. Log partial payments in the prose and keep the thread active. Record an intentional deferral in the handoff and revise its target. Future promises with no playable source yet belong in act and route files. Keep the numbered chapter cards in order and mark integrated chapters playable in sequence.

The runtime compiles every scene file in order and groups them with the episodes list in src/engine/game.ts. A finished run rests on the last line of its chapter, so a completed save continues when a later chapter is added. When adding a chapter, append its scenes and range, extend the tests and preserve existing IDs. Counts are reported per chapter. After Chapter 1 they count only the earlier answers that the chapter reacts to. The tests play through to all eight endings and check that every line can be reached. Humans still review inference, tone, chronology, identity and the actual meaning of a payoff.
