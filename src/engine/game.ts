export const chapters = [
  "Arrivals",
  "The rankings board",
  "Two new managers",
  "Meet the competition",
  "One afternoon",
  "The first result",
  "Before nine",
  "Six nice pictures",
  "Sound check",
  "Live at ten",
  "Eight seconds",
  "Stand there",
  "Rule Eleven",
  "All of it, please",
  "Five messages",
  "The number of the bus",
  "Municipal drains",
  "Three benches",
  "The typewriter",
  "The prisoner",
  "One evening",
  "Opening day",
  "Fifteen minutes off",
  "The crowd",
  "Lost and found",
  "One long table",
  "After closing",
  "Room for one more",
  "The question",
  "Seven fifty-one",
  "The long way back",
  "A quiet evening",
  "Around the corner",
  "A report",
  "Seven o’clock",
  "What people brought",
  "The quiet side",
  "The plan",
  "Out of the wind",
  "Eight o’clock sharp",
  "The radish",
  "Ask me something",
  "Angry-chan",
  "Four hundred shirts",
  "The second report",
  "A form",
  "The day",
  "The chaperone",
  "What I said",
  "What Will said",
  "One seat",
  "The cover",
  "Inside out",
  "Half past five",
  "The hearing",
  "One line",
  "Five days",
  "The right end up",
  "Something ordinary",
  "Engineering",
  "The last shift",
  "Long distance",
  "The roof",
  "What I want",
  "Backstage",
  "Zippers",
  "One minute",
  "The question",
  "The count",
  "The floor",
  "The next morning",
  "Things I can do",
];
// Scene ranges are inclusive. A finished run rests on the last line of its episode.
export const episodes = [
  {
    title: "The Unlikely Campaign Managers",
    first: 1,
    last: 6,
    ending: "Tomorrow, live on air.",
  },
  {
    title: "Sound Check",
    first: 7,
    last: 11,
    ending: "Eight seconds, out of context.",
  },
  {
    title: "Out of Context",
    first: 12,
    last: 15,
    ending: "One (1) report on file.",
  },
  {
    title: "The Wrong Museum",
    first: 16,
    last: 18,
    ending: "Nobody drowned. Several learned something.",
  },
  {
    title: "Terms of Office",
    first: 19,
    last: 21,
    ending: "One evening, one answer.",
  },
  {
    title: "Two Stalls",
    first: 22,
    last: 24,
    ending: "A good crowd, and somebody to look for in it.",
  },
  {
    title: "The Closing Shift",
    first: 25,
    last: 27,
    ending: "Somebody always stays to fold the tables.",
  },
  {
    title: "Study Hall",
    first: 28,
    last: 29,
    ending: "Six people at the table. One of them was studying.",
  },
  {
    title: "Lights Out",
    first: 30,
    last: 31,
    ending: "The hill finally looked the way it always felt.",
  },
  {
    title: "The Local Train",
    first: 32,
    last: 34,
    ending: "It stops everywhere. That was the point of it.",
  },
  {
    title: "Come When You Can",
    first: 35,
    last: 37,
    ending: "Nobody was late. That was the rule.",
  },
  {
    title: "A Day at the Beach",
    first: 38,
    last: 39,
    ending: "Nobody goes in the water in May. Will went in the water.",
  },
  {
    title: "Fireworks",
    first: 40,
    last: 42,
    ending: "Somebody asked me what I wanted. I told her.",
  },
  {
    title: "Everybody’s Favorite",
    first: 43,
    last: 45,
    ending: "They loved her. She’d never met her.",
  },
  {
    title: "The Time We Promised",
    first: 46,
    last: 48,
    ending: "A whole day, and nobody’s campaign in it.",
  },
  {
    title: "A Bad Bargain",
    first: 49,
    last: 51,
    ending: "Everybody was partly right, which didn’t help.",
  },
  {
    title: "The Second Print Run",
    first: 52,
    last: 54,
    ending: "It’s a short word. It fits on anything.",
  },
  {
    title: "Take It Down",
    first: 55,
    last: 56,
    ending: "Eleven rules, and one of them was sorry.",
  },
  {
    title: "Asking First",
    first: 57,
    last: 59,
    ending: "A question with the right end up.",
  },
  {
    title: "The Final Push",
    first: 60,
    last: 61,
    ending: "Every vote, on paper, forever.",
  },
  {
    title: "The Night Before",
    first: 62,
    last: 64,
    ending: "Two sandwiches, and nobody being volunteered.",
  },
  {
    title: "Before the Curtain",
    first: 65,
    last: 67,
    ending: "It was the shortest speech of the night.",
  },
  {
    title: "Spring Queen",
    first: 68,
    last: 70,
    ending: "Read out loud, by hand.",
  },
  { title: "The Last Page", first: 71, last: 72, ending: "The end." },
];
export const episodeOf = (scene: number) =>
  episodes.findIndex((e) => scene >= e.first && scene <= e.last);
