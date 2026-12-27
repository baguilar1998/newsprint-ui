import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import type { AxeResults, NodeResult } from "axe-core";
import type { Browser, BrowserType } from "playwright";
import { componentPages, fullPathOf, pathOf, patternPages, sitePages } from "../app/pages.ts";
import { findBrokenWords, hasStarted } from "./checks.ts";
import { inParallel } from "./in-parallel.ts";

const axe = await readFile(createRequire(import.meta.url).resolve("axe-core/axe.min.js"), "utf8");

export const paths = [
  "",
  ...sitePages.map(({ path }) => path),
  ...componentPages.map(({ slug }) => pathOf(slug)),
  fullPathOf("/start"),
  ...patternPages.map(({ path }) => fullPathOf(path)),
  "/nothing-here",
];

type Reader = [width: number, scheme: "light" | "dark"];

const readers: Record<string, Reader[]> = {
  chromium: [
    [1440, "light"],
    [390, "dark"],
  ],
  firefox: [
    [1440, "dark"],
    [720, "light"],
  ],
  webkit: [
    [1440, "light"],
    [320, "light"],
  ],
};

export const readerCount = Object.values(readers).flat().length;

// axe is not sure about text in exactly the colour of its background, so it does not count it as a fault.
const isInvisible = (node: NodeResult) =>
  node.any.some((check) => check.id === "color-contrast" && check.data?.messageKey === "equalRatio");

/** The outline of the page. A component on a print shows its own headings, so those do not count. */
const readLevels = () =>
  [...document.querySelectorAll("h1, h2, h3, h4, h5, h6")]
    .filter((heading) => !heading.closest(".canvas-work, .scheme, dialog"))
    .map((heading) => Number(heading.tagName[1]));

const findPlainLinks = () => {
  const probe = document.body.appendChild(document.createElement("span"));
  probe.style.color = "LinkText";
  const blue = getComputedStyle(probe).color;
  probe.remove();
  return [...document.links]
    .filter((link) => link.textContent.trim() && getComputedStyle(link).color === blue)
    .map((link) => link.textContent);
};

/** Text that is still fading in has too little contrast. */
const stopMoving = () =>
  Promise.all(
    document
      .getAnimations()
      .filter(({ effect, playState }) => playState === "running" && effect?.getComputedTiming().endTime !== Infinity)
      .map(({ finished }) => finished.catch(() => undefined)),
  ).then(() => undefined);

async function findPageProblems(browser: Browser, name: string, site: string, path: string, reader: Reader) {
  const [width, colorScheme] = reader;
  const problems: string[] = [];
  const report = (problem: string) =>
    problems.push(`${path || "/"} in ${name}, ${width}px, ${colorScheme}: ${problem}`);
  const page = await browser.newPage({ viewport: { width, height: 900 }, colorScheme });
  page.on("pageerror", (error) => report(error.message));
  page.on("response", (response) => {
    if (!response.ok() && response.status() >= 400 && path !== "/nothing-here") {
      report(`${response.url()} answers ${response.status()}`);
    }
  });
  await page.goto(new URL(`${path}/`, site).href, { waitUntil: "networkidle" });
  await hasStarted(page);
  await page.evaluate(stopMoving);
  await page.evaluate(axe);
  const results: AxeResults = await page.evaluate(
    "axe.run({ iframes: false, rules: { 'heading-order': { enabled: false } } })",
  );
  for (const { id, nodes } of results.violations) report(`${id} at ${nodes[0]?.target}`);
  for (const node of results.incomplete.flatMap(({ nodes }) => nodes).filter(isInvisible)) {
    report(`invisible text at ${node.target}`);
  }
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  if (overflow > 0) report(`scrolls sideways by ${overflow}px`);
  const broken = await page.locator("h1").evaluateAll(findBrokenWords);
  if (broken.length) report(`the title breaks inside ${broken}`);
  const plain = await page.evaluate(findPlainLinks);
  if (plain.length) report(`links in the browser's own blue: ${plain}`);
  const levels = await page.evaluate(readLevels);
  if (levels.filter((level) => level === 1).length !== 1) report("does not have one main title");
  if (levels.some((level, place) => level > (levels[place - 1] ?? 0) + 1)) report(`skips a heading: ${levels}`);
  if (path && !(await page.title()).includes(", Newsprint UI")) report("has no title of its own");
  await page.close();
  return problems;
}

/** Opens every page for every kind of reader. */
export async function findLookProblems(type: BrowserType, site: string) {
  const browser = await type.launch();
  const jobs = readers[type.name()]!.flatMap((reader) => paths.map((path) => ({ path, reader })));
  const problems = await inParallel(jobs, 4, ({ path, reader }) =>
    findPageProblems(browser, type.name(), site, path, reader),
  );
  await browser.close();
  return problems.flat();
}
