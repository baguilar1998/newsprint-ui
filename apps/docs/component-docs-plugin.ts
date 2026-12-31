import { readdir, readFile } from "node:fs/promises";
import { basename } from "node:path";
import { fileURLToPath } from "node:url";
import { builtinResolvers, parse } from "react-docgen";
import type { Plugin } from "vite";

const prefix = "docs-of:";
const components = fileURLToPath(new URL("../../packages/react/src/", import.meta.url));
const literal = /^(".*"|[\d.]+|true|false)$/;
const resolver = new builtinResolvers.FindExportedDefinitionsResolver();

export async function readProps(filename: string) {
  return parse(await readFile(filename, "utf8"), { filename, resolver }).map((component) => {
    const props = Object.entries(component.props ?? {})
      .filter(([, prop]) => prop.tsType)
      .map(([name, prop]) => ({
        name,
        type: prop.tsType && "raw" in prop.tsType ? prop.tsType.raw : prop.tsType?.name,
        description: prop.description,
        defaultValue: String(prop.defaultValue?.value ?? "").match(literal)?.[0],
        required: Boolean(prop.required),
      }));
    return [component.displayName, props] as const;
  });
}

/** Gathers the text, examples and props in one component's folder, as "docs-of:button". */
export function componentDocsPlugin(): Plugin {
  return {
    name: "component-docs",
    enforce: "pre",
    resolveId: (id) => (id.startsWith(prefix) ? `\0${id}` : undefined),
    async load(id) {
      if (!id.startsWith(`\0${prefix}`)) return;
      const name = id.slice(prefix.length + 1);
      const folder = `${components}${name}/`;
      const files = await readdir(folder);
      const examples = (await readdir(`${folder}examples`)).filter((file) => file.endsWith(".tsx"));
      const parts = files
        .filter((file) => /^[\w-]+\.tsx$/.test(file))
        .sort((a, b) => Number(b === `${name}.tsx`) - Number(a === `${name}.tsx`));

      this.addWatchFile(folder);
      for (const file of files.filter((file) => /^[\w-]+\.tsx?$/.test(file))) this.addWatchFile(folder + file);

      const props = (await Promise.all(parts.map((file) => readProps(folder + file)))).flat();
      const path = (file: string) => JSON.stringify(folder + file);
      return `
import Text from ${path(`${name}.mdx`)};
${examples
  .map(
    (file, index) => `
import Live${index} from ${path(`examples/${file}`)};
import source${index} from ${path(`examples/${file}?raw`)};`,
  )
  .join("")}
export default {
  slug: ${JSON.stringify(name)},
  Text,
  props: ${JSON.stringify(Object.fromEntries(props))},
  examples: {
    ${examples
      .map((file, index) => `${JSON.stringify(basename(file, ".tsx"))}: { Live: Live${index}, source: source${index} }`)
      .join(",\n    ")}
  },
};`;
    },
    hotUpdate({ type, file, modules }) {
      if (type === "update" || !file.startsWith(components)) return;
      const [name] = file.slice(components.length).split("/");
      const page = this.environment.moduleGraph.getModuleById(`\0${prefix}${name}`);
      return page ? [...modules, page] : undefined;
    },
  };
}
