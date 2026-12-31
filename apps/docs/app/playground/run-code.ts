import * as newsprint from "newsprint-ui";
import type { ComponentType } from "react";
import * as react from "react";
import * as jsx from "react/jsx-runtime";
import { transform } from "sucrase";

const packages: Record<string, unknown> = { "newsprint-ui": newsprint, react, "react/jsx-runtime": jsx };

/** The people and artworks that a few examples share. */
const shared = import.meta.glob<object>("../../../../packages/react/src/*/examples/*.ts", { eager: true });
const sharedFiles = Object.fromEntries(
  Object.entries(shared).map(([path, file]) => [path.split("/react/src").at(-1), file]),
);

function find(name: string, folder: string) {
  const found = packages[name] ?? sharedFiles[new URL(name, `file:///${folder}/examples/`).pathname];
  if (!found) throw new Error(`"${name}" is not here. Only "newsprint-ui" and "react" are.`);
  return found;
}

/** Turns the text of a file into its component. */
export function runCode(code: string, folder: string): ComponentType {
  const { code: script } = transform(code, {
    transforms: ["typescript", "jsx", "imports"],
    jsxRuntime: "automatic",
    production: true,
  });
  const file: { default?: ComponentType } = {};
  new Function("require", "exports", script)((name: string) => find(name, folder), file);
  if (typeof file.default !== "function") throw new Error("Start your component with “export default function”.");
  return file.default;
}

/** Says the same in fewer words, and where to look. */
export function describeProblem(error: unknown) {
  const message = error instanceof Error ? error.message : String(error);
  const [, words, line] = message.match(/^(.+) \((\d+):\d+\)$/) ?? [];
  if (words) return `Line ${line}: ${words}.`;
  // Chromium and Firefox say "Card is not defined", and Safari "Can't find variable: Card".
  const missing = message
    .match(/^(\w+) is not defined$|^Can't find variable: (\w+)$/)
    ?.slice(1)
    .find(Boolean);
  if (missing && missing in newsprint) return `${missing} is not in the import from "newsprint-ui" at the top.`;
  return message;
}
