import type { BrowserType, Page } from "playwright";
import { findBrokenWords } from "./checks.ts";

const oneScene = 4_000;
const patience = 10_000;

const shapesIn = (page: Page, wall: string) =>
  page
    .locator(`${wall} .wall-shape`)
    .evaluateAll((shapes) => shapes.map((shape) => (shape as SVGElement).style.transform).join());

/** A slow computer needs a moment to start the page or draw a scene, so this looks again until something changes. */
async function changes(page: Page, wall: string, before: string, letTimePass = async () => {}) {
  const end = Date.now() + patience;
  while (Date.now() < end) {
    await letTimePass();
    await page.waitForTimeout(100);
    if (before !== (await shapesIn(page, wall))) return true;
  }
  return false;
}

const startsMoving = async (page: Page) =>
  changes(page, ".hero", await shapesIn(page, ".hero"), () => page.clock.runFor(oneScene));

async function staysStill(page: Page) {
  const before = await shapesIn(page, ".hero");
  await page.clock.runFor(3 * oneScene);
  await page.waitForTimeout(500);
  return before === (await shapesIn(page, ".hero"));
}

export async function findHomeProblems(type: BrowserType, site: string) {
  const problems: string[] = [];
  const check = (passed: boolean, problem: string) => {
    if (!passed) problems.push(`/ in ${type.name()}: ${problem}`);
  };
  const browser = await type.launch();
  const open = async (width: number, reducedMotion: "reduce" | "no-preference") => {
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion });
    await page.clock.install();
    await page.goto(site, { waitUntil: "networkidle" });
    return page;
  };

  const page = await open(1440, "no-preference");
  check(await startsMoving(page), "the wall does not move");
  await page.getByRole("button", { name: "Pause" }).click();
  await page.getByRole("button", { name: "Play" }).waitFor();
  check(await staysStill(page), "the wall moves after Pause");
  await page.getByRole("button", { name: "Play" }).click();
  check(await startsMoving(page), "the wall does not move after Play");

  const firstReason = await shapesIn(page, ".stage");
  await page.getByRole("heading", { name: "It takes your look" }).evaluate((title) => {
    title.scrollIntoView({ block: "center" });
  });
  check(await changes(page, ".stage", firstReason), "the picture does not follow the reasons");

  for (const width of [320, 440, 720, 850, 1040, 1360, 1440, 1560, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    const broken = await page.locator(".parts li a").evaluateAll(findBrokenWords);
    check(broken.length === 0, `at ${width}px a line breaks inside ${broken}`);
  }

  const still = await open(390, "reduce");
  const paused = still
    .getByRole("button", { name: "Play" })
    .waitFor({ timeout: patience })
    .then(
      () => true,
      () => false,
    );
  check(await paused, "less motion does not start paused");
  check(await staysStill(still), "the wall moves for people who ask for less motion");
  const speeds = await still
    .locator(".wall-shape")
    .evaluateAll((shapes) =>
      shapes
        .map((shape) => getComputedStyle(shape))
        .map((style) => `${style.animationName} ${style.transitionDuration}`),
    );
  check(
    speeds.every((speed) => speed === "none 0s"),
    "shapes slide for people who ask for less motion",
  );
  const pictures = await Promise.all(
    [1, 2, 3, 4, 5].map((place) => shapesIn(still, `.reasons li:nth-child(${place}) .reason-canvas`)),
  );
  check(new Set(pictures).size === pictures.length, "two reasons show the same picture before scrolling");

  await browser.close();
  return problems;
}
