import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import type { Plugin } from "vite";
import type { ThemeValues } from "./app/site-data.ts";
import { pageTexts, readExamples, readParts, readSearch, readSummaries } from "./read-pages.ts";
import { readReleases } from "./read-releases.ts";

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
    categories: Object.fromEntries(
      [...categories.matchAll(/block="(\w+)"\] \{\s+--np-color-block: (#\w+)/g)].map(([, name, value]) => [
        name,
        value,
      ]),
    ),
  };
}

const readers: Record<string, () => Promise<unknown>> = {
  search: readSearch,
  examples: readExamples,
  parts: readParts,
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
      const isText = /\.mdx$|\/examples\/.+\.tsx$/.test(file) && pageTexts.some((folder) => file.startsWith(folder));
      if (!isText && !file.includes("/.changeset/")) return;
      const { moduleGraph } = this.environment;
      const pages = Object.keys(readers).map((name) => moduleGraph.getModuleById(`\0${prefix}${name}`));
      return [...modules, ...pages.filter((page) => page != null)];
    },
  };
}
