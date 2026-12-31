export const meta = {
  name: 'scene',
  description: 'Rewrite or extend a scene in three versions, or a whole chapter in one version per scene',
  whenToUse: 'Rewriting or adding to scenes in src/story. args is text such as "45 make the fight funnier", "45-47 ..." or "chapter 14 ...", or {scene: 45, fixed: "facts that must survive", notes: "what the user asked for"}. One scene uses nine agents. Several use three agents each.',
  phases: [
    { title: 'Brief', detail: 'what each person wants, hides and gets wrong' },
    { title: 'Draft', detail: 'three writers, three approaches' },
    { title: 'Critique', detail: 'one craft editor, one cold reader' },
    { title: 'Revise', detail: 'each version once' },
  ],
}
// The last scene of each chapter, matching episodes in src/engine/game.ts.
const LAST = [6, 11, 15, 18, 21, 24, 27, 29, 31, 34, 37, 39, 42, 45, 48, 51, 54, 56, 59, 61, 64, 67, 70, 72]
const input = typeof args === 'object' && args ? args : { notes: String(args ?? '') }
const { fixed = '' } = input
let { notes = '' } = input
let scenes = [input.scene ?? []].flat().map(Number)
if (!scenes.length) {
  const m = notes.trim().match(/^(chapter|scenes?)?\s*(\d+)(?:\s*(?:-|to)\s*(\d+))?[\s:,.]*([\s\S]*)$/i)
  if (!m) throw Error('Start with a scene or chapter number, such as "45 make the fight funnier" or "chapter 14"')
  let from = +m[2], to = +(m[3] ?? m[2])
  if (/^chapter$/i.test(m[1] ?? '')) [from, to] = [(LAST[from - 2] ?? 0) + 1, LAST[to - 1]]
  for (let k = from; k <= to; k++) scenes.push(k)
  notes = m[4]
}
if (!scenes.length || scenes.some((k) => !(k >= 1 && k <= 72))) throw Error('Scenes run from 1 to 72 and chapters from 1 to 24')
const file = (k) => `src/story/${String(k).padStart(2, '0')}.txt`
const nearby = (k) => [k - 1, k + 1].filter((x) => x > 0 && x < 73).map(file).join(' and ')
const RULES = `THE TONE, WHICH OUTRANKS EVERYTHING ELSE: the characters are ridiculous parodies, pushed as far as they go, and completely serious about it. Every line must still make sense: a new player can say what it means and why this person says it now. Absurd logic is welcome. Empty slogans and random jokes are not.
THE CHARACTERS: play each woman as the broad type named under "The type" in her character file. They are rivals. Let them fight, needle each other and be unfair whenever two of them are in the scene. Every feud is fixed later in the plot, so do not fix one early.
THE THEMES: read writing/THEMES.md with its Threads table, this chapter's rows in writing/OUTLINE.md and, if it exists, this scene's entry in writing/SCENE_PLAN.md. Pick each thread up from where its last moment left it and leave it where the next one needs it. Every moment listed for this chapter must happen on the page in one of its scenes, as something the player sees. If this scene is where it belongs, put it in and name the beat, such as A4, in the title. Nobody explains her reason for winning before her own reveal, and Dave does not work it out for the player.
IT MUST NOT SOUND LIKE AI. The user has rejected drafts for this. The narration says what happened in plain words a college student would use out loud. No clever closing line on a paragraph, no polished similes, no objects with feelings, no "that isn't X, it's Y", no neat pairs or lists of three, no line that explains a joke or a feeling. People say "like", start over and ramble.
IT MUST NOT BE CHOPPY. When somebody tells a story or makes a point, let it run as one natural piece of speech. No rows of clipped three-word sentences.
VOICES: Hikari never uses a contraction. Will gets one loud line and gives up the floor. Rina says darling. Take the plain style of src/story/02.txt as the model.
Do not edit or create any files. Return only what is asked for.
FACTS THAT MUST SURVIVE (later scenes depend on them):
${fixed || 'Work them out from the scene and the records.'}
THE USER'S NOTES:
${notes || 'None.'}
If the notes ask for new material, write only that material, to be inserted in this scene file, and say after which line ID it goes. It may be as long as it needs. Otherwise replace the scene.`
const FORMAT = `Write it as a readable script. "Name: line" for speech, plain paragraphs for Dave's first-person past-tense narration. Put [option] before every line that belongs to one player choice, and list the choice menu where it appears. Never use an unspoken stage note: if it isn't narration or speech, it can't be shown. Each paragraph or speech fits in one text box, so keep it under about 45 words.`
const str = { type: 'string' }
const DRAFT = { type: 'object', required: ['title', 'script'], properties: { title: { ...str, description: 'three or four words naming the approach' }, script: str } }
const NOTES = { type: 'object', required: ['drafts'], properties: { drafts: { type: 'array', items: { type: 'object', required: ['draft', 'keep', 'problems', 'score'], properties: {
  draft: { type: 'integer', description: 'draft number as given' },
  score: { type: 'integer', description: '1 to 10, where 5 is competent and forgettable' },
  keep: { type: 'array', items: str, description: 'exact lines too good to lose' },
  problems: { type: 'array', items: { type: 'object', required: ['quote', 'why'], properties: { quote: str, why: str } } },
} } } } }

