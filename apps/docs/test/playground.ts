import type { Page } from "playwright";
import { readExamples } from "../read-pages.ts";
import { type Checks, comes, copiedText } from "./checks.ts";

/** They do not depend on each other, so they can run at the same time. */
export const playgroundTests = [checkFiles, checkWriting, checkPanes, checkEveryExample];

const broken = `import { Button } from "newsprint-ui";

export default function Broken() {
  return <Card>One</Card>;
}`;

const unfinished = `import { Button } from "newsprint-ui";

export default function Unfinished() {
  return (
    <>
      <Button>One</Button>
      <Button variant="main"
    </>
  );
}`;

function partsOf(page: Page) {
  const result = page.frameLocator("iframe");
  return {
    code: page.getByRole("textbox", { name: "Code", exact: true }),
    status: page.locator(".ide-status").getByRole("status"),
    examples: page.getByRole("navigation", { name: "Examples" }),
    files: page.getByRole("region", { name: "Open files" }),
    result,
    button: (name: string) => result.getByRole("button", { name }),
    read: () => page.locator(".cm-line").evaluateAll((lines) => lines.map((line) => line.textContent).join("\n")),
  };
}

async function checkFiles({ check, open }: Checks) {
  const page = await open("/components/button/");
  await page.locator("#option-group").getByRole("link", { name: "Try it in the playground: Main and quiet" }).click();
  const { code, status, examples, files, result, button, read } = partsOf(page);
  check(await comes(button("Give a subscription")), "a link from an example does not show that example");
  check(await comes(page.getByRole("navigation", { name: "Docs" }), "detached"), "it still has the docs header");

  const first = await read();
  await code.fill(first.replace("Give a subscription", "Buy a mug"));
  check(await comes(button("Buy a mug")), "the result does not follow the code");
  await page.getByRole("button", { name: "Copy the code" }).click();
  check((await copiedText(page)).includes("Buy a mug"), "it does not copy the changed code");

  await examples.getByLabel("Find an example").fill("header buttons at");
  await examples.getByRole("link", { name: "Buttons at the end" }).click();
  check(await comes(result.getByRole("banner")), "choosing another example does not show it");
  check(page.url().includes("?example=site-header/actions"), "the address does not follow the example");
  check((await files.getByRole("listitem").count()) === 2, "a changed file does not keep its tab");
  await examples.getByLabel("Find an example").fill("site header");
  await examples.getByRole("link").first().click();
  check((await files.getByRole("listitem").count()) === 2, "a file without changes does not make room for the next");
  await examples.getByLabel("Find an example").fill("nothing like this");
  check(await comes(examples.getByText("No example has these words.")), "it does not say that nothing was found");

  await page.reload();
  await files.getByRole("link", { name: /^Button: Main and quiet ?, changed$/ }).click();
  check(await comes(button("Buy a mug")), "a reload takes the changes away");
  const close = files.getByRole("button", { name: "Close Button: Main and quiet" });
  await close.click();
  check(await comes(close, "detached"), "a file does not close");
  check((await files.getByRole("listitem").count()) === 1, "closing a file closes others too");
  await examples.getByRole("link", { name: "A show" }).click();
  await examples.getByText("Button", { exact: true }).click();
  await examples.getByRole("link", { name: /^Main and quiet ?, changed$/ }).click();
  check(await comes(button("Buy a mug")), "closing a file throws the changes away");

  await page.getByRole("button", { name: "Start again" }).click();
  check(await comes(button("Give a subscription")), "Start again does not show the example");
  check((await read()) === first, "Start again does not bring the code back");
  await code.click();
  await page.keyboard.press("ControlOrMeta+z");
  check(await comes(button("Buy a mug")), "Start again cannot be undone");

  await code.fill(broken);
  await status.getByText("Card is not imported").waitFor();
  await examples.getByRole("link", { name: "Hover line" }).click();
  check(await comes(status.getByText("No problems")), "an old problem stays with a new example");
  await page.getByRole("link", { name: "Button docs" }).click();
  check(await comes(page.getByRole("heading", { level: 1, name: "Button" })), "there is no way back to the docs");
}

