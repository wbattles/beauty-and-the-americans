import { test, expect, type Page } from "@playwright/test";
import { manuscript } from "../scripts/continuity";
async function advanceTo(page: Page, target: string) {
  for (let i = 0; i < 240; i++) {
    if (await page.locator(target).count()) return;
    await page.keyboard.press("ArrowRight");
  }
  throw Error("Did not reach " + target);
}
for (const [n, name] of ["intro", "tea", "booth", "walk", "paper"].entries()) {
  const i = n % 3;
  test("fresh " + name, async ({ page }) => {
    if (i === 1) await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await page.getByText("Start game").click();
    for (const choice of [1, 2, i + 1, 2, i + 1, 3, n + 1, i + 1]) {
      await advanceTo(page, ".choices");
      await page.keyboard.press(String(choice));
    }
    await advanceTo(page, ".stage>.board");
    await expect(page.locator(".akane b")).toHaveText(n === 2 ? "4" : "5");
    await advanceTo(page, ".choices");
    await page.keyboard.press(String(i + 1));
    await advanceTo(page, ".ending");
    await expect(page.getByText("Replay chapter")).toBeVisible();
    await page.getByText("Return to title").click();
    await expect(page.locator(".cover")).toContainText("CHAPTER 02");
    await page.getByRole("button", { name: "Continue" }).click();
    await expect(page.locator(".words")).toContainText("four hours");
    for (let step = 0; step < 6; step++) {
      await advanceTo(page, ".choices");
      await page.keyboard.press(String(i + 1));
    }
    await advanceTo(page, ".ending");
    await expect(page.locator(".ending")).toContainText("CHAPTER 02 COMPLETE");
    await page.getByText("Replay chapter").click();
    await expect(page.locator(".words")).toContainText("four hours");
  });
}
for (const width of [375, 1280])
  test("manual saves and alternate paths " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 760 });
    await page.goto("/");
    await page.getByText("Start game").click();
    const pick = async (i: number) => {
      await advanceTo(page, ".choices");
      await page.locator(".choices button").nth(i).click();
    };
    const store = async (n: number) => {
      await advanceTo(page, ".choices");
      await page.locator('[title="Save game"]').click();
      await page.locator(".slot").nth(n).click();
    };
    const restore = async (n: number) => {
      await page.reload();
      await page.getByText("Load game").click();
      await page.locator(".slot").nth(n).click();
      await expect(page.locator(".choices")).toBeVisible();
    };
    await pick(0);
    await pick(1);
    await store(1);
    await pick(0);
    await expect(page.locator(".words")).toContainText("sorry");
    await restore(1);
    await pick(1);
    await expect(page.locator(".words")).toContainText("Honestly");
    await pick(1);
    await pick(2);
    await pick(2);
    await store(2);
    await pick(2);
    await pick(1);
    await pick(2);
    await advanceTo(page, ".ending");
    await restore(2);
    await pick(0);
    await pick(0);
    await pick(0);
    await advanceTo(page, ".ending");
    const s = await page.evaluate(() =>
      JSON.parse(localStorage["beauty.v1.Autosave"]),
    );
    expect(s.support).toBe(1);
    // Honest reply, task and its first wording, first microphone answer.
    expect(s.affection).toEqual({
      Akane: 5,
      Yumi: 0,
      Rina: 0,
      Emiko: 0,
      Hikari: 0,
    });
    expect(s.history.join(" ")).toContain("second opinion you offered");
  });
