import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import type { AxeResults, NodeResult } from "axe-core";
import { type BrowserType, chromium, firefox, webkit } from "playwright";
import { preview } from "vite";
import { componentPages, pathOf } from "../app/pages.ts";
import { findHomeProblems } from "./home.ts";

const axe = await readFile(createRequire(import.meta.url).resolve("axe-core/axe.min.js"), "utf8");
const paths = ["/", "/start/", ...componentPages.map(({ slug }) => `${pathOf(slug)}/`)];
const readers: [BrowserType, number, "light" | "dark"][] = [
  [chromium, 1440, "light"],
  [chromium, 390, "dark"],
  [firefox, 1440, "dark"],
  [firefox, 720, "light"],
  [webkit, 1440, "light"],
  [webkit, 320, "light"],
];

// axe is not sure about text in exactly the colour of its background, so it does not count it as a fault.
const isInvisible = (node: NodeResult) =>
  node.any.some((check) => check.id === "color-contrast" && check.data?.messageKey === "equalRatio");

async function findProblems(type: BrowserType, width: number, colorScheme: "light" | "dark", site: string) {
  const problems: string[] = [];
  const browser = await type.launch();
  for (const path of paths) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, colorScheme });
    const report = (problem: string) =>
      problems.push(`${path} in ${type.name()}, ${width}px, ${colorScheme}: ${problem}`);
    page.on("pageerror", (error) => report(error.message));
    await page.goto(new URL(path, site).href, { waitUntil: "networkidle" });
    await page.evaluate(axe);
    const results: AxeResults = await page.evaluate("axe.run()");
    for (const { id, nodes } of results.violations) report(`${id} at ${nodes[0]?.target}`);
    for (const node of results.incomplete.flatMap(({ nodes }) => nodes).filter(isInvisible)) {
      report(`invisible text at ${node.target}`);
    }
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    if (overflow > 0) report(`scrolls sideways by ${overflow}px`);
  }
  await browser.close();
  return problems;
}

const server = await preview({ configFile: false, build: { outDir: "build/client" }, preview: { port: 4310 } });
const site = server.resolvedUrls?.local[0] ?? "";
const problems = (
  await Promise.all([
    ...readers.map((reader) => findProblems(...reader, site)),
    ...[chromium, firefox, webkit].map((type) => findHomeProblems(type, site)),
  ])
).flat();
await server.close();

console.log(problems.join("\n") || `${paths.length} docs pages passed for ${readers.length} kinds of reader`);
process.exitCode = problems.length ? 1 : 0;
