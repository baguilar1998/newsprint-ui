import { readFile } from "node:fs/promises";
import { parse } from "react-docgen";
import type { Plugin } from "vite";

const query = "?props";

export function propsPlugin(): Plugin {
  return {
    name: "component-props",
    enforce: "pre",
    async load(id) {
      if (!id.endsWith(query)) return;
      const filename = id.slice(0, -query.length);
      this.addWatchFile(filename);
      const [component] = parse(await readFile(filename, "utf8"), { filename });
      const props = Object.entries(component?.props ?? {})
        .filter(([, prop]) => prop.tsType)
        .map(([name, prop]) => ({
          name,
          type: prop.tsType && "raw" in prop.tsType ? prop.tsType.raw : prop.tsType?.name,
          description: prop.description,
          defaultValue: prop.defaultValue?.value,
        }));
      return `export default ${JSON.stringify(props)}`;
    },
  };
}