export const tasks = {
  intro: { name: "A new introduction", person: "Akane", points: 1 },
  tea: { name: "Tea club", person: "Yumi", points: 1 },
  booth: { name: "The fountain booth", person: "Rina", points: 2 },
  walk: { name: "The umbrella tour", person: "Emiko", points: 1 },
  paper: { name: "Two inches of news", person: "Hikari", points: 1 },
} as const;
export type Task = keyof typeof tasks;
export const leads = ["Akane", "Yumi", "Rina", "Emiko", "Hikari"] as const;
export type Lead = (typeof leads)[number];
// What an answer is worth to the person it reaches. Unlisted answers are worth
// nothing now but are still remembered. See writing/routes/CHOICES.md.
// "helped" is whoever Dave chose at the fireworks.
export const bonds: Record<string, [Lead | "helped", number]> = {
  apology: ["Akane", 1],
  honest: ["Akane", 1],
  pitch: ["Akane", 1],
  lost: ["Emiko", 1],
  footnotes: ["Hikari", 1],
  pretty: ["Yumi", 1],
  intro: ["Akane", 2],
  tea: ["Yumi", 2],
  booth: ["Rina", 2],
  walk: ["Emiko", 2],
  paper: ["Hikari", 2],
  said: ["Akane", 1],
  voice: ["Akane", 1],
  edit: ["Akane", 2],
  fan: ["Yumi", 1],
  company: ["Yumi", 2],
  schedule: ["Yumi", 2],
  shoes: ["Rina", 1],
  date: ["Rina", 2],
  limits: ["Rina", 1],
  lead: ["Emiko", 1],
  drainpipe: ["Emiko", 2],
  tired: ["Emiko", 2],
  lastword: ["Hikari", 2],
  poem: ["Hikari", 2],
  weather: ["Hikari", 1],
  hush: ["Emiko", 2],
  asking: ["Emiko", 1],
  signed: ["Hikari", 2],
  sequel: ["Hikari", 1],
  byline: ["Hikari", 2],
  rehearse: ["Akane", 1],
  first: ["Akane", 1],
  morning: ["Rina", 2],
  bread: ["Rina", 1],
  cord: ["Rina", 1],
  photo: ["Akane", 1],
  find: ["Akane", 2],
  count: ["Akane", 1],
  credit: ["Yumi", 1],
  invite: ["Yumi", 2],
  label: ["Yumi", 1],
  yours: ["Akane", 1],
  job: ["Akane", 1],
  dry: ["Akane", 1],
  hers: ["Akane", 1],
  exact: ["Akane", 1],
  pass: ["Akane", 1],
  saturday: ["Emiko", 1],
  corrections: ["Hikari", 1],
  stay: ["Akane", 1],
  show: ["Akane", 1],
  myhand: ["Akane", 1],
  whatnow: ["Akane", 1],
  fortrain: ["Akane", 1],
  whatsee: ["Akane", 1],
  askher: ["Akane", 1],
  aloud: ["Akane", 1],
  toakane: ["Akane", 1],
  toyumi: ["Yumi", 1],
  torina: ["Rina", 1],
  toemiko: ["Emiko", 1],
  tohikari: ["Hikari", 1],
  sawturn: ["Akane", 1],
  keepquiet: ["Akane", 1],
  chargeakane: ["Akane", 1],
  yumisroom: ["Yumi", 1],
  rinasroom: ["Rina", 1],
  stopakane: ["Akane", 1],
  goakane: ["Akane", 1],
  stopyumi: ["Yumi", 1],
  goyumi: ["Yumi", 1],
  stoprina: ["Rina", 1],
  gorina: ["Rina", 1],
  stopemiko: ["Emiko", 1],
  goemiko: ["Emiko", 1],
  stophikari: ["Hikari", 1],
  gohikari: ["Hikari", 1],
  frontseat: ["Emiko", 1],
  midseat: ["Hikari", 1],
  whytours: ["Emiko", 1],
  whyfix: ["Hikari", 1],
  bringmap: ["Akane", 1],
  drawit: ["Akane", 1],
  withakane: ["Akane", 2],
  withyumi: ["Yumi", 2],
  withrina: ["Rina", 2],
  withemiko: ["Emiko", 2],
  withhikari: ["Hikari", 2],
  lookakane: ["Akane", 1],
  lookyumi: ["Yumi", 1],
  lookrina: ["Rina", 1],
  lookemiko: ["Emiko", 1],
  lookhikari: ["Hikari", 1],
  sleepthen: ["Akane", 2],
  samepile: ["Akane", 1],
  trade: ["Yumi", 2],
  toldme: ["Yumi", 1],
  useless: ["Rina", 2],
  justthanks: ["Rina", 1],
  turnoff: ["Emiko", 2],
  showme: ["Emiko", 1],
  keepone: ["Hikari", 2],
  noticed: ["Hikari", 1],
  thrakane: ["Akane", 1],
  thryumi: ["Yumi", 1],
  thrrina: ["Rina", 1],
  thremiko: ["Emiko", 1],
  thrhikari: ["Hikari", 1],
  darkakane: ["Akane", 2],
  darkhikari: ["Hikari", 2],
  bothtrue: ["Akane", 2],
  hand: ["Akane", 1],
  tellstory: ["Hikari", 2],
  nojudge: ["Hikari", 1],
  rideyumi: ["Yumi", 2],
  linerina: ["Rina", 2],
  dinner: ["Yumi", 2],
  tiredtoo: ["Yumi", 1],
  rabbit: ["Rina", 2],
  holdspot: ["Rina", 1],
  afteryumi: ["Yumi", 2],
  afteremiko: ["Emiko", 2],
  afterhikari: ["Hikari", 2],
  comeanyway: ["Yumi", 2],
  buildshelf: ["Yumi", 1],
  keepshoes: ["Emiko", 2],
  whofor: ["Emiko", 1],
  readmargins: ["Hikari", 2],
  gowith: ["Hikari", 1],
  shoreakane: ["Akane", 2],
  shorerina: ["Rina", 2],
  shoreemiko: ["Emiko", 2],
  eatakane: ["Akane", 1],
  eatyumi: ["Yumi", 1],
  eatrina: ["Rina", 1],
  eatemiko: ["Emiko", 1],
  eathikari: ["Hikari", 1],
  onlypage: ["Akane", 2],
  throwone: ["Akane", 1],
  ownname: ["Rina", 2],
  colder: ["Rina", 1],
  firsttour: ["Emiko", 2],
  digdrain: ["Emiko", 1],
  atakane: ["Akane", 1],
  atyumi: ["Yumi", 1],
  atrina: ["Rina", 1],
  atemiko: ["Emiko", 1],
  athikari: ["Hikari", 1],
  helpakane: ["Akane", 3],
  helpyumi: ["Yumi", 3],
  helprina: ["Rina", 3],
  helpemiko: ["Emiko", 3],
  helphikari: ["Hikari", 3],
  waitforher: ["Akane", 1],
  runtoher: ["Akane", 1],
  herdecide: ["helped", 2],
  hidebetter: ["helped", 1],
  wantedto: ["Akane", 2],
  bridges: ["Akane", 1],
  fumi: ["Yumi", 2],
  eatfirst: ["Yumi", 1],
  pushcart: ["Rina", 2],
  cheaptofu: ["Rina", 1],
  laststop: ["Emiko", 2],
  mustard: ["Emiko", 1],
  fromseat: ["Hikari", 2],
  holdglasses: ["Hikari", 1],
  ownit: ["helped", 2],
  explain: ["helped", 1],
  blankcover: ["helped", 1],
  owncover: ["helped", 1],
  herwords: ["helped", 1],
  costher: ["helped", 1],
  hercall: ["Akane", 2],
  airit: ["Akane", 1],
  whitesquare: ["Yumi", 2],
  coversession: ["Yumi", 1],
  uncount: ["Rina", 2],
  dinnerout: ["Rina", 1],
  nothingto: ["Emiko", 2],
  wrongme: ["Emiko", 1],
  rewrite: ["Hikari", 2],
  whathorse: ["Hikari", 1],
  takehalf: ["helped", 1],
  sendhome: ["helped", 1],
};
// The fireworks answers that set the route. See writing/routes/CHOICES.md.
export const routes: Record<string, Lead> = {
  helpakane: "Akane",
  helpyumi: "Yumi",
  helprina: "Rina",
  helpemiko: "Emiko",
  helphikari: "Hikari",
};
export const askAt = 11;
// Points she needs by the final. Akane has had Dave to herself from the start.
export const crownAt: Record<Lead, number> = {
  Akane: 37,
  Yumi: 26,
  Rina: 26,
  Emiko: 26,
  Hikari: 26,
};
export const endings: Record<string, string> = {
  akanewin: "True Ending",
  yumiwin: "The Simple Life",
  rinawin: "Money Can't Buy Everything",
  emikowin: "Living History",
  hikariwin: "Between the Lines",
  fellshort: "Bros Before Bows",
  collapse: "International Incident",
  boarding: "Return Flight",
};
// Conditions the script may use that follow from several answers together.
export const derived = [
  ...leads.map((name) => name.toLowerCase() + "close"),
  ...Object.keys(endings).filter((id) => id !== "boarding"),
  ...leads.map((name) => name.toLowerCase() + "fell"),
  "notclose",
  ...leads.map((name) => "not" + name.toLowerCase()),
  "notakanewin",
  "notcollapse",
  "won",
  "rinacrowned",
  "hikaricrowned",
];
// Scores always follow from the saved answers, so older saves pick up new values.
export function score(flags: Record<string, string>) {
  const affection: Record<Lead, number> = {
    Akane: 0,
    Yumi: 0,
    Rina: 0,
    Emiko: 0,
    Hikari: 0,
  };
  for (const answer of Object.values(flags)) {
    const bond = bonds[answer];
    const who = bond?.[0] === "helped" ? routes[flags.route] : bond?.[0];
    if (who) affection[who] += bond[1];
  }
  return { affection, support: tasks[flags.task as Task]?.points ?? 0 };
}
export const rank = (support: number) =>
  Math.max(1, 5 - Math.floor(support / 2));
