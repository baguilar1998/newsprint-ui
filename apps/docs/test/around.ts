import type { Locator } from "playwright";
import { type Checks, copiedText } from "./checks.ts";

const comes = (part: Locator, state: "visible" | "detached" = "visible") =>
  part.waitFor({ state }).then(
    () => true,
    () => false,
  );

/** The menu, the pattern pages, the choice of light or dark, and addresses that do not exist. */
export async function checkSite({ check, open }: Checks) {
  for (const width of [320, 390, 720, 1440]) {
    const page = await open("/components/tabs/", { viewport: { width, height: 900 } });
    const menu = page.getByRole("navigation", { name: "Docs" });
    await page.locator(".top summary").click();
    const links = await menu.getByRole("link").allInnerTexts();
    for (const name of ["Start", "Foundations", "Patterns", "Releases", "Button", "Dialog", "Artwork facts"]) {
      check(links.filter((link) => link === name).length === 1, `the menu at ${width}px does not show ${name} once`);
    }
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    check(overflow <= 0, `the open menu at ${width}px scrolls sideways`);
    const rows = await page
      .locator(".tools > button")
      .evaluateAll((buttons) => buttons.map((button) => Math.round(button.getBoundingClientRect().top)));
    check(new Set(rows).size === 1, `the buttons at ${width}px are not level`);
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
