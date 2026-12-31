---
name: overhaul
description: Continue the story overhaul of Beauty and the Americans, chapter by chapter, with writing agents, checks and a commit for each chapter. Use when the user says "do the overhaul", "continue the overhaul", "keep going on the story" or "overhaul chapter N".
---

# The overhaul

Rewrite the script to match the approved outline, one chapter at a time. The user starting this skill is their go-ahead to run the `scene` workflow and to commit each finished chapter to the `overhaul` branch. It is not permission to push, merge or touch `main`.

## How far to go

- **"do the overhaul"**: start at the next chapter and stop at the end of the act, so the user can read it. Acts end at chapters 5, 13, 19 and 24.
- **A chapter or a range**: do only that.
- In Act III, write Akane's version of each chapter's route material first, and stop after Chapter 15 so the user can read it before the other four routes are written.
- If the user gave notes on finished chapters, fix those first. Put a note that applies everywhere in `writing/WRITING_RULES.md` so later sessions follow it.

## Start

1. Run `git status` and `git branch --show-current`. Be on `overhaul`. If there are changes you did not make, another agent may be working. Look at them, keep them, and ask before committing them.
2. Read `writing/CURRENT_PROGRESS.md`, `writing/OUTLINE.md`, `writing/THEMES.md` and `writing/WRITING_RULES.md`. The next chapter is the one after "Rewritten through chapter" in THEMES.
3. Run `npm run writing:check`. Fix a failure before writing anything.

## For each chapter

1. **Plan.** Run `npm run writing:brief -- N`. Read the chapter's scenes, the outline row and the THEMES rows. Decide which scene each moment goes in, which fight happens, and what it changes later. Search `src/story` for later lines that depend on what you will change, and list the facts, line IDs and wording that must survive, including phrases the tests look for.
2. **Draft.** Run the `scene` workflow with `{scene: [7, 8, 9], fixed: "...", notes: "..."}`. Use at most three scenes a run, which is nine agents, and give a later run the finished text of the earlier one. Put the scene for each moment in the notes, so two scenes don't both use it. Say which events the outline changes. For the one scene that carries the chapter, a single-scene run gives three versions. Pick the best yourself and take good lines from the others.
3. **Edit it yourself.** Agents' drafts are raw material. Keep an old line when it is better. Read the result aloud in your head and cut anything that sounds like AI, is choppy, explains a joke or a feeling, or could be said by any of the women.
4. **Put it in** `src/story/NN.txt`, using the format below.
5. **Check.** Mark the THEMES rows written with their line IDs and raise the chapter number. Run `npm run writing:sync`, read the decision changes, then `npm run writing:check` and `npm run build && npm run test:fast`, which runs every test side by side. Don't loosen a test or a word limit to get a pass. Cut words instead.
6. **Read it fresh.** Give one new agent only the finished chapter, as a player on two different paths would see it, with no outline. Ask what each woman seems to want, where it got confusing or dull, and which lines sound written by AI. If it can't tell the women apart, or states a secret as fact, fix that and check again. Do this once or twice, not until it is perfect.
7. **Update the records** AGENTS.md lists: recap, characters, timeline, knowledge, threads and handoff, citing line IDs. Name the next chapter in the handoff.
8. **Commit** the chapter to `overhaul`. Then go on to the next one.

## Script format

- `NNN Speaker|text` is speech and `NNN text` is Dave's narration. `NNN [gate] ...` shows a line only after that answer. `&` joins two gates.
- `@club Akane skeptical` sets the background, the person shown and the mood. `-` shows nobody. It applies until the next one.
- `?key` and then `+id Label` lines attach a choice to the line above them. Each option needs a line gated by that option alone, and Dave's line should match the label.
- Keep existing IDs, gates and choice keys. A new line gets an unused number in its file and may sit out of numeric order. Never add a line after the last line of a chapter, because saves depend on it.
- A new answer needs a row in the last table of `writing/routes/CHOICES.md`. The tests count the choices in Chapters 1 to 3. The user has approved the outline's new choice in Chapter 3, so update that count when you add it. Add no others there.
- Use curly quotes.

## Never

- Generate or edit art. Write a brief in `writing/ART_NEEDED.md` instead.
- Change the source DOCX.
- Leave a feud unresolved at the end of the story.
- Report a chapter as done when a check failed or was skipped.

## When you stop

Tell the user in plain words what changed in each chapter, which three scenes to read first, anything you were unsure about, and the test results. Keep it short.
