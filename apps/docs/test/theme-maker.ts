import { type Checks, copiedText } from "./checks.ts";

const styleOf = (element: Element, property: string) => getComputedStyle(element).getPropertyValue(property);

export async function checkThemeMaker({ check, open }: Checks) {
  const page = await open("/foundations/themes/");
  const maker = page.locator(".maker");
  const status = maker.getByRole("status").first();
  const colour = (name: string) => maker.getByLabel(name, { exact: true });

  check((await status.innerText()).includes("enough contrast"), "it warns about the theme we made ourselves");
  await colour("Light ink").fill("#cccccc");
  check(
    (await status.innerText()).includes("Ink on the page, light: 1.6\u00a0to\u00a01"),
    "it does not warn about pale words",
  );
  await colour("Light ink").fill("#3a0d2e");
  check((await status.innerText()).includes("enough contrast"), "it still warns after a good colour");

  await colour("Light page").fill("#fff4e6");
  await colour("Dark ink").fill("#ffe9c9");
  await colour("Dark page").fill("#201018");
  await colour("Block").fill("#a9e5c8");
  await maker.getByLabel("Headlines").selectOption("Courier New");
  await maker.getByLabel("Reading").selectOption("Libre Franklin");
  await maker.getByLabel("Controls").selectOption("Georgia");
  await maker.getByLabel("Corners").selectOption("8px");
  await maker.getByLabel("Spacing step").selectOption("6px");
  await maker.getByRole("button", { name: "Copy the code" }).click();
  const css = await copiedText(page);
  check(css.startsWith('[data-np-theme="mine"] {'), "it does not copy the CSS");

  const look = {
    page: ["html", "background-color", "rgb(255, 244, 230)"],
    ink: ["h2", "color", "rgb(58, 13, 46)"],
    block: [".np-pull-quote", "background-color", "rgb(169, 229, 200)"],
    headlines: ["h1", "font-family", '"Courier New", monospace'],
    reading: [".np-article-text p:not([class])", "font-family", '"Libre Franklin", system-ui, sans-serif'],
    controls: [".np-button", "font-family", "Georgia, serif"],
    corners: [".np-button", "border-radius", "8px"],
    spacing: [".np-button", "padding-left", "24px"],
  } as const;

  for (const scheme of ["light", "dark"] as const) {
    const site = await open("/patterns/article/full/", { colorScheme: scheme });
    await site.addStyleTag({ content: css.replace('"mine"', '"copied"') });
    await site.evaluate(() => {
      document.documentElement.dataset.npTheme = "copied";
      const quote = document.querySelector<HTMLElement>(".np-pull-quote");
      if (quote) quote.dataset.npBlock = "";
    });
    const expected = {
      ...look,
      ...(scheme === "dark" && {
        page: ["html", "background-color", "rgb(32, 16, 24)"],
        ink: ["h2", "color", "rgb(255, 233, 201)"],
      }),
    };
    for (const [name, [selector, property, value]] of Object.entries(expected)) {
      const actual = await site.locator(selector).first().evaluate(styleOf, property);
      const same = actual.replace(/["']/g, "") === value.replace(/["']/g, "");
      check(same, `the copied ${name} gives ${actual} in ${scheme}, not ${value}`);
    }
  }

  await maker.getByRole("button", { name: "Start again" }).click();
  check((await maker.locator("pre").count()) === 0, "starting again does not take the CSS away");
}
