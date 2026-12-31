import { readExamples } from "../read-pages.ts";
import { type Checks, comes, copiedText } from "./checks.ts";

const broken = `import { Button } from "newsprint-ui";

export default function Broken() {
  return <Card>One</Card>;
}`;

export async function checkPlayground({ check, open }: Checks) {
  const page = await open("/components/button/");
  await page.locator("#option-group").getByRole("link", { name: "Try it in the playground: Main and quiet" }).click();
  const result = page.frameLocator("iframe");
  const code = page.getByLabel("Code", { exact: true });
  const problem = page.locator(".playground-result").getByRole("status");
  const choose = (label: string) => page.getByLabel("Start from").selectOption({ label });
  const button = (name: string) => result.getByRole("button", { name });
  check(await comes(button("Give a subscription")), "a link from an example does not show that example");

  const first = await code.inputValue();
  await code.fill(first.replace("Give a subscription", "Buy a mug"));
  check(await comes(button("Buy a mug")), "the result does not follow the code");
  await page.getByRole("button", { name: "Copy the code" }).click();
  check((await copiedText(page)).includes("Buy a mug"), "it does not copy the changed code");

  await code.fill("export default function Broken() {\n  return <b>;\n}");
  check(await comes(problem.filter({ hasText: /Line \d: / })), "it does not say on which line a mistake is");
  check(await button("Buy a mug").isVisible(), "a mistake in the code takes the last result away");
  await code.fill(broken);
  check(await comes(problem.filter({ hasText: "Card is not in the import" })), "it does not say what to import");
  await code.fill(
    broken.replace("<Card>One</Card>", '<Button onClick={() => { throw Error("No mugs") }}>Try</Button>'),
  );
  await button("Try").click();
  check(await comes(problem.filter({ hasText: "No mugs" })), "it hides a mistake that only a click shows");

  await code.fill(first.replace("Give a subscription", "Buy a mug"));
  await choose("Site header: Buttons at the end");
  check(await comes(result.getByRole("banner")), "choosing another example does not show it");
  check(page.url().includes("?example=site-header/actions"), "the address does not follow the example");
  check(!(await problem.innerText()), "an old problem stays with a new example");
  await page.goBack();
  await page.goForward();
  check(await comes(result.getByRole("banner")), "coming back forgets the example");
  await choose("Button: Main and quiet");
  await button("Subscribe").waitFor();
  check((await code.inputValue()) !== first, "changes are lost after a look at another example and page");
  await page.getByRole("button", { name: "Start again" }).click();
  check(await comes(button("Give a subscription")), "Start again does not show the example");
  check((await code.inputValue()) === first, "Start again does not bring the code back");

  const width = () => page.locator("iframe").evaluate((frame) => frame.getBoundingClientRect().width);
  await page.getByRole("button", { name: "Phone" }).click();
  check((await width()) === 390, "Phone is not as wide as a phone");
  await page.getByRole("button", { name: "Full" }).click();
  check((await width()) > 1300, "Full is not the whole width");

  await checkEveryExample({ check, open });
}

/** Alone, the preview takes code from its own window, so every example can run without the page around it. */
async function checkEveryExample({ check, open }: Checks) {
  const examples = (await readExamples()).flatMap(({ examples }) => examples);
  check(examples.length > 200, `there are only ${examples.length} examples`);
  const alone = await open("/playground/preview/");
  const problems = await alone.evaluate(async (examples) => {
    const found: string[] = [];
    let current = "";
    window.addEventListener("message", ({ data }) => {
      if (data.kind === "result" && data.problem) found.push(`${current}: ${data.problem}`);
    });
    for (const { id, code } of examples) {
      current = id;
      window.postMessage({ kind: "code", code, folder: id.split("/")[0] }, location.origin);
      await new Promise((done) => setTimeout(done, 30));
      if (!document.querySelector(".preview")?.firstChild) found.push(`${id}: it shows nothing`);
    }
    return found;
  }, examples);
  for (const problem of problems) check(false, `the example ${problem}`);
}
