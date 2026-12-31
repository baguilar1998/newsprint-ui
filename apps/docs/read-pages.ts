import { readdir, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { componentPages, idOf, pathOf, sitePages } from "./app/pages.ts";
import type { SearchEntry } from "./app/search/find.ts";
import type { ExampleGroup, PartProp } from "./app/site-data.ts";
import { readProps } from "./component-docs-plugin.ts";

const components = fileURLToPath(new URL("../../packages/react/src/", import.meta.url));
const tokens = fileURLToPath(new URL("../../packages/tokens/dist/tokens.css", import.meta.url));
const texts = fileURLToPath(new URL("./app/", import.meta.url));

const attribute = /(\w+)=(?:"([^"]*)"|\{\s*(?:"([^"]*)"|'([^']*)'|`([^`]*)`)\s*\})/g;

/** The attributes of every <Name …> in a page's text. They hold plain words only. */
function readTags(text: string, name: string) {
  const tag = new RegExp(`<${name}((?:\\s+${attribute.source.replace("(\\w+)", "\\w+")})+)\\s*>`, "g");
  const tags = [...text.matchAll(tag)].map(([, attributes = ""]) =>
    Object.fromEntries(
      [...attributes.matchAll(attribute)].map(([, key, ...values]) => [key, values.find((value) => value != null)]),
    ),
  );
  const expected = text.split(`<${name} `).length + text.split(`<${name}\n`).length - 2;
  if (tags.length !== expected) throw new Error(`Search cannot read every <${name}> in this text:\n${text}`);
  return tags as Record<string, string>[];
}

const readText = (file: string) => readFile(file, "utf8").catch(() => "");

async function readComponent({ slug, name, words }: (typeof componentPages)[number]): Promise<SearchEntry[]> {
  const folder = `${components}${slug}/`;
  const text = await readText(`${folder}${slug}.mdx`);
  const path = pathOf(slug);
  const files = (await readdir(folder)).filter((file) => /^[\w-]+\.tsx$/.test(file));
  const parts = (await Promise.all(files.map((file) => readProps(folder + file)))).flat();

  return [
    { kind: "Component", title: name, note: readTags(text, "Title")[0]?.summary, path, words },
    ...readTags(text, "Work").map(({ name: work = "", title = "", option }) => ({
      kind: "Option" as const,
      title,
      of: name,
      note: option,
      path: `${path}#option-${work}`,
    })),
    ...parts.flatMap(([part = "", props]) =>
      props.map((prop) => ({
        kind: "Prop" as const,
        title: prop.name,
        of: part,
        note: prop.description,
        path: `${path}#props`,
      })),
    ),
  ];
}

const sitePageFiles = (path: string) => [`${texts}${path.slice(1)}.mdx`, `${texts}${path.slice(1)}/index.mdx`];

async function readSitePage({ path, name, summary, words }: (typeof sitePages)[number]): Promise<SearchEntry[]> {
  const text = (await Promise.all(sitePageFiles(path).map(readText))).join("");
  const kind = path.startsWith("/patterns/") ? "Pattern" : "Page";
  return [
    { kind, title: name, note: summary, path, words },
    ...readTags(text, "Section").map(({ title = "" }) => ({
      kind: "Section" as const,
      title,
      of: name,
      path: `${path}#${idOf(title)}`,
    })),
  ];
}

const variablePages = [
  { path: "/foundations/colour", of: "Colour", names: /^--np-(light|dark|color)-/ },
  { path: "/foundations/type", of: "Type", names: /^--np-(font|text|weight|line-height|letter-spacing)-/ },
  { path: "/foundations/spacing", of: "Spacing and grid", names: /^--np-(space|layout|grid|control)-/ },
];

async function readVariables(): Promise<SearchEntry[]> {
  const css = await readText(tokens);
  const names = [...new Set([...css.matchAll(/^ {2}(--np-[\w-]+):/gm)].map(([, name = ""]) => name))];
  return names.flatMap((title) => {
    const page = variablePages.find(({ names }) => names.test(title));
    return page ? [{ kind: "Variable", title, of: page.of, path: page.path }] : [];
  });
}

export async function readSearch() {
  const pages = [...componentPages.map(readComponent), ...sitePages.map(readSitePage), readVariables()];
  return (await Promise.all(pages)).flat();
}

/** Every example that a component's page shows, for the playground. */
export function readExamples(): Promise<ExampleGroup[]> {
  return Promise.all(
    componentPages.map(async ({ slug, name }) => {
      const works = readTags(await readText(`${components}${slug}/${slug}.mdx`), "Work");
      const examples = works.map(async ({ name: work = "", title = "" }) => {
        const code = await readFile(`${components}${slug}/examples/${work}.tsx`, "utf8");
        return { id: `${slug}/${work}`, title, code: code.trim() };
      });
      return { slug, name, examples: await Promise.all(examples) };
    }),
  );
}

/** The props of every component that people can import, for the suggestions in the playground. */
export async function readParts(): Promise<Record<string, PartProp[]>> {
  const parts = componentPages.map(async ({ slug }) => {
    const folder = `${components}${slug}/`;
    const exported = await readText(`${folder}index.ts`);
    const files = (await readdir(folder)).filter((file) => /^[\w-]+\.tsx$/.test(file));
    const found = (await Promise.all(files.map((file) => readProps(folder + file)))).flat();
    return found.filter(([name]) => new RegExp(`\\b${name}\\b`).test(exported));
  });
  return Object.fromEntries((await Promise.all(parts)).flat());
}

export async function readSummaries() {
  const summaries = await Promise.all(
    componentPages.map(async ({ slug }) => [
      pathOf(slug),
      readTags(await readText(`${components}${slug}/${slug}.mdx`), "Title")[0]?.summary,
    ]),
  );
  return Object.fromEntries([...summaries, ...sitePages.map(({ path, summary }) => [path, summary])]);
}

export const pageTexts = [components, texts];
