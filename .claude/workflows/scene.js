export const meta = {
  name: 'scene',
  description: 'Draft three versions of one story scene, criticize them and revise each once',
  whenToUse: 'Rewriting a scene in src/story. args: {scene: 2, fixed: "facts that must survive", notes: "what the user asked for"}',
  phases: [
    { title: 'Brief', detail: 'what each person wants, hides and gets wrong' },
    { title: 'Draft', detail: 'three writers, three approaches' },
    { title: 'Critique', detail: 'one craft editor, one cold reader' },
    { title: 'Revise', detail: 'each version once' },
  ],
}
const { scene, fixed = '', notes = '' } = args
const n = String(scene).padStart(2, '0')
const near = [scene - 1, scene + 1].filter((s) => s > 0 && s < 73)
  .map((s) => `src/story/${String(s).padStart(2, '0')}.txt`).join(' and ')
const RULES = `THE TONE, WHICH OUTRANKS EVERYTHING ELSE: the characters are ridiculous parodies, pushed as far as they go, and completely serious about it. Every line must still make sense: a new player can say what it means and why this person says it now. Absurd logic is welcome. Empty slogans and random jokes are not.
Do not edit or create any files. Return only what is asked for.
FACTS THAT MUST SURVIVE (later scenes depend on them):
${fixed || 'Work them out from the scene and the records.'}
THE USER'S NOTES:
${notes || 'None.'}`
const FORMAT = `Write it as a readable script. "Name: line" for speech, plain paragraphs for Dave's first-person past-tense narration. Put [option] before every line that belongs to one player choice, and list the choice menu where it appears. Never use an unspoken stage note: if it isn't narration or speech, it can't be shown. Each paragraph or speech fits in one text box, so keep it under about 45 words.`
const str = { type: 'string' }
const DRAFT = { type: 'object', required: ['title', 'script'], properties: { title: { ...str, description: 'three or four words naming the approach' }, script: str } }
const NOTES = { type: 'object', required: ['drafts'], properties: { drafts: { type: 'array', items: { type: 'object', required: ['draft', 'keep', 'problems', 'score'], properties: {
  draft: { type: 'integer', description: 'draft number as given' },
  score: { type: 'integer', description: '1 to 10, where 5 is competent and forgettable' },
  keep: { type: 'array', items: str, description: 'exact lines too good to lose' },
  problems: { type: 'array', items: { type: 'object', required: ['quote', 'why'], properties: { quote: str, why: str } } },
} } } } }

phase('Brief')
const brief = await agent(`You prepare the ground for writers of a comic visual novel. Read src/story/${n}.txt, its neighbours ${near}, writing/CRAFT_STANDARDS.md, writing/STORY_BIBLE.md, and writing/characters/<Name>.md for everyone in the scene.
${RULES}
In under 600 words, give for each person present: what they want from this exact conversation, what they believe they want, what they hide, what they wrongly assume about the others, what they'd notice first in this place, and one unflattering trait that shows. Then: what changes between the first line and the last, what must stay unsaid, and the three weakest things about the current version, quoted. Base it on the records. Invent small behaviour, never backstory.`, { label: 'brief' })

phase('Draft')
const APPROACHES = [
  'Pressure. Everyone is busy with something else and the conversation gets in the way. Short lines, interruptions, people answering the wrong question. Cut whatever the scene can live without.',
  'Behaviour. The feeling is all in what people do with their hands, the objects and the pauses. Speech is plain and often misses the point. At most two outright jokes, so they land.',
  'Friction. Let the characters actually dislike something about each other and be a little unfair. Dave is wrong and slow to see it. The comedy comes from people being serious.',
]
const drafts = (await parallel(APPROACHES.map((a, i) => () =>
  agent(`Write a new version of one scene of a comic visual novel, from scratch and not as an edit of the existing lines. Read src/story/${n}.txt for what happens, ${near} for what surrounds it, writing/STORY_BIBLE.md, and the character files for the people in it.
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
  () => agent(`You are a demanding story editor. Read writing/CRAFT_STANDARDS.md and judge these versions of one scene by its ten review questions. For each speech ask whether somebody else could say it unchanged. Flag broken facts first, then explained feelings, stacked jokes, catchphrases standing in for voice, and clichés. Quote exactly. At most eight problems per draft, worst first. Don't praise to be kind.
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