async function checkWriting({ check, open }: Checks) {
  const page = await open("/playground/?example=button/group");
  const { code, status, button, read } = partsOf(page);
  const line = (text: string) => page.locator(".cm-line", { hasText: text });
  const choose = async (name: string) => {
    await page.getByRole("option", { name }).first().waitFor();
    // The list ignores keys for a moment, so that it does not take a key that was meant for the code.
    await page.waitForTimeout(150);
    await page.keyboard.press("Enter");
  };

  await button("Give a subscription").waitFor();
  await line("Give a subscription").click();
  await page.keyboard.press("End");
  await page.keyboard.press("Enter");
  await page.keyboard.type("<Checkb");
  await choose("Checkbox");
  check((await read()).includes("import { Button, Checkbox }"), "a suggested component is not imported");
  await page.keyboard.type(" />");
  check(await comes(page.frameLocator("iframe").getByRole("checkbox")), "a suggested component does not show");

  await page.keyboard.press("Enter");
  await page.keyboard.type("<Button var");
  await choose("variant");
  await choose("main");
  check((await read()).includes('<Button variant="main"\n'), "it does not suggest a prop and then its options");

  await code.fill(unfinished);
  check(await comes(status.getByText(/^Problem: Line 8: /)), "it does not say on which line a mistake is");
  check(await comes(line("</>").locator(".cm-lintRange-error")), "it does not mark the mistake in the code");
  check(await button("Give a subscription").isVisible(), "a mistake in the code takes the last result away");

  await code.fill(broken);
  await page.getByRole("button", { name: "Import Card" }).click();
  check(await comes(status.getByText("No problems")), "it does not import what is missing");
  check((await read()).startsWith("import { Button, Card }"), "it imports in the wrong place");
  await code.fill(
    broken.replace("<Card>One</Card>", '<Button onClick={() => { throw Error("No mugs") }}>Try</Button>'),
  );
  await button("Try").click();
  check(await comes(status.getByText("No mugs")), "it hides a mistake that only a click shows");

  const inCode = () => code.evaluate((element) => element.contains(document.activeElement));
  await code.click();
  await page.keyboard.press("Tab");
  check(await inCode(), "Tab does not indent the code");
  await page.keyboard.press("Escape");
  await page.keyboard.press("Tab");
  check(!(await inCode()), "the keyboard cannot leave the code");
}

async function checkPanes({ check, open }: Checks) {
  const page = await open("/playground/");
  const widthOf = (place: string) => page.locator(place).evaluate((part) => part.getBoundingClientRect().width);
  const screen = () =>
    page
      .frameLocator("iframe")
      .locator("html")
      .evaluate(() => innerWidth);

  await page.getByRole("button", { name: "Phone" }).click();
  check((await screen()) === 390, "Phone is not as wide as a phone");
  await page.getByRole("button", { name: "Tablet" }).click();
  check((await screen()) === 768, "Tablet is not as wide as a tablet");
  check((await widthOf("iframe")) <= (await widthOf(".ide-screen")), "a tablet does not fit in its pane");

  const divider = page.getByRole("separator", { name: "Width of the code" });
  const before = await widthOf(".ide-code");
  await divider.press("ArrowRight");
  const after = await widthOf(".ide-code");
  check(after > before, "the arrow keys do not move the divider");
  const box = (await divider.boundingBox())!;
  await page.mouse.move(box.x, 400);
  await page.mouse.down();
  await page.mouse.move(box.x + 150, 400, { steps: 5 });
  await page.mouse.up();
  check((await widthOf(".ide-code")) > after + 100, "the mouse does not move the divider over the result");
  await page.getByRole("button", { name: "Examples" }).click();
  check(!(await page.getByRole("navigation", { name: "Examples" }).isVisible()), "the examples do not hide");

  const phone = await open("/playground/?example=button/group", { viewport: { width: 390, height: 700 } });
  const { code, examples, button } = partsOf(phone);
  const show = (name: string) => phone.getByRole("group", { name: "Show" }).getByRole("button", { name }).click();
  await show("Result");
  check((await comes(button("Subscribe"))) && !(await code.isVisible()), "a phone does not show the result alone");
  await show("Examples");
  await examples.getByRole("link", { name: "Hover line" }).click();
  check(await comes(code), "a phone does not show the code of a chosen example");
}

/** Alone, the preview takes code from its own window, so every example can run without the page around it. */
async function checkEveryExample({ check, open }: Checks) {
  const examples = (await readExamples()).flatMap(({ examples }) => examples);
  check(examples.length > 200, `there are only ${examples.length} examples`);
  const alone = await open("/playground/preview/");
  const problems = await alone.evaluate(async (examples) => {
    const found: string[] = [];
    const heard = new Set<string>();
    window.addEventListener("message", ({ data }) => {
      if (data.kind !== "result") return;
      heard.add(data.id);
      if (data.problem) found.push(`${data.id}: ${data.problem.text}`);
    });
    const comes = async (isThere: () => boolean, patience: number) => {
      const end = performance.now() + patience;
      while (!isThere() && performance.now() < end) await new Promise((done) => setTimeout(done, 5));
      return isThere();
    };
    const work = () => document.querySelector(".preview")?.firstChild;

    for (const { id, code } of examples) {
      const last = work();
      const send = () => window.postMessage({ kind: "code", id, code }, location.origin);
      send();
      // A slow page may not listen yet when the first example comes.
      for (let tries = 0; tries < 10 && !(await comes(() => heard.has(id), 500)); tries++) send();
      if (!(await comes(() => Boolean(work()) && work() !== last, 5000))) found.push(`${id}: it shows nothing`);
      // A mistake after the first look needs a moment to be heard.
      await new Promise((done) => setTimeout(done, 30));
    }
    return found;
  }, examples);
  for (const problem of problems) check(false, `the example ${problem}`);
}
