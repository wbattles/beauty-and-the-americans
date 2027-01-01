import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import {
  bonds,
  compile,
  derived,
  episodeOf,
  episodes,
  leads,
  routes,
  portrait,
  photoAssets,
  tasks,
  type Line,
} from "../src/engine/game";

const read = (file: string) => readFileSync(file, "utf8");
export function table(file: string, width: number) {
  const rows = read("writing/" + file + ".md")
    .split("\n")
    .filter((row) => row.startsWith("|"))
    .slice(2);
  if (!rows.length) throw Error("Missing table in " + file);
  return rows.map((row) => {
    const fields = row
      .slice(1, -1)
      .split("|")
      .map((field) => field.trim());
    if (!row.endsWith("|") || fields.length !== width || fields.includes(""))
      throw Error("Malformed " + file + " row " + row);
    return fields;
  });
}
// The last table in CHOICES.md gives every answer a later payoff.
export function choices() {
  const rows = read("writing/routes/CHOICES.md")
    .split("| Answer | Due | Later change |\n")[1]
    ?.split("\n")
    .filter((row) => row.startsWith("|"))
    .slice(1)
    .map((row) =>
      row
        .slice(1, -1)
        .split("|")
        .map((field) => field.trim()),
    );
  if (!rows?.length || rows.some((r) => r.length !== 3 || r.includes("")))
    throw Error("Malformed table in CHOICES");
  return rows;
}
export function manuscript() {
  const files = readdirSync("src/story")
    .filter((f) => f.endsWith(".txt"))
    .sort();
  return compile(
    files.map((file, i) => {
      if (file !== String(i + 1).padStart(2, "0") + ".txt")
        throw Error("Unexpected scene order at " + file);
      return read("src/story/" + file);
    }),
  );
}