test("an existing finished save opens Chapter 2", async ({ page }) => {
  await page.addInitScript(() => {
    const run = {
      version: 1,
      scene: 6,
      id: "6-033",
      flags: { arrival: "quiet", reply: "honest", task: "booth", mic: "first" },
      support: 2,
      affection: { Akane: 0, Yumi: 0, Rina: 2 },
      route: "undecided",
      history: [],
      finished: true,
    };
    localStorage["beauty.v1.Slot 1"] = JSON.stringify(run);
  });
  await page.goto("/");
  await expect(page.getByText("Start game")).toBeVisible();
  await page.getByText("Load game").click();
  await expect(page.locator(".slot").nth(1)).toContainText(
    "Chapter 1 complete",
  );
  await page.locator(".slot").nth(1).click();
  await page.getByText("Continue to Chapter 2").click();
  // The seeded save predates dialogue scoring. Its answers are scored on load.
  const loaded = await page.evaluate(() =>
    JSON.parse(localStorage["beauty.v1.Autosave"]),
  );
  expect(loaded.affection).toMatchObject({ Akane: 2, Rina: 2, Hikari: 0 });
  for (let i = 0; i < 2; i++) await page.keyboard.press("ArrowRight");
  await expect(page.locator(".words")).toContainText("Rina was on the bench");
});
test("five afternoon choices stay on screen", async ({ page }) => {
  for (const [width, height] of [
    [1280, 760],
    [390, 844],
    [375, 667],
    [667, 375],
  ]) {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await page.evaluate(() => {
      localStorage["beauty.v1.Slot 1"] = JSON.stringify({
        version: 1,
        scene: 4,
        id: "4-057",
        flags: {},
        route: "undecided",
        history: [],
        finished: false,
      });
    });
    await page.reload();
    await page.getByText("Load game").click();
    await page.locator(".slot").nth(1).click();
    const options = page.locator(".choices button");
    await expect(options).toHaveCount(5);
    const header = await page.locator("header button").boundingBox();
    const first = await options.first().boundingBox();
    // Short landscape screens hide the header while replies are showing.
    expect(first!.y).toBeGreaterThanOrEqual(
      header ? header.y + header.height : 0,
    );
  }
});
test("typewriter, tap, and skip stop at unread text", async ({ browser }) => {
  const page = await browser.newPage({
    reducedMotion: "no-preference",
    hasTouch: true,
    viewport: { width: 390, height: 844 },
  });
  await page.goto("http://localhost:4173");
  await page.getByText("Start game").tap();
  await expect(page.locator(".words")).not.toHaveText(
    "I came to Japan with three goals.",
  );
  await page.locator(".words").tap();
  await expect(page.locator(".words")).toHaveText(
    "I came to Japan with three goals.",
  );
  await page.locator(".words").tap();
  await page.locator('[title="Title"]').tap();
  await page.getByText("New game").tap();
  await page.getByText("Start new game").tap();
  await page.locator('[title="Skip read lines"]').tap();
  await expect(page.locator(".words")).toContainText("One, learn");
  await expect(page.locator('[title="Skip read lines"]')).toBeDisabled();
  await page.close();
});

test("outfits stay out of the gallery until they have been worn", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByText("Gallery").click();
  await expect(page.locator(".portraits")).toContainText("1 / 9");
  await expect(page.getByRole("button", { name: "Mrs. Ito" })).toHaveCount(0);
  await expect(page.locator(".portraits")).toContainText("New outfits appear");
  await page.evaluate(() =>
    localStorage.setItem("beauty.v1.read", JSON.stringify(["38-002"])),
  );
  await page.reload();
  await page.getByText("Gallery").click();
  await expect(page.locator(".portraits")).toContainText("1 / 13");
  await page.getByLabel("Previous portrait").click();
  await expect(page.locator(".preview img")).toHaveAttribute("src", /beach/);
});

test("browse all cast portraits", async ({ page }) => {
  await page.addInitScript(() =>
    localStorage.setItem(
      "beauty.v1.read",
      JSON.stringify(["38-002", "40-002", "65-025", "66-002"]),
    ),
  );
  await page.goto("/");
  await page.getByText("Gallery").click();
  for (const name of [
    "Akane",
    "Emiko",
    "Hikari",
    "Will",
    "Rina",
    "Yumi",
    "Mrs. Ito",
  ]) {
    await page.getByRole("button", { name, exact: true }).click();
    const poses = new Set();
    const count = name === "Mrs. Ito" ? 3 : name === "Akane" ? 21 : 20;
    for (let i = 0; i < count; i++) {
      const image = page.locator(".preview img");
      const dimensions = await image.evaluate(async (el: HTMLImageElement) => {
        await el.decode();
        return [el.naturalWidth, el.naturalHeight];
      });
      expect(Math.min(...dimensions)).toBeGreaterThanOrEqual(700);
      poses.add(await image.getAttribute("src"));
      await page.getByLabel("Next portrait").click();
    }
    expect(poses.size).toBe(count);
  }
});

test("the board shows every photograph and the place fades in", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await page.getByText("Start game").click();
  for (const choice of ["1", "1"]) {
    await advanceTo(page, ".choices");
    await page.keyboard.press(choice);
  }
  await advanceTo(page, ".backdrop.at-board");
  // The airport is still underneath while the campus fades in.
  await expect(page.locator(".leaving .at-airport")).toHaveCount(1);
  await expect(page.locator(".leaving")).toHaveCount(0);
  await expect(page.locator(".backdrop")).toHaveCount(1);
  const size = await page.locator(".backdrop").boundingBox();
  expect(size!.width).toBeCloseTo(page.viewportSize()!.width, 0);
  await advanceTo(page, ".photos");
  await expect(page.locator(".photos img")).toHaveCount(5);
  await advanceTo(page, ".photos .Rina.on");
  await advanceTo(page, ".photos .Akane.on");
  await advanceTo(page, ".fade:not(.leaving) .actor");
  await expect(page.locator(".photos")).toHaveCount(0);
});