// Several scenes: one version of each. The full treatment would be nine agents a scene.
if (scenes.length > 1) {
  log(`Scenes ${scenes.join(', ')}: ${scenes.length * 3} agents, one version each`)
  const done = await pipeline(
    scenes,
    (scene) => agent(`Rewrite one scene of a comic visual novel. Read ${file(scene)}, ${nearby(scene)}, writing/STORY_BIBLE.md, writing/CRAFT_STANDARDS.md and the character files for the people in it. Keep every event, choice and gated line, and every line that already works, except where the user's notes or this chapter's row in writing/OUTLINE.md change them. Replace what is flat, polite, choppy or sounds like AI.
${RULES}
${FORMAT}
Stay within about 15% of the current length on any one path, unless the notes ask for more.`, { label: `draft ${scene}`, phase: 'Draft', schema: DRAFT }),
    (d, scene) => d && agent(`You are a demanding story editor. Read ${file(scene)}, writing/CRAFT_STANDARDS.md and the character files, then judge this rewrite as draft 1. Flag broken facts and choices first, then lines that sound like AI, choppy speech, women who sound alike or are too nice to each other, and jokes that make no sense. Then flag any theme from writing/THEMES.md that is explained instead of shown, or missing though this scene is its place. Quote exactly. At most eight problems, worst first.
${RULES}
${d.script}`, { label: `editor ${scene}`, phase: 'Critique', schema: NOTES }).then((notes) => ({ d, notes })),
    (x, scene) => x && agent(`Revise this scene once. Fix what the notes get right and ignore a note that would make it blander. Check it against ${file(scene)} so no event or choice is lost, except where the user's notes or this chapter's row in writing/OUTLINE.md change them.
${RULES}
${FORMAT}
NOTES: ${JSON.stringify(x.notes ?? 'none')}
DRAFT:
${x.d.script}`, { label: `revise ${scene}`, phase: 'Revise', schema: DRAFT })
      .then((v) => ({ scene, script: (v ?? x.d).script, revised: !!v })),
  )
  const missing = scenes.filter((_, i) => !done[i])
  if (missing.length) log(`No version came back for scene ${missing.join(', ')}`)
  return { scenes: done.filter(Boolean), missing }
}
const scene = scenes[0]
phase('Brief')
const brief = await agent(`You prepare the ground for writers of a comic visual novel. Read ${file(scene)}, its neighbours ${nearby(scene)}, writing/CRAFT_STANDARDS.md, writing/STORY_BIBLE.md, and writing/characters/<Name>.md for everyone in the scene.
${RULES}
In under 600 words, give for each person present: what they want from this exact conversation, what they believe they want, what they hide, what they wrongly assume about the others, what they'd notice first in this place, and one unflattering trait that shows. Then: what changes between the first line and the last, what must stay unsaid, and the three weakest things about the current version, quoted. Base it on the records. Invent small behaviour, never backstory.`, { label: 'brief' })

