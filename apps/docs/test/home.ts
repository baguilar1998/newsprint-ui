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

  const slider = page.getByRole("slider", { name: "How much of the app you see" });
  const compare = page.locator(".compare");
  const missedBy = async (place: number) => {
    const line = await compare.evaluate((part) => Number.parseFloat(getComputedStyle(part, "::after").left));
    return Math.abs(line - place);
  };
  await compare.evaluate((part) => part.scrollIntoView({ block: "center" }));
  const { x, y, width: space, height } = (await compare.boundingBox())!;
  const start = await slider.inputValue();
  await page.mouse.move(x + 22 + ((space - 44) * Number(start)) / 100, y + height / 2);
  await page.mouse.down();
  await page.mouse.move(x + space / 5, y + height / 2, { steps: 5 });
  await page.mouse.up();
  check((await missedBy(space / 5)) < 10, "the line does not follow the mouse");
  const cut = await page.locator(".compare-story").evaluate((part) => getComputedStyle(part).clipPath);
  check(cut !== "none", "the two pages do not meet at the line");
  const dragged = Number(await slider.inputValue());
  await slider.focus();
  await page.keyboard.press("ArrowRight");
  check(Number(await slider.inputValue()) === dragged + 1, "the arrow keys do not move the line");
  const spoken = await slider.getAttribute("aria-valuetext");
  check(spoken === `${dragged + 1}% app, ${99 - dragged}% Newsprint UI`, `the slider says ${spoken}`);
  await page.getByRole("button", { name: "Dark" }).click();
  await slider.evaluate((part) => part.focus({ focusVisible: true } as FocusOptions));
  await page.keyboard.press("ArrowRight");
  const ring = await compare.evaluate((part) => {
    const focus = document.createElement("i");
    focus.style.color = "var(--np-color-focus)";
    document.body.append(focus);
    const { outlineStyle, outlineColor } = getComputedStyle(part);
    return outlineStyle === "solid" && outlineColor === getComputedStyle(focus).color;
  });
  check(ring, "the slider has no clear focus in dark");
  const reachable = await compare.locator(":is(a, button)").evaluateAll((parts) =>
    parts.filter((part) => {
      (part as HTMLElement).focus();
      return document.activeElement === part;
    }),
  );
  check(reachable.length === 0, "Tab goes into the pictures of the two pages");
  const headerOnTop = await slider.evaluate((part) => {
    const header = document.querySelector(".top")!;
    const middle = header.getBoundingClientRect().height / 2;
    const { top, left, width, height } = part.getBoundingClientRect();
    scrollBy({ top: top + height / 2 - middle, behavior: "instant" });
    return header.contains(document.elementFromPoint(left + width / 2, middle));
  });
  check(headerOnTop, "the slider covers the header");

  for (const width of [320, 640, 720, 1040, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    const sticksOut = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
    check(!sticksOut, `at ${width}px the page scrolls sideways`);
    const broken = await page.locator(".not-an-app > h2").evaluateAll(findBrokenWords);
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
