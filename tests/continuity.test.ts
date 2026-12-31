import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  branches,
  checkArt,
  checkEvidence,
  checkReads,
  checkThemes,
  manuscript,
  table,
} from "../scripts/continuity";
import {
  advance,
  askAt,
  available,
  bonds,
  conditions,
  crownAt,
  leads,
  proceed,
  routes,
  score,
  standings,
  start,
  type Lead,
  type Line,
  type Run,
} from "../src/engine/game";

const lines = manuscript();
const threads = table("PLOT_THREADS", 7),
  facts = table("continuity/KNOWLEDGE", 4),
  cards = table("chapters/INDEX", 5);
test("a conditional memory implies its parent and excludes other afternoons", () => {
  const { select } = branches(lines);
  const match = select(["shift=company", "mic=first"]);
  for (const id of ["-", "tea", "company", "first", "honest"])
    assert.ok(match(id));
  for (const id of ["date", "booth", "intro", "schedule", "rehearse"])
    assert.ok(!match(id));
  assert.throws(() => select(["task=tea", "favor=limits"]), /Contradictory/);
  assert.throws(() => select(["shift=booth"]), /Unknown/);
});
test("unknown names, missing evidence and private facts on common paths fail", () => {
  assert.throws(
    () =>
      checkEvidence(
        [{ ...lines[0], speaker: "Hina" }, ...lines.slice(1)],
        threads,
        facts,
        cards,
      ),
    /Check name/,
  );
  for (const [id, gate, message] of [
    ["8-999", "-", "Unknown evidence"],
    ["5-071", "-", "Gate mismatch"],
  ]) {
    assert.throws(
      () =>
        checkEvidence(
          lines,
          threads,
          [...facts, [id, gate, "Dave", "test"]],
          cards,
        ),
      new RegExp(message),
    );
  }
});
test("payoffs must occur later and on all paths that received the promise", () => {
  const sample = ["PT-999", "3-002", "-", "1", "resolved", "6-035", "test"];
  const validate = () =>
    checkEvidence(lines, [...threads, sample], facts, cards);
  assert.throws(validate, /unavailable/);
  sample[5] = "1-002";
  assert.throws(validate, /premature/);
  sample[4] = "open";
  sample[5] = "-";
  assert.throws(validate, /Overdue/);
});
type Pick = (line: Line, options: Line["options"]) => string;
function play(pick: Pick) {
  let run: Run = start(lines);
  const seen: string[] = [];
  for (;;) {
    const line = lines.find((l) => l.id === run.id)!;
    seen.push(line.id);
    if (line.ending) return { run, seen, ending: line.ending };
    if (run.finished) {
      run = proceed(lines, run)!;
      continue;
    }
    run = advance(
      lines,
      run,
      line.choice ? pick(line, available(line, run.flags)) : undefined,
    );
    if (run.finished && !lines.find((l) => l.id === run.id)!.ending) {
      const next = proceed(lines, run);
      assert.ok(next, "stuck at " + run.id);
      run = next;
    }
  }
}
const wrecks = ["packs", "overrule", "overruleagain"];
const worth = (id: string, who: Lead) =>
  bonds[id]?.[0] === who || bonds[id]?.[0] === "helped" ? bonds[id][1] : 0;
// Reads her well, or goes through the motions once she has been chosen.
const pursue =
  (who: Lead, care: boolean): Pick =>
  (line, options) => {
    const safe = options.filter((o) => !wrecks.includes(o.id));
    if (line.choice === "route")
      return safe.find((o) => routes[o.id] === who)!.id;
    const best = [...safe].sort((a, b) => worth(b.id, who) - worth(a.id, who));
    const early = line.scene < 20;
    return care || early ? best[0].id : best.at(-1)!.id;
  };
test("each of the five can be helped to win and is the one Dave gets", () => {
  for (const who of leads) {
    const name = who.toLowerCase();
    const won = play(pursue(who, true));
    assert.equal(won.ending, name + "win");
    assert.ok(standings(won.run)[0].startsWith(who));
    const lost = conditions({ ...won.run.flags, route: "help" + name });
    assert.ok(lost.has("won") && !lost.has("fellshort"));
    // The player's choice decides, whoever else is close.
    for (const other of leads)
      assert.equal(
        won.seen.some((id) =>
          lines
            .find((l) => l.id === id)!
            .condition?.split("&")
            .includes(other.toLowerCase() + "win"),
        ),
        other === who,
      );
  }
});
test("a careless Dave loses her and still has Will", () => {
  const { run, ending } = play((line, options) => {
    if (line.choice === "route") return "helpakane";
    return options
      .filter((o) => !wrecks.includes(o.id))
      .sort((a, b) => worth(a.id, "Akane") - worth(b.id, "Akane"))[0].id;
  });
  assert.equal(ending, "fellshort");
  assert.ok(score(run.flags).affection.Akane < crownAt.Akane);
  assert.ok(!standings(run)[0].startsWith("Akane"));
});
test("overriding her twice and boarding the plane each take a warned choice", () => {
  const stubborn =
    (...go: string[]): Pick =>
    (line, options) =>
      options.find((o) => go.includes(o.id))?.id ??
      pursue("Akane", true)(line, options);
  assert.equal(play(stubborn("overrule", "overruleagain")).ending, "collapse");
  assert.equal(play(stubborn("overrule")).ending, "akanewin");
  assert.equal(play(stubborn("overruleagain")).ending, "akanewin");
  assert.equal(play(stubborn("packs", "boarding")).ending, "boarding");
  assert.equal(play(stubborn("packs", "turnback")).ending, "akanewin");
});
test("only somebody close enough asks for help, and Akane always does", () => {
  const ask = lines.find((l) => l.choice === "route")!;
  const ids = (flags: Record<string, string>) =>
    available(ask, flags).map((o) => o.id);
  assert.deepEqual(ids({}), ["helpakane"]);
  const flags = { task: "tea", shift: "company", partner: "withyumi" };
  assert.ok(score(flags).affection.Yumi < askAt);
  assert.deepEqual(ids(flags), ["helpakane"]);
  assert.deepEqual(
    ids({ ...flags, closeyumi: "trade", evening: "rideyumi", local: "dinner" }),
    ["helpakane", "helpyumi"],
  );
});
test("no choice outside the fireworks ever hides an option", () => {
  for (const line of lines)
    if (line.choice && line.choice !== "route")
      assert.equal(available(line, {}).length, line.options.length);
});
test("every line can be reached on some path", () => {
  let seed = 11;
  const roll = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const visited = new Set<string>();
  for (let n = 0; n < 1500; n++) {
    const who = leads[n % 5];
    const flags: Record<string, string> = {};
    let held = conditions(flags);
    const wild = n % 3 === 0;
    for (const line of lines) {
      if (line.condition?.split("&").some((id) => !held.has(id))) continue;
      visited.add(line.id);
      if (line.ending) break;
      if (!line.choice) continue;
      const all = available(line, flags);
      const options = wild
        ? all
        : all.filter((o) => !wrecks.includes(o.id) || roll() < 0.1);
      const own = options.filter((o) => worth(o.id, who));
      const from = own.length && roll() < 0.7 ? own : options;
      flags[line.choice] = from[Math.floor(roll() * from.length)].id;
      held = conditions(flags);
    }
  }
  assert.deepEqual(
    lines.filter((l) => !visited.has(l.id)).map((l) => l.id),
    [],
  );
});