export function conditions(flags: Record<string, string>) {
  const held = new Set(Object.values(flags));
  const { affection } = score(flags);
  for (const name of leads)
    if (name === "Akane" || affection[name] >= askAt)
      held.add(name.toLowerCase() + "close");
  if (!leads.some((name) => name !== "Akane" && affection[name] >= askAt))
    held.add("notclose");
  const helped = routes[flags.route];
  if (helped) {
    const name = helped.toLowerCase();
    if (affection[helped] >= crownAt[helped]) held.add("won").add(name + "win");
    else
      held
        .add("fellshort")
        .add(name + "fell")
        .add(helped === "Rina" ? "hikaricrowned" : "rinacrowned");
    // Gates such as notrina open once Dave has chosen one of the other four.
    for (const other of leads)
      if (other !== helped) held.add("not" + other.toLowerCase());
    if (!held.has("akanewin")) held.add("notakanewin");
  }
  held.add(
    held.has("overrule") && held.has("overruleagain")
      ? "collapse"
      : "notcollapse",
  );
  return held;
}
// What everybody wears, by scene. The spring festival in Chapters 7 and 8 is in
// everyday clothes, because the text mentions a cardigan and an apron.
export const outfits: [number, number, string][] = [
  [38, 39, "beach"],
  [40, 42, "festival"],
  [65, 70, "final"],
];
export const cast = ["Akane", "Will", "Emiko", "Hikari", "Yumi", "Rina"];
// Special outfits have four expressions. The others use the neutral one.
export const dressed = ["neutral", "happy", "surprised", "shy"];
export function portrait(line: { scene: number; actor: string; mood: string }) {
  const outfit = outfits.find(
    ([first, last]) => line.scene >= first && line.scene <= last,
  )?.[2];
  if (!outfit || !cast.includes(line.actor))
    return line.actor + "-" + line.mood;
  const mood = dressed.includes(line.mood) ? line.mood : "neutral";
  return [line.actor, outfit, mood].join("-");
}
export const photos: Record<Lead, string> = {
  Rina: "Photo-Rina",
  Hikari: "Photo-Hikari",
  Emiko: "Photo-Emiko",
  Yumi: "Photo-Yumi",
  Akane: "Photo-Akane",
};
export const retake = "Photo-Akane-cord";
export function photoAssets(focus?: string) {
  if (!focus) return [];
  return focus === "cord" ? [retake] : Object.values(photos);
}
// The music for each place. A line starting with ~ in the script overrides it
// until the next one, or until the scene ends.
const music: Record<string, string> = {
  cafeteria: "campus",
  "cg-jet": "airport",
  "cg-managers": "campus",
  "cg-carpet": "festival",
  "cg-outage": "evening",
  "cg-curry": "campus",
  "cg-grill": "beach",
  "cg-lapels": "evening",
  "cg-soup": "club",
  "cg-pearls": "campus",
  "cg-downpour": "campus",
  "cg-bookmark": "club",
  "cg-eyeliner": "stage",
  airport: "airport",
  board: "campus",
  court: "campus",
  club: "club",
  tea: "club",
  library: "club",
  evening: "evening",
  night: "evening",
  dark: "evening",
  train: "evening",
  festival: "festival",
  fireworks: "festival",
  "cg-portrait": "club",
  "cg-stool": "stage",
  "cg-hats": "festival",
  "cg-angrychan": "rivalry",
  beach: "beach",
  stage: "stage",
};
export const soundtrack = (line: { bg: string; cue: string }) =>
  line.cue || music[line.bg] || "tender";
