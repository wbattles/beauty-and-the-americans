// Prints what one player sees and nothing else, for readers who must not see
// the other routes: npm run writing:play -- Akane 1 5 [lose] [answer ids]
import { manuscript } from "./continuity";
import {
  advance,
  available,
  bonds,
  episodeOf,
  leads,
  proceed,
  routes,
  start,
  type Lead,
} from "../src/engine/game";

const [who, from, to, ...rest] = process.argv.slice(2);
const lose = rest.includes("lose");
const picks = rest.filter((word) => word !== "lose");
if (!leads.includes(who as Lead) || !(+from >= 1) || !(+to >= +from)) {
  console.error("Use: npm run writing:play -- Akane 1 5 [lose] [answer ids]");
  process.exit(1);
}
const lines = manuscript();
const known = new Set(lines.flatMap((l) => l.options.map((o) => o.id)));
for (const pick of picks)
  if (!known.has(pick)) {
    console.error("Unknown answer " + pick);
    process.exit(1);
  }
// These lose her outright, so a player only gets them by asking.
const wrecks = ["packs", "overrule", "overruleagain"];
const worth = (id: string) =>
  bonds[id]?.[0] === who || bonds[id]?.[0] === "helped" ? bonds[id][1] : 0;
let run = start(lines);
let scene = 0;
for (;;) {
  const line = lines.find((l) => l.id === run.id)!;
  const chapter = episodeOf(line.scene) + 1;
  if (chapter > +to) break;
  const shown = chapter >= +from;
  if (shown && line.scene !== scene)
    console.log(`\n== Chapter ${chapter}, Scene ${line.scene} ==`);
  scene = line.scene;
  if (shown)
    console.log(
      `${line.id} ${line.narration ? "" : line.speaker + ": "}${line.text}`,
    );
  if (line.ending) {
    console.log("\nEnding: " + line.ending);
    break;
  }
  let answer: string | undefined;
  if (line.choice && !run.finished) {
    const options = available(line, run.flags);
    const sorted = options
      .filter((o) => !wrecks.includes(o.id))
      .sort((a, b) => worth(b.id) - worth(a.id));
    answer = (options.find((o) => picks.includes(o.id)) ??
      options.find((o) => routes[o.id] === who) ??
      (lose && line.scene >= 20 ? sorted.at(-1) : sorted[0]))!.id;
    if (shown)
      for (const o of options)
        console.log(`   ${o.id === answer ? "> " : "- "}${o.label}`);
  }
  const next = run.finished ? proceed(lines, run) : advance(lines, run, answer);
  if (!next) throw Error("Stuck at " + run.id);
  // The last line of a chapter only marks it finished.
  run = next.finished && next.id === run.id ? proceed(lines, next)! : next;
}
