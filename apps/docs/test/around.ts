import type { Locator } from "playwright";
import { type Checks, copiedText } from "./checks.ts";

const comes = (part: Locator, state: "visible" | "detached" = "visible") =>
  part.waitFor({ state }).then(
    () => true,
    () => false,
  );

/** The menu lies on top of the page, so there must be many ways to close it. */
export async function checkMenu({ check, open }: Checks) {
  const page = await open("/components/tabs/");
  const summary = page.locator(".top summary");
  const isOpen = () => page.locator(".top details").evaluate((menu: HTMLDetailsElement) => menu.open);
  const hasFocus = () => summary.evaluate((element) => element === document.activeElement);

  await summary.click();
  check(await isOpen(), "it does not open");
  await page.keyboard.press("Escape");
  check(!(await isOpen()), "Escape does not close it");
  check(await hasFocus(), "the focus does not go back after Escape");

  await page.keyboard.press("Enter");
  check(await isOpen(), "Enter does not open it");
  await page.locator(".menu a").last().focus();
  check(await isOpen(), "it closes while someone is in it");
  await page.getByRole("link", { name: "Releases" }).focus();
  check(!(await isOpen()), "it stays open after someone leaves it");

  await summary.click();
  await page.mouse.click(700, 880);
  check(!(await isOpen()), "a click outside does not close it");

  await summary.click();
  await page.locator(".menu").getByRole("link", { name: "Tabs", exact: true }).click();
  await page.waitForTimeout(100);
  check(!(await isOpen()), "it stays open after choosing the page you are on");

  await summary.click();
  await page.keyboard.press("/");
  check(await page.getByRole("dialog", { name: "Search" }).isVisible(), "/ does not open the search from the menu");
  check(!(await isOpen()), "it stays open behind the search");
  await page.keyboard.press("Escape");

  await page.evaluate(() => scrollTo(0, 2000));
  check((await page.locator(".top").boundingBox())?.y === 0, "the header scrolls away");

  const linked = await open("/components/button/#option-loading");
  const target = await linked.locator("#option-loading").boundingBox();
  check((target?.y ?? 0) >= 68, "the header covers the place that a link goes to");

  const low = await open("/components/tabs/", { viewport: { width: 390, height: 420 } });
  await low.locator(".top summary").click();
  await low.locator(".menu a").last().scrollIntoViewIfNeeded();
  const last = await low.locator(".menu a").last().boundingBox();
  check((last?.y ?? 999) + (last?.height ?? 0) <= 420, "the last link cannot be reached in a low window");
}

/** The menu, the pattern pages, the choice of light or dark, and addresses that do not exist. */
export async function checkSite({ check, open }: Checks) {
  for (const width of [320, 390, 720, 1440]) {
    const page = await open("/components/tabs/", { viewport: { width, height: 900 } });
    const menu = page.getByRole("navigation", { name: "Docs" });
    const title = page.getByRole("heading", { level: 1 });
    const before = await title.boundingBox();
    await page.locator(".top summary").click();
    const after = await title.boundingBox();
    check(before?.y === after?.y, `the page moves when the menu opens at ${width}px`);
    const height = await page.locator(".top").evaluate((top) => top.getBoundingClientRect().height);
    check(height === 68, `the header at ${width}px is ${height}px high, so it wraps`);
    const links = await menu.getByRole("link").allInnerTexts();
    for (const name of ["Start", "Foundations", "Patterns", "Releases", "Button", "Dialog", "Artwork facts"]) {
      check(links.filter((link) => link === name).length === 1, `the menu at ${width}px does not show ${name} once`);
    }
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    check(overflow <= 0, `the open menu at ${width}px scrolls sideways`);
    await menu.getByRole("link", { name: "Story grid" }).click();
    await page.getByRole("heading", { level: 1, name: "Story grid" }).waitFor();
    check(!(await menu.getByRole("link", { name: "Story grid" }).isVisible()), `the menu stays open at ${width}px`);
    await page.close();
  }

  const pattern = await open("/patterns/artwork/");
  const frame = pattern.frameLocator("iframe");
  await frame.getByRole("heading", { level: 1, name: "Aristide Bruant, at His Cabaret" }).waitFor();
  await pattern.getByRole("button", { name: "Dark" }).click();
  await pattern.waitForTimeout(200);
  const inFrame = await frame.locator("html").evaluate((page) => getComputedStyle(page).backgroundColor);
  check(inFrame === "rgb(18, 18, 18)", "the page inside does not follow the choice of dark");
  await pattern.getByRole("button", { name: "Copy the code" }).first().click();
  check((await copiedText(pattern)).includes("export default function Artwork"), "it does not copy the whole page");
  await pattern.getByRole("link", { name: "Open it alone" }).click();
  await pattern.waitForURL("**/patterns/artwork/full");
  check(
    await comes(pattern.getByRole("navigation", { name: "Docs" }), "detached"),
    "a page alone still has the docs header",
  );
  await pattern.reload();
  const afterReload = await pattern.locator("html").evaluate((page) => getComputedStyle(page).backgroundColor);
  check(afterReload === "rgb(18, 18, 18)", "it forgets the choice of dark");

  const missing = await open("/components/button-that-is-not-there");
  check(await comes(missing.getByRole("heading", { level: 1, name: "Page not found" })), "a wrong address has no page");
  await missing.getByRole("link", { name: "See the components" }).click();
  check(await comes(missing.getByRole("heading", { name: "What is in it" })), "the missing page leads nowhere");

  const next = await open("/components/button/");
  await next.getByRole("navigation", { name: "Next pages" }).getByRole("link", { name: "Next Icon button" }).click();
  await next.getByRole("heading", { level: 1, name: "Icon button" }).waitFor();
}
