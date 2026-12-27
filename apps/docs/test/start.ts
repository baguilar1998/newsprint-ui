import { guidePages, idOf } from "../app/pages.ts";
import { type Checks, copiedText, hasStarted } from "./checks.ts";

const steps = [
  "1. Start a project",
  "2. Add Newsprint UI",
  "3. Add the styles",
  "4. Show a button",
  "5. Write your first article",
];

/** Each guide has every step, and the package manager that people choose stays chosen. */
export async function checkStart({ check, open }: Checks) {
  const start = await open("/start/");
  for (const { path, name } of guidePages) {
    const link = start.locator("main").getByRole("link", { name, exact: true });
    check((await link.getAttribute("href")) === path, `there is no way to the guide for ${name}`);
  }

  for (const { path, name } of guidePages) {
    const guide = await open(`${path}/`);
    for (const step of steps) {
      check(await guide.locator(`[id="${idOf(step)}"]`).isVisible(), `the guide for ${name} has no step "${step}"`);
    }
    check(await guide.getByRole("button", { name: "Subscribe" }).isVisible(), `${name} does not show its button`);
    await guide.close();
  }

  const guide = await open("/start/next/");
  const commands = guide.locator(".commands");
  const chosen = () => commands.getByRole("tab", { selected: true }).allInnerTexts();
  const copyFirst = async () => {
    await commands.first().getByRole("button", { name: "Copy the code" }).click();
    return copiedText(guide);
  };
  check(
    (await chosen()).every((name) => name === "npm"),
    "it does not start with npm",
  );
  check(
    (await copyFirst()) === "npx create-next-app@latest magazine --yes\ncd magazine",
    "it copies the wrong command",
  );

  await commands.first().getByRole("tab", { name: "pnpm" }).click();
  const all = await chosen();
  check(all.length > 2 && all.every((name) => name === "pnpm"), "the other commands do not follow the choice of pnpm");
  check((await copyFirst()).startsWith("pnpm create next-app"), "it does not copy the command for pnpm");

  await guide.goto(new URL("/start/astro/", guide.url()).href, { waitUntil: "networkidle" });
  await hasStarted(guide);
  check(
    (await chosen()).every((name) => name === "pnpm"),
    "the next guide forgets the choice of pnpm",
  );

  const picture = await guide.getByRole("link", { name: "this picture" }).getAttribute("href");
  check((await guide.request.get(new URL(picture ?? "/none", guide.url()).href)).ok(), "the picture is not there");
}
