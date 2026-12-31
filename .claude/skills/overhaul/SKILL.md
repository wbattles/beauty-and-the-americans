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
4. **Plan the whole act before writing any of it.** If `writing/SCENE_PLAN.md` has no section for this act, write one: a few lines for each scene saying what happens, who fights, which moment goes there, what it sets up and which later scene uses it. Follow every thread in THEMES from start to finish through the plan, on each route, and check it against the acts before and after. Where two chapters don't fit together, fix the plan, not the prose. Plan from the outline, not from old scenes that are about to change.

## For each chapter

1. **Plan.** Run `npm run writing:brief -- N`. It prints each thread's last moment, this one and the next. Read the chapter's scenes, its section of the scene plan, the outline row and the THEMES rows. Decide which scene each moment goes in, which fight happens, and what it changes later. Search `src/story` for later lines that depend on what you will change, and list the facts, line IDs and wording that must survive, including phrases the tests look for.
2. **Draft.** Run the `scene` workflow with `{scene: [7, 8, 9], fixed: "...", notes: "..."}`. Use at most three scenes a run, which is nine agents, and give a later run the finished text of the earlier one. Put the scene for each moment in the notes, so two scenes don't both use it. Say which events the outline changes. For the one scene that carries the chapter, a single-scene run gives three versions. Pick the best yourself and take good lines from the others.
3. **Edit it yourself.** Agents' drafts are raw material. Keep an old line when it is better. Read the result aloud in your head and cut anything that sounds like AI, is choppy, explains a joke or a feeling, or could be said by any of the women.
4. **Put it in** `src/story/NN.txt`, using the format below.
5. **Check.** Mark the THEMES rows written with their line IDs and raise the chapter number. Run `npm run writing:sync`, read the decision changes, then `npm run build && npm run test:fast`, which runs every test side by side. Don't loosen a test or a word limit to get a pass. Cut words instead.
6. **Have it read.** This is required. `npm run writing:check` fails until it is done, and any later edit to the chapter means reading it again.
   - Start one new agent as a first-time player. It reads every finished chapter from Chapter 1 through this one, in order, and nothing else: no outline, notes or later scenes. Past Chapter 5, give it a recap of the earlier acts written only from what the player saw, and have it read the current act in full.
   - It says what each woman seems to want and hide, what it expects to come back, what contradicts what, where it was bored and which lines sound written by AI, quoting each one.
   - Read the chapter yourself too, beside the previous one. Compare what the reader understood with the THEMES threads. If the reader missed a moment, forgot it or guessed a secret, the page is wrong, not the reader. Fix it and have the changed part read again.
   - Fill in `writing/READ_LOG.md`: what the reader found, and for each thread the exact words the player sees and what the player now thinks. Mark a thread `unclear` if it is. Never write a row without reading, and never copy a chapter's code just to make the check pass.
7. **Update the records** AGENTS.md lists: recap, characters, timeline, knowledge, threads and handoff, citing line IDs. Name the next chapter in the handoff.
8. **Look both ways.** If this chapter changed a fact, a promise or an object, reread the finished chapters that mention it and fix them now. List any later, not yet rewritten scene it contradicts in the handoff under "To fix when we get there", and clear the entries this chapter dealt with. Update the scene plan if the chapter came out differently. An edited chapter has to be read again.
9. **Commit**, only once `npm run writing:check` passes. Commit the chapter to `overhaul`. Then go on to the next one.

## Before stopping for the user

Read every finished chapter in order, not only the new ones, on at least two routes. Take each thread and quote what the player sees at every step. Fix any step that is missing, repeated, contradicted or too vague to remember, then run the checks and commit. For a long read, give each agent a few threads across all the chapters, not a few chapters each, so somebody follows every thread from end to end.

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

Tell the user in plain words what changed in each chapter, which three scenes to read first, where each plot thread stands, anything you were unsure about, and the test results. Keep it short.
