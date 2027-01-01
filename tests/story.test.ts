import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import {
  advance,
  cast,
  dressed,
  endings,
  proceed,
  rank,
  restart,
  score,
  settle,
  soundtrack,
  pictures,
  portrait,
  photoAssets,
  start,
  tasks,
  type Task,
} from "../src/engine/game";
import { manuscript, measure } from "../scripts/continuity";
const lines = manuscript();
const visited = new Set();
for (const arrival of ["quiet", "adventure", "together"])
  for (const reply of ["apology", "honest", "restart"])
    for (const task of Object.keys(tasks)) {
      test([arrival, reply, task].join(" "), () => {
        const pick = ["quiet", "adventure", "together"].indexOf(arrival);
        const choices: Record<string, string> = { arrival, reply, task };
        let s = start(lines),
          words = 0;
        for (let i = 0; i < lines.length && !s.finished; i++) {
          const l = lines.find((l) => l.id === s.id)!;
          visited.add(l.id);
          if (!l.board) words += l.text.split(/\s+/).length;
          if (l.choice) {
            assert.equal(l.options.length, l.choice === "task" ? 5 : 3);
            assert.equal(advance(lines, s), s);
            choices[l.choice] ??= l.options[pick].id;
          }
          s = advance(
            lines,
            JSON.parse(JSON.stringify(s)),
            l.choice ? choices[l.choice] : undefined,
          );
        }
        assert.ok(s.finished);
        assert.deepEqual(s.flags, choices);
        assert.equal(Object.keys(s.flags).length, 9);
        assert.equal(rank(s.support), task === "booth" ? 4 : 5);
        assert.deepEqual(s.affection, score(choices).affection);
        assert.ok(s.affection[tasks[task as Task].person] >= 2);
        const end = s.history.slice(-32).join(" ");
        assert.match(
          end,
          reply === "restart"
            ? /timed you/
            : reply === "honest"
              ? /second opinion/
              : /appreciated the apology/,
        );
        assert.match(
          end,
          {
            intro: /keeping that line/,
            tea: /first question/,
            booth: /Collecting my favor/,
            walk: /hole in the middle of my tour/,
            paper: /before anybody else does/,
          }[task as Task],
        );
        assert.match(
          end,
          [/one piece/, /ask you first/, /doubled her staff/][pick],
        );
        assert.ok(words >= 3000 && words <= 4000);

        const place = rank(s.support);
        s = proceed(lines, s)!;
        const from = s.history.length;
        for (let i = 0; i < lines.length && !s.finished; i++) {
          const l = lines.find((l) => l.id === s.id)!;
          visited.add(l.id);
          if (l.choice) choices[l.choice] ??= l.options[pick].id;
          s = advance(lines, s, l.choice ? choices[l.choice] : undefined);
        }
        assert.ok(s.finished);
        assert.equal(s.scene, 11);
        assert.equal(Object.keys(s.flags).length, 15);
        assert.equal(rank(s.support), place);
        assert.deepEqual(s.affection, score(choices).affection);
        const second = s.history.slice(from).join(" ");
        // Promises made in Chapter 1 appear on their own path and no other.
        for (const [option, payoff] of [
          ["honest", /You’re the second opinion/],
          ["intro", /I want my twenty minutes back/],
          ["tea", /Ken — You found my wallet/],
          ["booth", /Fifteen\. We’re even/],
          ["walk", /come by the desk at nine/],
          ["paper", /still my spot/],
          ["rehearse", /That’s the microphone/],
          ["first", /how long does it take you to get home/],
          ["feedback", /You told me a minute/],
          ["shoes", /So that’s what you like/],
          ["date", /holding the other fifteen/],
          ["limits", /bench was already here/],
        ] as const)
          assert.equal(
            payoff.test(second),
            Object.values(choices).includes(option),
            option,
          );

        s = proceed(lines, s)!;
        const opened = s.history.length;
        for (let i = 0; i < lines.length && !s.finished; i++) {
          const l = lines.find((l) => l.id === s.id)!;
          visited.add(l.id);
          // Five messages, so each afternoon answers a different one.
          if (l.choice)
            choices[l.choice] ??=
              l.options[
                l.choice === "message" ? Object.keys(tasks).indexOf(task) : pick
              ].id;
          s = advance(lines, s, l.choice ? choices[l.choice] : undefined);
        }
        assert.ok(s.finished);
        assert.equal(s.scene, 15);
        assert.equal(proceed(lines, s)!.id, "16-002");
        assert.equal(Object.keys(s.flags).length, 20);
        assert.equal(rank(s.support), place);
        const third = s.history.slice(opened).join(" ");
        for (const [option, alibi] of [
          ["intro", /with the information board/],
          ["tea", /Yumi — He was with me/],
          ["booth", /Rina — He was with me/],
          ["walk", /Emiko — He was with me/],
          ["paper", /Hikari — He was with me/],
        ] as const)
          assert.equal(alibi.test(third), option === task, option);
      });
    }
test("Act I lines reachable and art present", () => {
  assert.equal(visited.size, lines.filter((l) => l.scene < 16).length);
  for (const l of lines) {
    assert.ok(existsSync("public/assets/" + l.bg + ".webp"));
    if (l.actor !== "-")
      assert.ok(existsSync("public/assets/" + portrait(l) + ".webp"));
  }
});