test("music repeats on the audio clock without a gap", async ({ page }) => {
  await page.addInitScript(() => {
    const original = AudioBufferSourceNode.prototype.start;
    AudioBufferSourceNode.prototype.start = function (...args) {
      if (this.loop && this.buffer && this.buffer.duration > 40)
        Object.assign(window, { playingMusic: this });
      return original.apply(this, args);
    };
  });
  await page.goto("/");
  await page.getByText("Start game").click();
  await advanceTo(page, ".choices");
  await page.keyboard.press("1");
  await advanceTo(page, ".choices");
  await page.keyboard.press("1");
  await advanceTo(page, ".choices");
  await page.waitForFunction(() => "playingMusic" in window);
  const measurements = await page.evaluate(async () => {
    const live = (window as unknown as { playingMusic: AudioBufferSourceNode })
      .playingMusic;
    const rate = live.context.sampleRate;
    const ctx = new OfflineAudioContext(1, rate * 49, rate);
    const node = ctx.createBufferSource();
    node.buffer = live.buffer;
    node.loop = true;
    node.loopStart = live.loopStart;
    node.loopEnd = live.loopEnd;
    node.connect(ctx.destination);
    node.start(0, node.loopEnd - 0.5);
    const samples = (await ctx.startRendering()).getChannelData(0);
    const joins = [0.5, 48.5].map((t) => {
      const i = t * rate;
      const local = samples.slice(i - 240, i + 240);
      return {
        level: Math.sqrt(local.reduce((s, x) => s + x * x, 0) / local.length),
        jump: Math.abs(samples[i] - samples[i - 1]),
      };
    });
    return {
      duration: live.loopEnd - live.loopStart,
      joins,
      state: live.context.state,
    };
  });
  expect(measurements.state).toBe("running");
  expect(measurements.duration).toBeCloseTo(48, 5);
  for (const seam of measurements.joins) {
    expect(seam.level).toBeGreaterThan(0.001);
    expect(seam.jump).toBeLessThan(0.04);
  }
});

test("speaker badge distinguishes Dave's dialogue from narration", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByText("Start game").click();
  const badge = page.locator(".speaker");
  await expect(badge).toContainText("Narration");
  for (let i = 0; i < 5; i++) await page.keyboard.press("ArrowRight");
  await expect(badge).toHaveText("Will");
  for (let i = 0; i < 3; i++) await page.keyboard.press("ArrowRight");
  await page.keyboard.press("1");
  await expect(badge).toHaveText("Dave");
  await expect(badge).toHaveAttribute("data-narration", "false");
  for (const [width, height] of [
    [1440, 900],
    [390, 844],
    [667, 375],
  ]) {
    await page.setViewportSize({ width, height });
    const box = await badge.boundingBox();
    const text = await page.locator(".words").boundingBox();
    expect(box!.y + box!.height).toBeLessThan(text!.y);
  }
});
test("a route plays to its ending and the gallery remembers it", async ({
  page,
}) => {
  const lines = manuscript();
  const last = lines.findIndex((l) => l.ending === "yumiwin");
  const flags = {
    task: "tea",
    shift: "company",
    partner: "withyumi",
    lookfor: "lookyumi",
    closeyumi: "trade",
    walkdown: "thryumi",
    evening: "rideyumi",
    local: "dinner",
    afterwards: "afteryumi",
    shelf: "comeanyway",
    hat: "atyumi",
    route: "helpyumi",
    careful: "herdecide",
    sixam: "fumi",
    mendyumi: "whitesquare",
  };
  await page.goto("/");
  await page.evaluate(
    (run) => {
      localStorage["beauty.v1.Slot 1"] = run;
    },
    JSON.stringify({
      version: 1,
      id: lines[last - 1].id,
      scene: lines[last].scene,
      flags,
      support: 1,
      affection: {},
      route: "undecided",
      history: [],
      finished: false,
    }),
  );
  await page.reload();
  await page.getByText("Load game").click();
  await page.locator(".slot").nth(1).click();
  await page.locator("article").click();
  await page.waitForTimeout(150);
  if (!(await page.getByText("The Simple Life").isVisible()))
    await page.locator("article").click();
  await expect(page.getByText("The Simple Life")).toBeVisible();
  await expect(page.getByText("First place · Yumi Takahashi")).toBeVisible();
  await expect(page.getByText(/Continue to Chapter/)).toHaveCount(0);
  await page.screenshot({ path: "test-results/ending.png" });
});
