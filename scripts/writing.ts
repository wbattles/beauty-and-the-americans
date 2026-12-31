import { existsSync, readFileSync, writeFileSync } from "node:fs";
import {
  excerpts,
  branches,
  checkArt,
  checkEvidence,
  checkReads,
  checkThemes,
  choices,
  ledger,
  manuscript,
  table,
} from "./continuity";
function main() {
  const [command, chapter, ...args] = process.argv.slice(2);
  const lines = manuscript();
  const threads = table("PLOT_THREADS", 7),
    facts = table("continuity/KNOWLEDGE", 4),
    cards = table("chapters/INDEX", 5);
  checkEvidence(lines, threads, facts, cards);
  const themes = checkThemes(lines);
  const file = "writing/DECISIONS.md",
    expected = ledger(lines);
  const citations = "writing/continuity/EVIDENCE.md";
  const quotes = excerpts(lines, threads, facts);
  if (command === "sync") {
    writeFileSync(file, expected);
    writeFileSync(citations, quotes);
  }
  if (!existsSync(citations) || readFileSync(citations, "utf8") !== quotes)
    throw Error(
      "Cited lines changed. Check thread and witness claims, then run npm run writing:sync.",
    );
  if (!existsSync(file) || readFileSync(file, "utf8") !== expected)
    throw Error(
      "Decision ledger is stale. Run npm run writing:sync and review the changes.",
    );
  if (command === "check") checkReads(lines, themes);
  const art = command === "check" ? checkArt(themes.through) : 0;
  if (command === "check" || command === "sync") {
    console.log(
      `Themes: ${themes.written} of ${themes.total} moments written, through chapter ${themes.through}.`,
    );
    if (art) console.log(`New art waiting to be made: ${art} pictures.`);
    console.log(expected.split("\n")[4]);
    console.log(
      cards.length +
        " chapter cards, " +
        facts.length +
        " knowledge entries, " +
        threads.filter((t) => t[4] !== "resolved").length +
        " active threads.",
    );
    return;
  }
  if (command !== "brief") throw Error("Use check, sync or brief");
  const card = cards.find((c) => c[0] === chapter);
  if (!card)
    throw Error("Choose an existing chapter, e.g. npm run writing:brief -- 2");
  const paths = branches(lines);
  const matches = paths.select(args);
  const chosen = new Map(
    args.flatMap((arg) => [...paths.flags.get(arg.split("=")[1])!]),
  );
  for (const l of lines) {
    if (l.choice && chosen.has(l.choice)) {
      const selection = chosen.get(l.choice);
      const option = l.options.find((o) => o.id === selection)!;
      console.log(l.choice + "=" + option.id, "—", option.label);
    }
  }
  console.log(card.join(" · "));
  console.log(
    "Read writing/acts/ACT_" + card[1] + ".md and writing/CURRENT_PROGRESS.md.",
  );
  const sheet = "writing/chapters/" + chapter.padStart(2, "0") + ".md";
  if (existsSync(sheet)) console.log(readFileSync(sheet, "utf8"));
  if (card[2] === "playable") {
    console.log(
      "Use the script for this chapter. The witness list below includes its ending.",
    );
  }
  console.log(
    "\nConditions in brackets are alternatives. A dash applies to every path.",
  );
  console.log("\nStory threads in this chapter");
  for (const row of themes.touching(+chapter)) console.log(row);
  console.log("\nCommitments due through this chapter");
  for (const [id, source, gate, due, status, , text] of threads) {
    if (status !== "resolved" && +due <= +chapter && matches(gate))
      console.log(id, source, "[" + gate + "]", text);
  }
  console.log("\nEarlier answers that return in this chapter");
  for (const [id, due, text] of choices())
    if (due === chapter && matches(id)) console.log("[" + id + "]", text);
  console.log("\nConfirmed knowledge through the playable script");
  for (const [id, gate, who, text] of facts) {
    if (matches(gate)) console.log(id, "[" + gate + "]", who + " — " + text);
  }
}
try {
  main();
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
