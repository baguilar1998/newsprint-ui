import type { BrowserContextOptions, BrowserType, Locator, Page } from "playwright";

export interface Checks {
  check: (passed: boolean, problem: string) => void;
  open: (path: string, options?: BrowserContextOptions) => Promise<Page>;
}

/** Only once React runs is Light or Dark pressed. Before that, the page misses keys and clicks. */
export const hasStarted = (page: Page) =>
  page.waitForFunction(() => {
    const tools = document.querySelector(".tools");
    return !tools || tools.querySelector("[aria-pressed=true]") !== null;
  });

/** Runs one test in one browser. A crash counts as a problem, so the other tests still run. */
export async function findProblems(
  name: string,
  type: BrowserType,
  site: string,
  run: (checks: Checks) => Promise<void>,
) {
  const problems: string[] = [];
  const browser = await type.launch();
  try {
    await run({
      check: (passed, problem) => {
        if (!passed) problems.push(`${name} in ${type.name()}: ${problem}`);
      },
      open: async (path, options = {}) => {
        const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, ...options });
        page.setDefaultTimeout(10_000);
        await page.addInitScript(() => {
          const copied = { writeText: async (text: string) => void Object.assign(window, { copied: text }) };
          Object.defineProperty(navigator, "clipboard", { value: copied });
        });
        await page.goto(new URL(path, site).href, { waitUntil: "networkidle" });
        await hasStarted(page);
        return page;
      },
    });
  } catch (error) {
    problems.push(`${name} in ${type.name()}: ${error instanceof Error ? error.message : error}`);
  }
  await browser.close();
  return problems;
}

export const copiedText = (page: Page) =>
  page.evaluate(() => String((window as unknown as { copied?: string }).copied ?? ""));

/** The words that start on one line and end on another. */
export const comes = (part: Locator, state: "visible" | "detached" = "visible") =>
  part.waitFor({ state }).then(
    () => true,
    () => false,
  );

export const findBrokenWords = (elements: Element[]) =>
  elements.flatMap(({ firstChild: text }) =>
    [...(text?.textContent ?? "").matchAll(/\S+/g)].flatMap(({ 0: word, index }) => {
      const range = document.createRange();
      range.setStart(text!, index);
      range.setEnd(text!, index + word.length);
      return new Set([...range.getClientRects()].map(({ top }) => Math.round(top))).size > 1 ? [word] : [];
    }),
  );
