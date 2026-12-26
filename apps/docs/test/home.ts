import type { BrowserType, Page } from "playwright";
import { comes, findBrokenWords } from "./checks.ts";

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

  const example = page.locator(".make-page");
  const code = page.locator(".make .code code");
  const headline = page.getByLabel("Headline");
  await page.getByRole("radio", { name: "Painting" }).check();
  check(await comes(example.getByRole("link", { name: "Apples, and nothing else" })), "a story has no headline");
  check(await comes(example.locator('[data-np-block="orange"]')), "a story does not bring its colour");
  await page.getByLabel("Name of your site").fill("Harbour");
  await headline.fill("Cut & {fold}");
  await page.getByRole("radio", { name: "Textiles" }).check();
  check(await comes(example.getByRole("link", { name: "Harbour" })), "the page does not take a new name");
  check(await comes(example.getByRole("link", { name: "Cut & {fold}" })), "another story loses your headline");
  const written = (await code.textContent()) ?? "";
  for (const part of [">Harbour</a>", '{"Cut & {fold}"}', 'block="pink"', "quilt.jpg"])
    check(written.includes(part), `the code has no ${part}`);
  await headline.fill("");
  check(await comes(example.getByRole("link", { name: "Your headline" })), "an empty headline leaves a hole");

  await headline.fill("W".repeat(60));
  for (const width of [320, 720, 850, 1040, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    const sticksOut = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
    check(!sticksOut, `at ${width}px a long word makes the page scroll sideways`);
    const broken = await page.locator(".make-words h2, .make-controls label").evaluateAll(findBrokenWords);
    check(broken.length === 0, `at ${width}px a line breaks inside ${broken}`);
  }

  const still = await open(390, "reduce");
  check(await comes(still.getByRole("button", { name: "Play" })), "less motion does not start paused");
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
