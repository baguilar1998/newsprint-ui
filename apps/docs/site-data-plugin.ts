import { readdir, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import type { Plugin } from "vite";
import type { Release, ThemeValues } from "./app/site-data.ts";
import { pageTexts, readSearch, readSummaries } from "./read-pages.ts";

const root = fileURLToPath(new URL("../../", import.meta.url));
const prefix = "docs-data:";
const variable = /(--np-[\w-]+): (.+);/g;

const readVariables = (css: string) =>
  Object.fromEntries([...css.matchAll(variable)].map(([, name, value]) => [name, value]));

async function readTheme(file: string): Promise<ThemeValues> {
  const css = await readFile(`${root}packages/tokens/dist/${file}`, "utf8");
  const [desktop = "", phone = ""] = css.split("@layer newsprint.schemes {")[0]!.split("@media");
  return { desktop: readVariables(desktop), phone: readVariables(phone) };
}

async function readThemes() {
  const categories = await readFile(`${root}packages/tokens/dist/categories.css`, "utf8");
  return {
    default: await readTheme("tokens.css"),
    bevy: await readTheme("themes/bevy.css"),
    categories: Object.fromEntries(
      [...categories.matchAll(/block="(\w+)"\] \{\s+--np-color-block: (#\w+)/g)].map(([, name, value]) => [
        name,
        value,
      ]),
    ),
  };
}

const oneLine = (text: string) => text.trim().replace(/\s+/g, " ");

async function readReleases(): Promise<Release[]> {
  const folder = `${root}.changeset/`;
  const files = (await readdir(folder)).filter((file) => file.endsWith(".md") && file !== "README.md");
  const coming = await Promise.all(
    files.map(async (file) => oneLine((await readFile(folder + file, "utf8")).split(/^---$/m).slice(2).join("---"))),
  );
  const changelog = await readFile(`${root}packages/react/CHANGELOG.md`, "utf8").catch(() => "");
  const published = changelog
    .split(/^## /m)
    .slice(1)
    .map((release) => {
      const [version = "", ...changes] = release.split(/^- (?:[0-9a-f]{7,}: )?/m);
      return { name: version.split("\n")[0]!, changes: changes.map((change) => oneLine(change.split(/^#/m)[0]!)) };
    });
  const name = published.length ? "Coming next" : "Coming in 0.1";
  return coming.length ? [{ name, changes: coming }, ...published] : published;
}

const readers: Record<string, () => Promise<unknown>> = {
  search: readSearch,
  summaries: readSummaries,
  themes: readThemes,
  releases: readReleases,
};

/** What the pages know about the repository, such as "docs-data:themes". It is read when the site is built. */
export function siteDataPlugin(): Plugin {
  return {
    name: "site-data",
    resolveId: (id) => (id.startsWith(prefix) ? `\0${id}` : undefined),
    async load(id) {
      if (!id.startsWith(`\0${prefix}`)) return;
      const data = await readers[id.slice(prefix.length + 1)]!();
      return `export default ${JSON.stringify(data)};`;
    },
    hotUpdate({ file, modules }) {
      const isText = file.endsWith(".mdx") && pageTexts.some((folder) => file.startsWith(folder));
      if (!isText && !file.includes("/.changeset/")) return;
      const { moduleGraph } = this.environment;
      const pages = Object.keys(readers).map((name) => moduleGraph.getModuleById(`\0${prefix}${name}`));
      return [...modules, ...pages.filter((page) => page != null)];
    },
  };
}