test("the theme checklist catches missing moments, forgotten women and early secrets", () => {
  const text = readFileSync("writing/THEMES.md", "utf8");
  checkThemes(lines, text);
  const through = Number(text.match(/through chapter (\d+)/)![1]);
  const fails = (changed: string, message: RegExp, script = lines) => {
    assert.throws(() => checkThemes(script, changed), message);
  };
  fails(
    text.replace(
      `through chapter ${through}`,
      `through chapter ${through + 1}`,
    ),
    /is planned in chapter/,
  );
  fails(text.replace("3-018", "7-002"), /has no line 7-002/);
  fails(text.replace("3-018", "3-999"), /has no line 3-999/);
  fails(
    text.replace(/^(\| Y[68] \| \d+ \| )Yumi/gm, "$1All"),
    /Yumi has no moment/,
  );
  fails(text.replace("| A1, A4, A13, A22 |", "| A1, A22 |"), /goes quiet/);
  fails(text.replace("| A1, A4, A13, A22 |", "| A4, A1, A22 |"), /backward/);
  fails(text.replace("| A1, A4, A13, A22 |", "| A1, A4 |"), /never pays off/);
  fails(text.replace(", R20, R23 |", ", R20 |"), /R23 belongs to no thread/);
  const early = lines.map((line) =>
    line.id === "3-020" ? { ...line, text: "My mother won." } : line,
  );
  fails(text, /Too early at 3-020/, early);
});

test("a finished chapter has to be read again after it changes", () => {
  const now = checkThemes(lines);
  // The sample log below quotes only the watch's first moment.
  const later = ["A4", "A13", "A22"];
  const themes = {
    ...now,
    beats: now.beats.map((b) =>
      later.includes(b[0]) ? [...b.slice(0, 4), "planned", "-"] : b,
    ),
  };
  const problems = (log: string, script = lines) => {
    try {
      checkReads(script, themes, log);
      return "";
    } catch (error) {
      return (error as Error).message;
    }
  };
  const code = (script = lines) =>
    problems("", script).match(/Chapter 1 .*text (\w+)/)![1];
  const edited = lines.map((line) =>
    line.id === "3-018" ? { ...line, text: line.text + " Really." } : line,
  );
  assert.notEqual(code(), code(edited));
  const log = (quote: string, verdict = "clear") =>
    `| 1 | ${code()} | Fine. |\n| The ugly watch | 24 | 3-018 “${quote}” | Odd. | ${verdict} |`;
  const good = problems(log("It runs four minutes slow"));
  assert.doesNotMatch(good, /Chapter 1 has not|The ugly watch/);
  assert.match(
    problems(log("It runs four minutes slow"), edited),
    /Chapter 1 has/,
  );
  assert.match(problems(log("It runs five minutes slow")), /misquotes 3-018/);
  assert.match(
    problems(log("It runs four minutes slow", "unclear")),
    /The ugly watch is not clear/,
  );
});

test("every finished chapter has its art written down with a prompt", () => {
  const none = () => false;
  const text = (request: string) =>
    `## New art\n${request}\n| 1 | Nothing new. |\n## Later\n| 2 | No. |`;
  const prompt = "A woman of about fifty in a navy dress. ".repeat(3);
  const good = `| \`Mother-happy.webp\` | 67 | She shouts | No portrait | ${prompt} |`;
  assert.equal(checkArt(1, text(good), none), 1);
  assert.throws(() => checkArt(2, text(good), none), /art chapter 2 needs/);
  assert.throws(() => checkArt(1, text(good), () => true), /has arrived/);
  for (const [from, to] of [
    [prompt, "A woman."],
    ["67", "99"],
    ["No portrait", ""],
  ])
    assert.throws(
      () => checkArt(1, text(good.replace(from, to)), none),
      /Incomplete art request/,
    );
});