// The picture behind each ending screen and in the gallery.
export const pictures: Record<string, string> = {
  akanewin: "cg-akane",
  yumiwin: "cg-yumi",
  rinawin: "cg-rina",
  emikowin: "cg-emiko",
  hikariwin: "cg-hikari",
  fellshort: "cg-will",
  collapse: "cg-angrychan",
  boarding: "airport",
};
// A gate names one answer, or two joined with & when a line needs both.
const met = (held: Set<string>, condition?: string) =>
  !condition || condition.split("&").every((id) => held.has(id));
type Option = { id: string; label: string };
export type Line = {
  scene: number;
  id: string;
  bg: string;
  actor: string;
  mood: string;
  speaker: string;
  narration: boolean;
  text: string;
  condition?: string;
  choice?: string;
  options: Option[];
  board: boolean;
  cue: string;
  // Whose photograph Dave is looking at, or all of them.
  photos?: string;
  ending?: string;
};
// Only somebody close enough asks for Dave’s help.
export function available(line: Line, flags: Record<string, string>) {
  const held = conditions(flags);
  return line.options.filter(
    (o) => !routes[o.id] || held.has(routes[o.id].toLowerCase() + "close"),
  );
}
export function compile(files: string[]) {
  const lines: Line[] = [];
  const options = new Set<string>();
  files.forEach((file, index) => {
    let bg = "",
      actor = "",
      mood = "",
      cue = "",
      photos: string | undefined;
    file
      .trim()
      .split(/\r?\n/)
      .forEach((raw) => {
        if (!raw) return;
        if (raw.startsWith("@")) {
          [bg, actor, mood = "neutral"] = raw.slice(1).split(" ");
          photos = actor === "Photos" ? mood : undefined;
          if (photos) actor = "-";
          return;
        }
        if (raw.startsWith("~")) {
          cue = raw.slice(1);
          return;
        }
        const last = lines.at(-1)!;
        if (raw.startsWith("?")) {
          last.choice = raw.slice(1);
          return;
        }
        if (raw.startsWith("+")) {
          const [id, ...words] = raw.slice(1).split(" ");
          if (!last.choice || options.has(id)) throw Error(raw);
          options.add(id);
          last.options.push({ id, label: words.join(" ") });
          return;
        }
        const match = raw.match(/^(\d+) (.+)$/);
        if (!match) throw Error(raw);
        const id = index + 1 + "-" + match[1];
        if (lines.some((l) => l.id === id)) throw Error("Duplicate line " + id);
        raw = match[2];
        const condition = raw.match(/^\[([\w&]+)\] /)?.[1];
        if (
          condition
            ?.split("&")
            .some((id) => !options.has(id) && !derived.includes(id))
        )
          throw Error(raw);
        const body = raw.replace(/^\[[\w&]+\] /, "");
        const narration = !body.includes("|");
        const [speaker, text] = !narration ? body.split("|") : ["Dave", body];
        lines.push({
          scene: index + 1,
          id,
          bg,
          actor,
          mood,
          speaker,
          narration,
          text,
          condition,
          board: body === "!board",
          cue,
          photos,
          ending: body.match(/^!end (\w+)$/)?.[1],
          options: [],
        });
      });
  });
  if (
    files.length !== chapters.length ||
    lines.some((l) => !l.text || !l.bg || (l.choice && !l.options.length))
  )
    throw Error("Invalid script");
  return lines;
}
const names: Record<Lead, string> = {
  Rina: "Rina Suzuki",
  Hikari: "Hikari Yoshida",
  Emiko: "Emiko Tanaka",
  Yumi: "Yumi Takahashi",
  Akane: "Akane Ito",
};
// Act I moves Akane by the first task. After the fireworks the board follows
// the candidate Dave is helping. The first match from the top applies.
const climb: [number, number][] = [
  [23, 1],
  [19, 2],
  [17, 3],
  [14, 4],
];
export function standings(state: {
  scene: number;
  support: number;
  flags: Record<string, string>;
}) {
  const order = ["Rina", "Hikari", "Emiko", "Yumi"] as Lead[];
  order.splice(rank(state.support) - 1, 0, "Akane");
  const helped = routes[state.flags.route];
  const chapter = episodeOf(state.scene) + 1;
  const step = climb.find(([from]) => chapter >= from);
  if (helped && step) {
    const won = conditions(state.flags).has(helped.toLowerCase() + "win");
    order.splice(order.indexOf(helped), 1);
    order.splice((step[1] === 1 && !won ? 2 : step[1]) - 1, 0, helped);
  }
  return order.map((name) => names[name]);
}
export function start(lines: Line[]) {
  return {
    version: 1,
    scene: 1,
    id: lines[0].id,
    flags: {} as Record<string, string>,
    ...score({}),
    route: "undecided",
    history: [] as string[],
    finished: false,
  };
}
export type Run = ReturnType<typeof start>;
function following(lines: Line[], state: Run) {
  const index = lines.findIndex((l) => l.id === state.id);
  const held = conditions(state.flags);
  return lines.slice(index + 1).find((l) => met(held, l.condition));
}
// A save can rest on a line that a later edit removed. Reopen its scene.
export function settle(lines: Line[], state: Run): Run | null {
  if (lines.some((l) => l.id === state.id && l.scene === state.scene))
    return state;
  const held = conditions(state.flags);
  const line = lines.find(
    (l) => l.scene === state.scene && met(held, l.condition),
  );
  return line ? { ...state, id: line.id, finished: false } : null;
}
// Also the entry point for runs that were completed before the next chapter existed.
export function proceed(lines: Line[], state: Run): Run | null {
  const ended = lines.find((l) => l.id === state.id)?.ending;
  const target = state.finished && !ended && following(lines, state);
  if (!target) return null;
  return {
    ...structuredClone(state),
    id: target.id,
    scene: target.scene,
    finished: false,
  };
}
// Rebuild the run as it stood when its current chapter opened.
export function restart(lines: Line[], state: Run): Run {
  const { first } = episodes[episodeOf(state.scene)];
  let run = start(lines);
  while (run.scene < first) {
    const line = lines.find((l) => l.id === run.id)!;
    const next = run.finished
      ? proceed(lines, run)
      : advance(lines, run, line.choice && state.flags[line.choice]);
    if (next && next !== run) {
      run = next;
      continue;
    }
    // This save predates the question. Pass over it without inventing an answer.
    const skipped = line.choice && following(lines, run);
    if (!skipped) return start(lines);
    run = { ...run, id: skipped.id, scene: skipped.scene };
  }
  return run;
}
export function advance(lines: Line[], state: Run, answer?: string): Run {
  const index = lines.findIndex((l) => l.id === state.id);
  const line = lines[index];
  if (
    state.finished ||
    !line ||
    (line.choice
      ? !available(line, state.flags).some((o) => o.id === answer)
      : !!answer)
  )
    return state;
  const next = structuredClone(state);
  next.history.push(
    line.board
      ? "Standings · " + standings(state).join(", ")
      : (line.narration ? "Dave (narration)" : line.speaker) +
          " — " +
          line.text,
  );
  if (line.choice && answer) {
    next.flags[line.choice] = answer;
    next.history.push(
      "Choice — " + line.options.find((o) => o.id === answer)!.label,
    );
    Object.assign(next, score(next.flags));
  }
  const target = following(lines, next);
  // An ending is a resting place, so the player sees its title screen.
  if (target && episodeOf(target.scene) === episodeOf(line.scene)) {
    next.id = target.id;
    next.scene = target.scene;
    next.finished = !!target.ending;
  } else next.finished = true;
  return next;
}
