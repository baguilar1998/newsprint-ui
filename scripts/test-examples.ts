import { spawn } from "node:child_process";
import { readFile, rename, rm } from "node:fs/promises";
import { chromium, firefox, type Page, webkit } from "playwright";

const root = new URL("../", import.meta.url);
const examples = new URL("examples/", root);
const apps = { next: 4301, "react-router": 4302, vite: 4303, astro: 4304 };

const env = { ...process.env, CI: "1", ASTRO_TELEMETRY_DISABLED: "1", NEXT_TELEMETRY_DISABLED: "1" };

async function run(cwd: URL, ...args: string[]) {
  const child = spawn("pnpm", args, { cwd, env });
  let output = "";
  for (const stream of [child.stdout, child.stderr]) {
    stream.on("data", (text) => {
      output += text;
    });
  }
  const code = await new Promise((resolve) => child.on("close", resolve));
  if (code !== 0) throw new Error(`pnpm ${args.join(" ")} failed in ${cwd.pathname}\n${output}`);
}

function expectEqual(actual: unknown, expected: unknown, what: string) {
  if (actual !== expected) throw new Error(`${what}: expected ${expected}, got ${actual}`);
}

async function waitForServer(url: string) {
  for (let attempt = 0; attempt < 100; attempt++) {
    const ready = await fetch(url)
      .then((response) => response.ok)
      .catch(() => false);
    if (ready) return;
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error(`${url} did not start`);
}

async function checkForm(page: Page) {
  const form = page.getByRole("form", { name: "Letter" });
  await form.getByLabel("Your name").fill("Ines");
  await form.getByLabel("Section").selectOption("Books");
  await form.getByLabel("Letter", { exact: true }).fill("Dear editor");
  await form.getByText("On this site").click();
  await form.getByText("Shows").click();
  const answers = await form.evaluate((element) =>
    new URLSearchParams([...new FormData(element as HTMLFormElement)] as string[][]).toString(),
  );
  expectEqual(answers, "name=Ines&section=Books&letter=Dear+editor&print=site&topics=shows", "Answers in the form");

  const describedBy = (label: string) =>
    form
      .getByRole("textbox", { name: label, exact: true })
      .evaluate((element) => document.getElementById(element.getAttribute("aria-describedby") ?? "")?.textContent);
  expectEqual(await describedBy("Your name"), "As we should print it.", "Hint of the name");
  expectEqual((await describedBy("Letter"))?.trim(), "Write at least 10 words.", "Error of the letter");
  expectEqual(await form.getByRole("list", { name: "Topics" }).getByRole("listitem").count(), 2, "Tags in the list");
}

async function checkMagazine(page: Page) {
  const magazine = page.getByTestId("magazine");
  const measure = (selector: string, property: string) =>
    magazine
      .locator(selector)
      .first()
      .evaluate((element, name) => getComputedStyle(element).getPropertyValue(name), property);
  expectEqual(await measure(".np-article-header", "background-color"), "rgb(169, 200, 247)", "Header on blue");
  expectEqual(await measure(".np-pull-quote", "background-color"), "rgb(169, 200, 247)", "Pull quote on blue");
  expectEqual(await magazine.getByText("By Ines Calloway and Marc Oyelaran").count(), 1, "Two authors in the byline");
  expectEqual(await magazine.getByRole("term").count(), 1, "Facts without the empty one");
  await magazine.getByText("This picture does not load.").waitFor({ state: "hidden" });

  await magazine.getByRole("tab", { name: "Works" }).focus();
  await page.keyboard.press("ArrowRight");
  expectEqual(await magazine.getByRole("tab", { selected: true }).textContent(), "Shows", "Tab after the right arrow");
  expectEqual(await magazine.getByText("Three shows this year.").isVisible(), true, "Its panel");
  expectEqual(await magazine.getByText("Forty prints.").isVisible(), false, "The first panel");

  await magazine.getByText("Getting here", { exact: true }).click();
  await magazine.getByText("Take tram 4.").waitFor();
  await magazine.getByText("Free on Sundays.").waitFor({ state: "hidden" });

  const write = magazine.getByRole("button", { name: "Write to us" });
  await write.click();
  const dialog = page.getByRole("dialog", { name: "Write to the gallery" });
  await dialog.getByLabel("Your question").fill("Is there a lift?");
  await page.keyboard.press("Escape");
  await dialog.waitFor({ state: "hidden" });
  expectEqual(await write.evaluate((element) => element === document.activeElement), true, "Focus after closing");
  await write.click();
  await dialog.getByRole("button", { name: "Send" }).click();
  await dialog.waitFor({ state: "hidden" });
  expectEqual(await magazine.getByTestId("sent").textContent(), "Is there a lift?", "What the dialog sent");
}

async function checkPage(page: Page, url: string) {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    const missingPicture = message.location().url.endsWith("/not-there.jpg");
    if (message.type() === "error" && !missingPicture) errors.push(message.text());
  });
  await page.goto(url, { waitUntil: "networkidle" });

  const background = (name: string) =>
    page.getByRole("button", { name }).evaluate((element) => getComputedStyle(element).backgroundColor);
  expectEqual(await background("Save"), "rgb(236, 235, 231)", "Default theme");
  expectEqual(await background("Dark section"), "rgb(34, 34, 33)", "Dark section");
  expectEqual(await background("Bevy section"), "rgb(255, 255, 255)", "Bevy section");
  expectEqual(await background("Blue block"), "rgb(255, 255, 255)", "Blue block");

  await page.getByRole("button", { name: "Save" }).click();
  await page.getByRole("button", { name: "Saving…" }).waitFor();
  await page.getByRole("button", { name: "Save", pressed: true }).waitFor();

  await checkForm(page);
  await checkMagazine(page);

  await page.getByRole("link", { name: "Plan your visit" }).click();
  await page.waitForURL(/visit$/);
  await page.getByRole("heading", { name: "Plan your visit" }).waitFor();
  expectEqual(errors.join("\n"), "", "Browser errors");
}

