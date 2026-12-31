# Working on Beauty and the Americans

For story, character, route or continuity work, start with [the handoff](writing/CURRENT_PROGRESS.md), [story bible](writing/STORY_BIBLE.md) and [writing rules](writing/WRITING_RULES.md). Current user instructions take priority. Treat the checked-in records as the handoff between sessions. Never rely on remembered chat for a story fact.

1. Identify the requested chapter. Run `npm run writing:brief -- 2` with its number. For a specific path append space-separated flags such as `task=tea shift=company mic=first`. An omitted flag is unknown. Read the relevant act, chapter, route and cast files, earlier scene ending, timeline and the matching knowledge rows. Check the original scene for exact wording.
2. Distinguish released events, conditional events, proposed beats and open questions. If sources disagree, preserve player-visible facts, note the conflict in the handoff and resolve it explicitly before depending on it. Never silently convert an outline into a past event. Keep the source DOCX unchanged.
3. Write one scene at a time. Identify the starting state, who witnessed what, the decision and its consequences. Review the scene once for voice and once for continuity across the applicable paths. Keep narrative changes separate from unrelated UI work.
4. Before finishing a scene update the chapter recap, character changes, timeline, knowledge, thread register and current handoff together. Cite line IDs. Add the new chapter to the playable index only when integrated. Run `npm run writing:sync` after script edits, review the generated decision changes, then `npm run writing:check`. Run `npm run build && npm test` after game changes. Report failed or outstanding checks.
5. Leave a precise next scene and unresolved decisions in the handoff. For a long task, save this checkpoint between scenes so context loss cannot erase work.

For the file map, table conventions and limitations see [writing/README.md](writing/README.md). Avoid loading the whole manuscript when only a scene is needed.