test("each cast member uses every everyday expression in playable dialogue", () => {
  for (const actor of ["Akane", "Emiko", "Hikari", "Will", "Rina", "Yumi"]) {
    const moods = new Set(
      lines
        .filter(
          (line) => line.actor === actor && !line.board && visited.has(line.id),
        )
        .map((line) => line.mood),
    );
    assert.equal(moods.size, actor === "Akane" ? 9 : 8, actor);
    assert.equal(moods.has("angry"), actor === "Akane", actor);
  }
});

test("every complete choice sequence stays inside the chapter word budget", () => {
  const one = measure(lines, 0);
  assert.equal(one.count, 3 ** 7 * 5 * 3);
  assert.ok(one.min >= 3000 && one.max <= 4000);
  const two = measure(lines, 1);
  assert.ok(two.min >= 1800 && two.max <= 3000);
  const three = measure(lines, 2);
  assert.ok(three.min >= 1500 && three.max <= 3000);
});

test("a run finished before Chapter 2 existed continues with its answers", () => {
  const flags = {
    window: "clock",
    arrival: "quiet",
    reply: "honest",
    volunteer: "ask",
    portrait: "trick",
    task: "tea",
    shift: "schedule",
    mic: "first",
  };
  const old = {
    ...start(lines),
    scene: 6,
    id: "6-033",
    flags,
    ...score(flags),
    history: ["kept"],
    finished: true,
  };
  const next = proceed(lines, old)!;
  assert.equal(next.id, "7-002");
  assert.equal(next.finished, false);
  assert.equal(old.finished, true);
  assert.deepEqual(next.flags, flags);
  assert.deepEqual(next.history, ["kept"]);
  assert.equal(proceed(lines, next), null);
  // Replaying Chapter 2 discards its answers without scoring the task twice.
  const again = restart(lines, {
    ...next,
    scene: 11,
    flags: { ...flags, slip: "pass" },
  });
  assert.equal(again.id, "7-002");
  assert.deepEqual(again.flags, flags);
  assert.equal(again.support, 1);
  assert.deepEqual(again.affection, old.affection);
  assert.equal(restart(lines, old).id, lines[0].id);
});

test("every delivered picture is used", () => {
  const used = new Set([
    "title",
    ...Object.values(pictures),
    ...lines.map((l) => l.bg),
    ...lines.flatMap((l) => photoAssets(l.photos)),
    ...lines.filter((l) => l.actor !== "-").map(portrait),
    // The gallery shows every outfit, including expressions no scene needs.
    ...cast.flatMap((name) =>
      ["festival", "beach", "final"].flatMap((outfit) =>
        dressed.map((mood) => [name, outfit, mood].join("-")),
      ),
    ),
  ]);
  for (const id of Object.keys(endings))
    assert.ok(existsSync("public/assets/" + pictures[id] + ".webp"), id);
  const unused = readdirSync("public/assets")
    .filter((f) => f.endsWith(".webp"))
    .map((f) => f.slice(0, -5))
    .filter((f) => !used.has(f));
  assert.deepEqual(unused, []);
});

test("Emiko and Yumi are heard of before they are seen", () => {
  const at = (id: string) => lines.find((l) => l.id === id)!;
  assert.equal(at("4-002").actor, "-");
  assert.equal(at("4-003").actor, "Emiko");
  assert.match(at("4-003").text, /girl in yellow/);
  assert.equal(at("4-027").actor, "-");
  assert.equal(at("4-028").actor, "Yumi");
  assert.match(at("4-028").text, /Small sips/);
  // Yumi is not on stage in Chapter 1 before then.
  const before = lines.slice(0, lines.indexOf(at("4-028")));
  assert.ok(before.every((l) => l.actor !== "Yumi"));
});

test("all five photographs are shown at the board", () => {
  const shown = lines.flatMap((l) => (l.scene === 2 && l.photos) || []);
  assert.equal(shown[0], "all");
  for (const name of ["Rina", "Hikari", "Emiko", "Yumi", "Akane"])
    assert.ok(shown.includes(name), name);
});

test("every line has music and every piece is used", () => {
  const used = new Set(lines.map(soundtrack));
  for (const name of used)
    assert.ok(existsSync("public/assets/" + name + ".mp3"), name);
  const pieces = readdirSync("public/assets").filter(
    (f) => f.endsWith(".mp3") && f !== "click.mp3",
  );
  assert.equal(used.size, pieces.length);
});

test("a save on a deleted line reopens its scene", () => {
  const held = { ...start(lines), scene: 2, id: "2-008" };
  assert.equal(settle(lines, held)?.id, "2-002");
  const kept = { ...held, id: "2-012" };
  assert.equal(settle(lines, kept), kept);
  assert.equal(settle(lines, { ...held, scene: 99, id: "99-001" }), null);
});

test("Hikari uses no contractions and Will leaves room for others", () => {
  for (const l of lines)
    if (l.speaker === "Hikari" && !/[“”]/.test(l.text))
      assert.doesNotMatch(l.text, /\b\w+(n’t|’(m|re|ve|ll|d))\b/, l.id);
  const said = (name: string) => lines.filter((l) => l.speaker === name).length;
  assert.ok(said("Will") < said("Akane") / 2);
});
