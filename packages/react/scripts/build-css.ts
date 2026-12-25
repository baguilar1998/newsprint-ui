import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";

const dist = new URL("../dist/", import.meta.url);
const importRule = /^@import "(.+)";$/gm;

async function inlineImports(file: URL): Promise<string> {
  const css = await readFile(file, "utf8");
  const imported = await Promise.all(
    [...css.matchAll(importRule)].map(async ([rule, path]) => {
      const target = path!.startsWith(".") ? new URL(path!, file) : new URL(import.meta.resolve(path!));
      return [rule, await inlineImports(target)] as const;
    }),
  );
  return imported.reduce((result, [rule, content]) => result.replace(rule, () => content), css);
}

await mkdir(new URL("themes/", dist), { recursive: true });
await writeFile(new URL("styles.css", dist), await inlineImports(new URL("../src/styles/index.css", import.meta.url)));

for (const file of ["categories.css", "themes/bevy.css"]) {
  await copyFile(new URL(import.meta.resolve(`@newsprint-ui/tokens/${file}`)), new URL(file, dist));
}

await writeFile(new URL("css.d.ts", dist), "export {};\n");
