import { mkdir, writeFile } from "node:fs/promises";
import { categoryCss, schemeCss, themeCss, themeSettings } from "./css.ts";
import { loadTheme } from "./themes.ts";

const [base, bevy] = await Promise.all([loadTheme("default"), loadTheme("bevy")]);
const dist = new URL("../dist/", import.meta.url);

await mkdir(new URL("themes/", dist), { recursive: true });
await Promise.all([
  writeFile(new URL("tokens.css", dist), `${themeCss(base, themeSettings(bevy, base))}\n${schemeCss([base, bevy])}`),
  writeFile(new URL("categories.css", dist), categoryCss(base)),
  writeFile(
    new URL("themes/bevy.css", dist),
    `${themeCss(bevy)}\n${categoryCss(bevy).split("\n\n").slice(1).join("\n\n")}`,
  ),
]);