phase('Draft')
const APPROACHES = [
  'Farce. Everyone is busy with something else and the conversation gets in the way. People answer the wrong question at length. Escalate one stupid thing until it is out of hand.',
  'Behaviour. The feeling is all in what people do with their hands, the objects and the pauses. Speech is plain and often misses the point. At most two outright jokes, so they land.',
  'Friction. Let the characters actually dislike something about each other and be a little unfair. Dave is wrong and slow to see it. The comedy comes from people being serious.',
]
const drafts = (await parallel(APPROACHES.map((a, i) => () =>
  agent(`Write a new version of one scene of a comic visual novel, from scratch and not as an edit of the existing lines. Read ${file(scene)} for what happens, ${nearby(scene)} for what surrounds it, writing/STORY_BIBLE.md, and the character files for the people in it.
${RULES}
BRIEF:
${brief}
YOUR APPROACH: ${a}
${FORMAT}
Stay within about 15% of the current length on any one path. Write people first. Don't end every paragraph on a quip, don't explain a feeling the scene has just shown, and don't lean on catchphrases to make a voice.`,
  { label: `draft ${i + 1}`, phase: 'Draft', schema: DRAFT })))).filter(Boolean)
if (!drafts.length) throw Error('No drafts')
if (drafts.length < 3) log(`Only ${drafts.length} of 3 drafts came back`)

// Both critics compare all versions, so they wait for every draft.
phase('Critique')
const page = drafts.map((d, i) => `=== DRAFT ${i + 1} ===\n${d.script}`).join('\n\n')
const [editor, reader] = await parallel([
  () => agent(`You are a demanding story editor. Read writing/CRAFT_STANDARDS.md and judge these versions of one scene by its ten review questions. For each speech ask whether somebody else could say it unchanged. Flag broken facts first, then explained feelings, stacked jokes, catchphrases standing in for voice, and clichés. Then flag any theme from writing/THEMES.md that is explained instead of shown, or missing though this scene is its place. Quote exactly. At most eight problems per draft, worst first. Don't praise to be kind.
${RULES}
BRIEF THE WRITERS HAD:
${brief}

${page}`, { label: 'craft editor', phase: 'Critique', schema: NOTES }),
  () => agent(`You are a player who has never heard of this game. Don't open any files or look anything up: your value is that you know only this page. An American exchange student, Dave, narrates, and square brackets mark lines seen only after one choice. For each version say where you got bored, confused, stopped believing somebody, or couldn't say what a line meant or why that person said it. The people are meant to be ridiculous parodies, so don't object to that, only to jokes that make no sense or aren't funny, quoting the exact words. Name lines you'd repeat to a friend. At most six problems per draft, worst first.

${page}`, { label: 'cold reader', phase: 'Critique', schema: NOTES }),
])
const notesFor = (i) => [['Editor', editor], ['Cold reader', reader]].map(([who, r]) =>
  `${who}: ${JSON.stringify(r?.drafts.find((d) => d.draft === i + 1) ?? 'no notes')}`).join('\n')

phase('Revise')
const revised = await parallel(drafts.map((d, i) => () =>
  agent(`Revise this scene once. Fix what the notes get right and ignore a note that would make it blander. Keep its oddities, its approach and the lines marked keep. Cut before you add.
${RULES}
${FORMAT}
APPROACH: ${APPROACHES[i]}
NOTES:
${notesFor(i)}
DRAFT:
${d.script}`, { label: `revise ${i + 1}`, phase: 'Revise', schema: DRAFT })))
return {
  brief,
  versions: drafts.map((d, i) => ({ title: d.title, script: revised[i]?.script ?? d.script, revised: !!revised[i], notes: notesFor(i) })),
}
