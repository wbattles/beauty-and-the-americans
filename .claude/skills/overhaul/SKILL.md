---
name: overhaul
description: Continue the story overhaul of Beauty and the Americans, chapter by chapter, with writing agents, checks and a commit for each chapter. Use when the user says "do the overhaul", "continue the overhaul", "keep going on the story" or "overhaul chapter N".
---

# The overhaul

Rewrite the script to match the approved outline, one chapter at a time. The user starting this skill is their go-ahead to run the `scene` workflow and to commit each finished chapter to the `overhaul` branch. It is not permission to push, merge or touch `main`.

## How far to go

- **"do the overhaul"**: write everything that is left, through Chapter 24 and the final read. The user has said they only want to come in at the very end. Don't stop to show them a plan, a chapter or an act, and don't end your turn between chapters. The next chapter starts as soon as the last one is committed.
- **A chapter or a range**: do only that.
- **It will take more than one session's memory.** Everything needed to carry on is in the files and the commits, so keep the handoff exact after every chapter. "do the overhaul" in a new session picks up at the next chapter.
- If the user gave notes on finished chapters, fix those first. Put a note that applies everywhere in `writing/WRITING_RULES.md` so later sessions follow it.

## Deciding without the user

- Make story decisions yourself, from the outline, the user's recorded preferences and what the readers say. Write each one the user might have made differently in `writing/OVERHAUL_REPORT.md`, in a line or two, with the scene and how to change it.
- The five reasons for winning, Akane as the main girl, all five routes, all eight endings and every feud being fixed are settled. Don't change them.
- If a chapter still fails its checks or its reader after three honest tries, go back to the simplest version that passes, say so in the report and carry on. Never fake a log row, loosen a check or skip a test to keep moving.
- Stop early only if you can't go on without the user: work in the tree that isn't yours and clashes with this, damage you can't undo, or a tool that is refused. Save what is finished first.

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
   - Start one new agent as a first-time player. Have it run `npm run writing:play -- Akane 1 N`, which prints exactly what one player sees, and read all of it in order and nothing else: no scene files, outline, notes or later chapters. Change the woman from chapter to chapter so every route gets read. Once Dave has chosen in Chapter 13, each chapter needs a reader on every route, and those can run at the same time.
   - It says what each woman seems to want and hide, what it expects to come back, what contradicts what, where it was bored and which lines sound written by AI, quoting each one.
   - Read the chapter yourself too, beside the previous one. Compare what the reader understood with the THEMES threads. If the reader missed a moment, forgot it or guessed a secret, the page is wrong, not the reader. Fix it and have the changed part read again.
   - Fill in `writing/READ_LOG.md`: what the reader found, and for each thread the exact words the player sees and what the player now thinks. Mark a thread `unclear` if it is. Never write a row without reading, and never copy a chapter's code just to make the check pass.
7. **Write down the art.** The user makes the pictures later, from `writing/ART_NEEDED.md` alone. Go through the finished chapter for anything the player should see and can't: a new person, place, outfit, expression or object, and one story picture for a moment big enough to earn it. Add a row for each under "New art for the rewrite", with a prompt that works pasted into an image generator by somebody who hasn't read the story: who, age, clothes, expression, setting, light, framing and size. Reuse the same description of a person every time. Also look at the pictures the chapter already uses, and ask for a redraw, under a new file name, of any that no longer match. Then add the chapter to "Chapters looked at", even if it needs nothing. The scene must play properly without the picture: use an existing background and `-` for a person with no portrait. Don't ask for art a line of narration covers.
8. **Update the records** AGENTS.md lists: recap, characters, timeline, knowledge, threads and handoff, citing line IDs. Name the next chapter in the handoff.
9. **Look both ways.** If this chapter changed a fact, a promise or an object, reread the finished chapters that mention it and fix them now. List any later, not yet rewritten scene it contradicts in the handoff under "To fix when we get there", and clear the entries this chapter dealt with. Update the scene plan if the chapter came out differently. An edited chapter has to be read again.
10. **Commit**, only once `npm run writing:check` passes. Commit the chapter to `overhaul`. Then go on to the next one.

## At the end of each act

After Chapters 5, 13, 19 and 24, before starting the next act, read every finished chapter in order, not only the new ones, on at least two routes with `npm run writing:play`. Take each thread and quote what the player sees at every step. Fix any step that is missing, repeated, contradicted or too vague to remember, then run the checks, commit and put a tag on it, such as `overhaul-act-1`, so any act can be gone back to. For a long read, give each agent a few threads across all the chapters, not a few chapters each, so somebody follows every thread from end to end.

Also look for what builds up slowly: a joke used too often, women who have started to sound alike, a chapter much shorter than its neighbors, conflict that has gone polite. Compare the newest chapters with Chapter 1 and rewrite what has slipped.

In Act III, write Akane's version of each route chapter first. Have Chapters 14 to 16 read on her route, fix what the reader finds, and then write the other four to that standard. No route may be a copy of hers with the names changed.

## The final read

When Chapter 24 is done:

1. Five new readers each play one woman's route from Chapter 1 to her ending. A sixth reads the endings where Dave loses, by adding `lose`, `overrule overruleagain` or `packs boarding` to the command. They read only what `npm run writing:play -- Yumi 1 24` prints.
2. Fix everything serious. Read the changed chapters again.
3. Clear "To fix when we get there" in the handoff. Every row in THEMES is written and every thread is clear.
4. Run `npm run writing:check`, `npm run build` and `npm run test:fast`, and commit.
5. Finish `writing/OVERHAUL_REPORT.md`: what changed in each chapter, decisions for the user to check, what the readers still didn't like, and the art list. Before that, read the art list from top to bottom: merge doubles, drop requests for scenes that changed, put it in order of importance and check that descriptions of the same person match.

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

## When you finish

Tell the user in plain words that it is ready to play, how to start it, the decisions they may want to change, what the readers still didn't like, the test results and what art is missing. If you had to stop early, say which chapter is next and why. Keep it short.
