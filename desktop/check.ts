// Smoke-test a packaged app using an isolated profile.
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { _electron, type Page } from "@playwright/test";

const profile = mkdtempSync(path.join(tmpdir(), "beauty-"));
let running: Awaited<ReturnType<typeof _electron.launch>> | undefined;
const launch = async (menu: string) => {
  const app = await _electron.launch({
    executablePath:
      process.argv[2] ?? "release/linux-unpacked/beauty-and-the-americans",
    args: [
      "--user-data-dir=" + profile,
      "--ozone-platform=headless",
      "--ozone-override-screen-size=1920,1080",
    ],
  });
  running = app;
  const page = await app.firstWindow();
  const problems: string[] = [];
  page.on("pageerror", (e) => problems.push(e.message));
  page.on("requestfailed", (r) => problems.push(r.url()));
  page.on("response", (r) => {
    if (r.status() >= 400) problems.push(r.status() + " " + r.url());
  });
  await page.getByRole("button", { name: menu }).waitFor({ timeout: 15000 });
  return { app, page, problems };
};
const line = (page: Page) => page.locator(".words").innerText();
try {
  const first = await launch("Start game");
  const { width, available } = await first.page.evaluate(() => ({
    width: outerWidth,
    available: screen.availWidth,
  }));
  // Native window managers can constrain the requested size to the display.
  assert.ok(
    width >= Math.min(1280, available) && width <= 1280,
    `Window width ${width}, available width ${available}`,
  );
  assert.equal(first.page.url(), "game://app/index.html");
  await first.page.getByText("Start game").click();
  for (let i = 0; i < 12; i++) await first.page.keyboard.press("ArrowRight");
  const files = await first.page.evaluate(async () => {
    const music = await fetch("/assets/campus.mp3");
    const bytes = (await music.arrayBuffer()).byteLength;
    const image = new Image();
    image.src = "/assets/fireworks.webp";
    await image.decode();
    return {
      music: [music.status, bytes],
      missing: (await fetch("/package.json")).status,
      width: image.naturalWidth,
    };
  });
  assert.equal(files.music[0], 200);
  assert.ok(files.music[1] > 1_000_000);
  assert.equal(files.width, 1672);
  assert.ok(files.missing >= 400);
  const before = await first.page.evaluate(
    () => localStorage["beauty.v1.Autosave"],
  );
  assert.ok(before, "autosave written");
  if (process.argv[3]) await first.page.screenshot({ path: process.argv[3] });
  assert.ok((await line(first.page)).length > 0);
  assert.deepEqual(
    first.problems.filter((p) => !p.includes("package.json")),
    [],
  );
  await first.app.close();
  running = undefined;
  // The menu offers Continue only when it finds a save.
  const again = await launch("Continue");
  assert.equal(
    await again.page.evaluate(() => localStorage["beauty.v1.Autosave"]),
    before,
  );
  await again.page.getByText("Load game").click();
  assert.doesNotMatch(
    await again.page.locator(".slot").first().innerText(),
    /Empty/,
  );
  await again.app.close();
  running = undefined;
  console.log("The packaged game starts, loads its files and keeps its saves.");
} finally {
  await running?.close();
  rmSync(profile, {
    recursive: true,
    force: true,
    maxRetries: 8,
    retryDelay: 250,
  });
}