export function branches(lines: Line[]) {
  const decisions = new Set<string>();
  const flags = new Map<string, Map<string, string>>();
  const unconditional = new Map<string, string>();
  flags.set("-", unconditional);
  for (const id of derived) flags.set(id, new Map([["outcome-" + id, id]]));
  for (const l of lines) {
    if (!l.choice) continue;
    if (decisions.has(l.choice) || l.options.length < 2)
      throw Error("Duplicate or incomplete decision at " + l.id);
    decisions.add(l.choice);
    const parents = flags.get(l.condition ?? "-");
    if (!parents) throw Error("Invalid prerequisite at " + l.id);
    for (const option of l.options) {
      if (flags.has(option.id) || !option.label)
        throw Error("Invalid option " + option.id);
      const path = new Map(parents);
      path.set(l.choice, option.id);
      flags.set(option.id, path);
      if (!lines.some((other) => other.condition === option.id))
        throw Error("No consequence for " + option.id);
    }
  }
  // A line that needs two answers has the prerequisites of both.
  for (const { condition } of lines)
    if (condition?.includes("&"))
      flags.set(
        condition,
        new Map(condition.split("&").flatMap((id) => [...flags.get(id)!])),
      );
  function select(args: string[]) {
    const selected = new Map<string, string>();
    for (const arg of args) {
      const [key, value, ...extra] = arg.split("=");
      const required = flags.get(value);
      if (extra.length || !required || required.get(key) !== value)
        throw Error("Unknown selection " + arg);
      for (const [decision, option] of required) {
        if (selected.has(decision) && selected.get(decision) !== option)
          throw Error(
            "Contradictory selection " +
              arg +
              " conflicts with " +
              decision +
              "=" +
              selected.get(decision),
          );
        selected.set(decision, option);
      }
    }
    return (gate: string) =>
      [...flags.get(gate)!].every(
        ([k, v]) => !selected.has(k) || selected.get(k) === v,
      );
  }
  return { flags, select };
}
export function checkEvidence(
  lines: Line[],
  threads: string[][],
  facts: string[][],
  cards: string[][],
) {
  const { flags } = branches(lines);
  const byId = new Map(lines.map((l) => [l.id, l]));
  for (const id of Object.keys(bonds))
    if (!flags.has(id)) throw Error("Bond for unknown option " + id);
  const integrated = cards.filter((row) => row[2] === "playable").length;
  const planned = new Set<string>();
  for (const [id, due, text] of choices()) {
    if (id === "-" || !flags.has(id) || planned.has(id))
      throw Error("Unknown or repeated answer in CHOICES " + id);
    // A paid answer names the later line that only appears for that answer.
    if (due === "paid") {
      const line = byId.get(text.match(/^\d+-\d{3}/)?.[0] ?? "");
      const asked = lines.findIndex((l) => l.options.some((o) => o.id === id));
      if (
        !line?.condition?.split("&").includes(id) ||
        episodeOf(line.scene) <= episodeOf(lines[asked].scene)
      )
        throw Error("Check the paid answer in CHOICES for " + id);
    } else if (due === "bond") {
      if (!bonds[id]) throw Error("No bond for " + id);
    } else if (
      due !== "now" &&
      (+due <= integrated || !cards.some((row) => row[0] === due))
    )
      throw Error("Move the overdue payoff in CHOICES for " + id);
    planned.add(id);
  }
  for (const id of flags.keys())
    if (
      id !== "-" &&
      !id.includes("&") &&
      !derived.includes(id) &&
      !planned.has(id)
    )
      throw Error("No later payoff in CHOICES for " + id);
  const cast = ["Akane", "Will", "Hikari", "Emiko", "Rina", "Yumi"];
  const people = new Set([
    ...cast,
    "Dave",
    "Student",
    "Ken",
    "Producer",
    "Photographer",
    "Baker",
    "Chair",
    "Curator",
    "Tourist",
    "Lady",
    "Mrs. Ito",
    "Stagehand",
    "Neighbor",
    "Reporter",
    "Accountant",
    "Driver",
    "Mother",
    "Printer",
  ]);
  for (const l of lines) {
    if (
      !people.has(l.speaker) ||
      /\b(Hina|Wiley|Jacob)\b/i.test(
        [l.text, ...l.options.map((o) => o.label)].join(" "),
      )
    )
      throw Error("Check name at " + l.id);
    if (
      l.actor !== "-" &&
      ![...cast, "Chair", "Ken", "Producer", "Ito"].includes(l.actor)
    )
      throw Error("Unknown portrait at " + l.id);
    for (const file of [
      l.bg,
      ...photoAssets(l.photos),
      ...(l.actor === "-" ? [] : [portrait(l)]),
    ]) {
      if (!existsSync("public/assets/" + file + ".webp"))
        throw Error("Missing art " + file + " at " + l.id);
    }
  }
  for (const name of [...cast, "Dave"]) {
    const profile = read("writing/characters/" + name + ".md");
    const sample = profile.match(/^> (.+)\n\nVoice sample from (\d+-\d+)/m);
    const voice = sample && byId.get(sample[2]);
    if (!voice || voice.speaker !== name || voice.text !== sample![1])
      throw Error("Check voice sample for " + name);
    for (const id of profile.match(/\b\d+-\d{3}\b/g) ?? [])
      if (!byId.has(id)) throw Error("Unknown profile citation " + id);
  }
  cards.forEach(([number, act, status], i) => {
    if (
      +number !== i + 1 ||
      !["1", "2", "3", "4"].includes(act) ||
      status !== (i < integrated ? "playable" : "planned")
    )
      throw Error("Invalid chapter card " + number);
    if (!existsSync("writing/acts/ACT_" + act + ".md"))
      throw Error("Missing act " + act);
    if (
      status === "playable" &&
      !existsSync("writing/chapters/" + number.padStart(2, "0") + ".md")
    )
      throw Error("Missing recap " + number);
  });
  function evidence(id: string, gate: string) {
    const line = byId.get(id);
    if (!line) throw Error("Unknown evidence " + id);
    if (!flags.has(gate) || (line.condition ?? "-") !== gate)
      throw Error("Gate mismatch at " + id + " for " + gate);
    return line;
  }
  for (const [id, gate, witnesses] of facts) {
    evidence(id, gate);
    for (const who of witnesses.split(", "))
      if (!people.has(who)) throw Error("Unknown witness " + who + " at " + id);
  }
  const ids = new Set<string>();
  for (const [id, source, gate, due, status, payoff] of threads) {
    if (!/^PT-\d{3}$/.test(id) || ids.has(id))
      throw Error("Bad thread ID " + id);
    ids.add(id);
    const start = evidence(source, gate);
    if (
      !cards.some((row) => row[0] === due) ||
      !["open", "ongoing", "resolved"].includes(status)
    )
      throw Error("Invalid target or status " + id);
    if (status === "resolved") {
      const end = byId.get(payoff);
      if (!end || lines.indexOf(end) <= lines.indexOf(start))
        throw Error("Missing or premature payoff " + id);
      for (const [key, value] of flags.get(end.condition ?? "-")!) {
        if (flags.get(gate)?.get(key) !== value)
          throw Error("Payoff unavailable on some paths " + id);
      }
    } else if (payoff !== "-" || +due <= integrated)
      throw Error("Overdue or inconsistent thread " + id);
  }
}
// The outline's promises, checked against the chapters already rewritten.
export function checkThemes(lines: Line[], text = read("writing/THEMES.md")) {
  const through = Number(text.match(/^Rewritten through chapter (\d+)$/m)?.[1]);
  const [beats, threads, secrets] = [6, 4, 3].map((width) =>
    text
      .split("\n")
      .filter(
        (row) =>
          row.startsWith("|") && !/^\| (---|Beat|Thread|Secret)/.test(row),
      )
      // An escaped pipe belongs to a pattern.
      .map((row) =>
        row
          .slice(1, -1)
          .split(/(?<!\\)\|/)
          .map((field) => field.trim().replaceAll("\\|", "|")),
      )
      .filter((row) => row.length === width),
  );
  if (!(through >= 0) || !beats.length || !threads.length || !secrets.length)
    throw Error("Malformed THEMES");
  const byId = new Map(lines.map((l) => [l.id, l]));
  for (const [beat, chapter, who, , status, cited] of beats) {
    if (![...leads, "All"].includes(who as (typeof leads)[number]))
      throw Error("Unknown name in THEMES at " + beat);
    if ((status === "written") !== +chapter <= through)
      throw Error("Theme " + beat + " is " + status + " in chapter " + chapter);
    if (status !== "written") continue;
    for (const id of cited.split(", ")) {
      const line = byId.get(id);
      if (!line || episodeOf(line.scene) + 1 !== +chapter)
        throw Error("Theme " + beat + " has no line " + id + " in its chapter");
    }
  }
  // A thread moves forward, stays in the player's memory and pays off.
  const chapterOf = new Map(beats.map((b) => [b[0], +b[1]]));
  if (chapterOf.size !== beats.length) throw Error("Duplicate beat in THEMES");
  const used = new Set<string>();
  for (const [thread, order] of threads) {
    let last = 0;
    for (const beat of order.split(", ")) {
      const chapter = chapterOf.get(beat);
      if (!chapter) throw Error(thread + " needs missing beat " + beat);
      if (chapter < last) throw Error(thread + " runs backward at " + beat);
      if (last && chapter - last > 9)
        throw Error(thread + " goes quiet before " + beat);
      used.add(beat);
      last = chapter;
    }
    if (last < 19) throw Error(thread + " never pays off");
  }
  for (const [beat] of beats)
    if (!used.has(beat)) throw Error(beat + " belongs to no thread");
  // Nobody is forgotten, now or in the plan.
  for (const who of leads) {
    let last = 0;
    const own = beats.filter((b) => b[2] === who).map((b) => +b[1]);
    for (const chapter of [...own.sort((a, b) => a - b), episodes.length + 1]) {
      if (chapter - last > 4)
        throw Error(who + " has no moment between " + last + " and " + chapter);
      last = chapter;
    }
  }
  for (const [secret, scene, words] of secrets)
    for (const line of lines)
      if (
        line.scene < +scene &&
        new RegExp(words.replaceAll("; ", "|"), "i").test(line.text)
      )
        throw Error("Too early at " + line.id + ": " + secret);
  return {
    through,
    beats,
    threads,
    written: beats.filter((b) => b[4] === "written").length,
    total: beats.length,
    // What the player last saw of each thread, and what comes next.
    touching: (chapter: number) =>
      threads.flatMap(([thread, order, question, ending]) => {
        const own = order
          .split(", ")
          .map((id) => beats.find((b) => b[0] === id)!);
        if (!own.some((b) => +b[1] === chapter)) return [];
        const show = (b?: string[]) =>
          b
            ? `ch ${b[1]} ${b[0]} ${b[3]}` +
              (b[4] === "written"
                ? b[5]
                    .split(", ")
                    .map((id) => `\n      ${id} “${byId.get(id)!.text}”`)
                    .join("")
                : " (not written yet)")
            : "nothing";
        return [
          `${thread} — ${question}`,
          `   Before: ${show(own.filter((b) => +b[1] < chapter).at(-1))}`,
          ...own
            .filter((b) => +b[1] === chapter)
            .map((b) => `   Now: ${show(b)}`),
          `   Next: ${show(own.find((b) => +b[1] > chapter))}`,
          `   Ends: ${ending}`,
        ];
      }),
  };
}
// Every rewritten chapter says what art it needs, with a prompt for each picture.
export function checkArt(
  through: number,
  text = read("writing/ART_NEEDED.md"),
  exists = (file: string) => existsSync("public/assets/" + file),
) {
  const section = text.split(/^## /m).find((s) => s.startsWith("New art"));
  if (!section) throw Error("ART_NEEDED has no section for new art");
  const rows = section
    .split("\n")
    .filter((row) => /^\| (?!---|File|Chapter)/.test(row))
    .map((row) =>
      row
        .slice(1, -1)
        .split("|")
        .map((field) => field.trim()),
    );
  for (let chapter = 1; chapter <= through; chapter++)
    if (!rows.some((r) => r.length === 2 && r[0] === String(chapter) && r[1]))
      throw Error("Nobody has checked what art chapter " + chapter + " needs");
  const wanted = rows.filter((r) => r.length !== 2);
  for (const row of wanted) {
    const [name, scene, purpose, standIn, prompt] = row;
    const file = name.replaceAll("`", "");
    if (
      row.length !== 5 ||
      !/^[\w-]+\.webp$/.test(file) ||
      !(+scene >= 1 && +scene <= 72) ||
      !purpose ||
      !standIn ||
      prompt.length < 80
    )
      throw Error("Incomplete art request for " + name);
    if (exists(file)) throw Error(file + " has arrived. Move its row");
  }
  return wanted.length;
}
// Nothing counts as finished until somebody has read it as it now stands.
export function checkReads(
  lines: Line[],
  { through, beats, threads }: ReturnType<typeof checkThemes>,
  text = read("writing/READ_LOG.md"),
) {
  const rows = text
    .split("\n")
    .filter((row) => /^\| (?!---|Chapter|Thread)/.test(row))
    .map((row) =>
      row
        .slice(1, -1)
        .split("|")
        .map((field) => field.trim()),
    );
  const problems: string[] = [];
  for (let chapter = 1; chapter <= through; chapter++) {
    const code = createHash("sha256")
      .update(
        JSON.stringify(
          lines
            .filter((l) => episodeOf(l.scene) + 1 === chapter)
            .map((l) => [l.id, l.condition, l.speaker, l.text, l.options]),
        ),
      )
      .digest("hex")
      .slice(0, 8);
    const row = rows.find((r) => r.length === 3 && r[0] === String(chapter));
    if (row?.[1] !== code || !row[2])
      problems.push(
        `Chapter ${chapter} has not been read since it last changed (text ${code})`,
      );
  }
  const byId = new Map(lines.map((l) => [l.id, l.text]));
  for (const [thread, order] of threads) {
    const seen = beats.filter(
      (b) => order.split(", ").includes(b[0]) && b[4] === "written",
    );
    if (!seen.length) continue;
    const row = rows.find((r) => r.length === 5 && r[0] === thread);
    if (!row) {
      problems.push("Nobody has followed the thread " + thread);
      continue;
    }
    const [, reached, quoted, thinks, verdict] = row;
    if (+reached < Math.max(...seen.map((b) => +b[1])))
      problems.push(thread + " has moved on since it was read");
    if (verdict !== "clear" || !thinks)
      problems.push(thread + " is not clear to the reader");
    const quotes = [...quoted.matchAll(/(\d+-\d+) “(.+?)”(?=;|$)/g)];
    for (const [, id, words] of quotes)
      if (words.split(" ").length < 4 || !byId.get(id)?.includes(words))
        problems.push(thread + " misquotes " + id);
    for (const b of seen)
      if (!b[5].split(", ").some((id) => quotes.some((q) => q[1] === id)))
        problems.push(thread + " has no quote for " + b[0]);
  }
  if (problems.length)
    throw Error("Read the story first.\n  " + problems.join("\n  "));
}
// Words and paths per chapter. Every line has one gate, so each decision adds
// its own words and the shortest and longest runs can be summed decision by
// decision. Early endings are left out.
export function measure(lines: Line[], episode: number) {
  const { first, last } = episodes[episode];
  const here = lines.filter((l) => l.scene >= first && l.scene <= last);
  const words = (gate?: string) =>
    here
      .filter((l) => l.condition === gate && !l.board && !l.ending)
      .reduce((n, l) => n + l.text.trim().split(/\s+/).length, 0);
  type Span = { min: number; max: number; count: number; seen: boolean };
  const under = (gate?: string): Span => {
    let { min, max, count, seen } = {
      min: words(gate),
      max: words(gate),
      count: 1,
      seen: here.some((l) => l.condition === gate),
    };
    const forks = lines
      .filter((l) => l.choice && l.scene <= last && l.condition === gate)
      .map((l) => ({
        ids: l.options.map((o) => o.id),
        asked: l.scene >= first,
      }));
    for (const id of Object.keys(routes))
      if (gate === id)
        forks.push({
          ids: [routes[id].toLowerCase() + "win", "fellshort"],
          asked: false,
        });
    for (const { ids, asked } of forks) {
      const spans = ids.map(under);
      if (!asked && !spans.some((s) => s.seen)) continue;
      min += Math.min(...spans.map((s) => s.min));
      max += Math.max(...spans.map((s) => s.max));
      const quiet = asked ? [] : spans.filter((s) => !s.seen);
      count *=
        spans.reduce((n, s) => n + (quiet.includes(s) ? 0 : s.count), 0) +
        (quiet.length ? 1 : 0);
      seen = true;
    }
    return { min, max, count, seen };
  };
  let { min, max, count } = under(undefined);
  // Gates that follow from several answers. Each group is one or the other.
  for (const group of [
    ["won", "fellshort"],
    ["akanewin", "notakanewin"],
    ["rinacrowned", "hikaricrowned", ""],
    ["notclose", ...leads.map((name) => name.toLowerCase() + "close")],
    ["notcollapse"],
  ]) {
    const sizes = group.map((id) => (id && id !== "akanewin" ? words(id) : 0));
    min += Math.min(...sizes);
    max += Math.max(...sizes);
  }
  // Whoever he chose, the lines for the other four appear.
  const others = leads.map((helped) =>
    leads
      .filter((name) => name !== helped)
      .reduce((n, name) => n + words("not" + name.toLowerCase()), 0),
  );
  min += Math.min(...others);
  max += Math.max(...others);
  // A line that needs two answers can only make the longest run longer.
  for (const gate of new Set(here.map((l) => l.condition)))
    if (gate?.includes("&")) max += words(gate);
  const total = here.reduce(
    (n, l) => n + (l.board || l.ending ? 0 : l.text.trim().split(/\s+/).length),
    0,
  );
  return { min, max, count, total };
}
export function ledger(lines: Line[]) {
  const summary = episodes.map((_, i) => {
    const { min, max, count, total } = measure(lines, i);
    return (
      `Chapter ${i + 1} has ${count.toLocaleString("en-US", { useGrouping: false })} ${i ? "distinct paths, counting only earlier answers it reacts to," : "choice sequences"} and ` +
      `${min}–${max} words per run. Across alternatives there are ${total} words of dialogue and narration.`
    );
  });
  const output = [
    "# Playable decision ledger",
    "",
    "Generated by npm run writing:sync. Change the script to update this file.",
    "",
    summary.join(" ") +
      " Counts exclude menu labels, speaker names and standings.",
    "",
    "Each row lists the prompt, the option needed to see it, the saved value and every line directly gated by that value. Follow nested prompts for further consequences. Score lists hidden bond points. Support moves Akane’s rank in Act I. Future obligations live in [the thread register](PLOT_THREADS.md).",
    "",
    "| Prompt | Requires | Saved decision | Menu | Direct consequences | Score |",
    "| --- | --- | --- | --- | --- | --- |",
  ];
  for (const l of lines) {
    if (!l.choice) continue;
    for (const o of l.options) {
      const gated = lines.filter((line) => line.condition === o.id);
      const task =
        l.choice === "task" ? tasks[o.id as keyof typeof tasks] : null;
      if (l.choice === "task" && !task)
        throw Error("Missing task score " + o.id);
      output.push(
        "| " +
          [
            l.id,
            l.condition ?? "-",
            l.choice + "=" + o.id,
            o.label,
            gated.map((g) => g.id).join(", "),
            [bonds[o.id]?.join(" +"), task && "support +" + task.points]
              .filter(Boolean)
              .join(", ") || "—",
          ].join(" | ") +
          " |",
      );
    }
  }
  return output.join("\n") + "\n";
}

// Keep the exact source text visible when reviewing a changed continuity claim.
export function excerpts(
  lines: Line[],
  threads: string[][],
  facts: string[][],
) {
  const ids = new Set([
    ...threads.flatMap((row) => [row[1], row[5]]),
    ...facts.map((row) => row[0]),
  ]);
  return [
    "# Evidence excerpts",
    "",
    "Generated from the current thread and witness citations. Compare changed lines against the corresponding claims before accepting an update.",
    "",
    ...lines
      .filter((l) => ids.has(l.id))
      .map(
        (l) =>
          "**" +
          l.id +
          "** " +
          (l.condition ? "[" + l.condition + "] " : "") +
          (l.narration ? "Dave (narration)" : l.speaker) +
          " — " +
          l.text +
          "\n",
      ),
  ].join("\n");
}
