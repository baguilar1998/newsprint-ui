import type { BrowserType, Page } from "playwright";
import { comes, findBrokenWords, hasStarted } from "./checks.ts";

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
    await hasStarted(page);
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

  const show = page.locator(".show-page");
  const showWidth = async () => (await show.boundingBox())!.width;
  const choose = (name: string) => page.getByRole("checkbox", { name }).check();
  const says = (words: string) => comes(page.getByRole("status").filter({ hasText: words }));
  const pageColour = () => show.evaluate((part) => getComputedStyle(part).backgroundColor);
  check(await says("Nothing has happened yet."), "something happened before anyone chose it");
  const title = show.getByRole("heading");
  const shortTitle = await title.innerText();
  await choose("The editor could not cut the headline");
  check((await title.innerText()).length > 5 * shortTitle.length, "the headline does not get longer");
  await choose("The picture never arrived");
  check(await comes(show.locator("article:not([data-picture])")), "a lost picture leaves a hole");
  const links = await show.getByRole("link").count();
  await choose("Marketing wants ten more links");
  check((await show.getByRole("link").count()) === links + 10, "the menu does not get ten more links");
  check(await says("3 of 6 things happened."), "the count is wrong");
  const wide = await showWidth();
  await choose("The reader has a very small phone");
  check(wide > 1000 && (await showWidth()) === 320, "the page does not get as small as a phone");
  await page.getByRole("button", { name: "Dark" }).click();
  const day = await pageColour();
  await choose("It is two in the morning");
  check(day !== (await pageColour()), "night looks like day on the dark site");
  await choose("The print room opens in Cairo");
  const direction = await show.evaluate((part) => getComputedStyle(part).direction);
  check(direction === "rtl", "Arabic does not read from the right");
  check(await says("You can still book a ticket."), "it does not say that everything happened");
  await page.getByRole("button", { name: "Put it all back" }).click();
  check((await page.locator(".twists :checked").count()) === 0, "some things stay after all is put back");
  check((await title.innerText()) === shortTitle, "the headline does not come back");

  for (const button of ["All at once", "Put it all back"]) {
    await page.getByRole("button", { name: button }).click();
    for (const width of [320, 640, 720, 1040, 1440, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      const sticksOut = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
      check(!sticksOut, `at ${width}px, after "${button}", the page scrolls sideways`);
      const spills = await show.evaluate((part) =>
        [...part.querySelectorAll("a, button, h3, p")].some((child) => {
          const [inside, around] = [child.getBoundingClientRect(), part.getBoundingClientRect()];
          return inside.left < around.left - 1 || inside.right > around.right + 1;
        }),
      );
      check(!spills, `at ${width}px, after "${button}", something sticks out of the print room`);
      const broken = await page.locator(".break-it > h2, .show-page h3 a").evaluateAll(findBrokenWords);
      check(broken.length === 0, `at ${width}px, after "${button}", a line breaks inside ${broken}`);
    }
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