async function testApp(name: string, port: number) {
  const cwd = new URL(`${name}/`, examples);
  await Promise.all(
    ["node_modules", "pnpm-lock.yaml"].map((path) => rm(new URL(path, cwd), { recursive: true, force: true })),
  );
  await run(cwd, "install", "--no-frozen-lockfile");

  for (const file of ["styles.css", "index.js"]) {
    const [built, installed] = await Promise.all([
      readFile(new URL(`packages/react/dist/${file}`, root), "utf8"),
      readFile(new URL(`node_modules/newsprint-ui/dist/${file}`, cwd), "utf8"),
    ]);
    expectEqual(installed === built, true, `${name} installed the newest ${file}`);
  }

  await run(cwd, "run", "build");
  await run(cwd, "run", "--if-present", "typecheck");

  const server = spawn("pnpm", ["run", "start"], { cwd, env, detached: true, stdio: "ignore" });
  try {
    const url = `http://127.0.0.1:${port}/`;
    await waitForServer(url);
    for (const type of [chromium, firefox, webkit]) {
      const browser = await type.launch();
      try {
        await checkPage(await browser.newPage({ colorScheme: "dark" }), url);
      } catch (error) {
        throw new Error(`${name} in ${type.name()}: ${(error as Error).message}`);
      } finally {
        await browser.close();
      }
    }
  } finally {
    if (server.pid) process.kill(-server.pid);
  }
  console.log(`${name}: installed, built, and passed in Chromium, Firefox and WebKit`);
}

await run(root, "--filter", "newsprint-ui...", "build");
await run(new URL("packages/react/", root), "pack", "--pack-destination", "../../examples");
const { version } = JSON.parse(await readFile(new URL("packages/react/package.json", root), "utf8"));
await rename(new URL(`newsprint-ui-${version}.tgz`, examples), new URL("newsprint-ui.tgz", examples));

const results = await Promise.allSettled(Object.entries(apps).map(([name, port]) => testApp(name, port)));
for (const result of results) {
  if (result.status === "rejected") {
    console.error(result.reason.message);
    process.exitCode = 1;
  }
}
