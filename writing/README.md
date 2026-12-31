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

## Drafting a scene with several agents

`.claude/workflows/scene.js` is a Claude Code workflow for one scene. One agent works out what everybody wants and hides. Three write separate versions. Two critics read them, one of them with only the page and no background. Each version is then revised once. It uses nine agents and changes no files. Ask for it by name, with the scene number, the facts that must survive and the user's notes. The user picks a version before anything goes into src/story.

## Commands from the project root

- `npm run writing:brief -- 2` prints the chapter card, matching witnesses, open commitments due by that chapter and source references. Add `task=booth favor=limits mic=rehearse` to narrow it. The tool infers prerequisites. Unspecified outcomes remain alternatives.
- `npm run writing:sync` rebuilds DECISIONS.md and [the evidence excerpts](continuity/EVIDENCE.md) from the playable script. Review changes before accepting a deleted option or callback. Keep editorial intent in the chapter recap and thread register.
- `npm run writing:check` validates the documents against compiled story lines and checks for stale generated output. It runs before the test suite. Build before browser tests.
- `npm run writing:brief -- 15 route=helpyumi` prints one chapter as one path sees it. Every chapter is playable.

## Updating the records

The rows in INDEX, KNOWLEDGE and PLOT_THREADS are machine-readable Markdown. Keep their column order, use one line per row and avoid vertical bars inside cells. A dash means no gate or no payoff line. Use a single option ID as a gate, such as company, which implies tea. Split independent facts into separate rows. A line that needs two answers joins them with &, such as rideyumi&company. Name only confirmed witnesses, separated by commas. Duplicate a fact at a later line when someone else learns it. The first reference uses the engine’s scene-line ID, e.g. 5-071. The order of lines in a file determines time.

Each thread has an owner in the prose, source, gate, target chapter, status and expected payoff. Use open, ongoing or resolved. A resolved thread requires a reachable payoff line. Log partial payments in the prose and keep the thread active. Record an intentional deferral in the handoff and revise its target. Future promises with no playable source yet belong in act and route files. Keep the numbered chapter cards in order and mark integrated chapters playable in sequence.

The runtime compiles every scene file in order and groups them with the episodes list in src/engine/game.ts. A finished run rests on the last line of its chapter, so a completed save continues when a later chapter is added. When adding a chapter, append its scenes and range, extend the tests and preserve existing IDs. Counts are reported per chapter. After Chapter 1 they count only the earlier answers that the chapter reacts to. The tests play through to all eight endings and check that every line can be reached. Humans still review inference, tone, chronology, identity and the actual meaning of a payoff.
