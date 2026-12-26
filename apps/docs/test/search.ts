import type { Page } from "playwright";
import type { Checks } from "./checks.ts";

const dialogOf = (page: Page) => page.getByRole("dialog", { name: "Search" });
const focusedText = (page: Page) => page.evaluate(() => document.activeElement?.textContent ?? "");

export async function checkSearch({ check, open }: Checks) {
  const page = await open("/components/button/");
  const dialog = dialogOf(page);
  const box = dialog.getByRole("searchbox");
  const status = dialog.getByRole("status").first();
  const opener = page.getByRole("button", { name: "Search", exact: true });

  await page.keyboard.press("/");
  check(await dialog.isVisible(), "/ does not open it");
  check(await box.evaluate((input) => input === document.activeElement), "the box has no focus when it opens");
  check((await box.inputValue()) === "", "the / that opens it is typed into the box");

  await box.pressSequentially("a/b");
  check((await box.inputValue()) === "a/b", "/ cannot be typed into the box");

  await box.fill("modal");
  await dialog.getByRole("link").first().waitFor();
  check((await dialog.getByRole("link").first().innerText()).startsWith("Dialog"), "modal does not find Dialog first");
  check(/^\d+ results?$/.test(await status.innerText()), "it does not say how many results there are");

  await box.fill("loading");
  await page.keyboard.press("ArrowDown");
  check((await focusedText(page)).startsWith("Loading"), "the down arrow does not go to the first result");
  await page.keyboard.press("ArrowUp");
  check(await box.evaluate((input) => input === document.activeElement), "the up arrow does not go back to the box");
  await page.keyboard.press("Enter");
  await page.waitForURL("**/components/button/#option-loading").catch(() => {});
  check(page.url().endsWith("#option-loading"), `Enter goes to ${page.url()}`);
  check(!(await dialog.isVisible()), "it stays open after a choice");
  await page.waitForTimeout(100);
  check(
    (await page.evaluate(() => document.activeElement?.id)) === "option-loading",
    "the focus does not go to the option",
  );

  await page.keyboard.press("ControlOrMeta+k");
  check(await dialog.isVisible(), "Control or Command with K does not open it");
  await box.fill("zzzz");
  check((await status.innerText()).startsWith("Nothing found"), "it does not say that nothing was found");
  await page.keyboard.press("Escape");
  check(!(await dialog.isVisible()), "Escape does not close it");

  await opener.click();
  await box.fill("colour contrast");
  await page.keyboard.press("Escape");
  check(await opener.evaluate((button) => button === document.activeElement), "the focus does not go back to Search");

  await opener.click();
  await box.fill("astro");
  await dialog.getByRole("link").first().click();
  const astro = page.getByRole("heading", { name: "Astro" }).waitFor();
  check(
    await astro.then(
      () => true,
      () => false,
    ),
    "a click does not open another page",
  );

  const form = await open("/components/text-input/", { viewport: { width: 390, height: 800 } });
  const field = form.locator("main input:not([disabled], [readonly])").first();
  await field.focus();
  await form.keyboard.press("End");
  await form.keyboard.type("/");
  check((await field.inputValue()).includes("/"), "/ cannot be typed into a field on the page");
  check(!(await dialogOf(form).isVisible()), "/ in a field opens the search");
}
