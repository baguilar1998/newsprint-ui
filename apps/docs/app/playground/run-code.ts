import * as newsprint from "newsprint-ui";
import type { ComponentType } from "react";
import * as react from "react";
import * as jsx from "react/jsx-runtime";
import { type Transform, transform } from "sucrase";
import type { Problem } from "./messages.ts";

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

const read = (code: string, transforms: Transform[]) =>
  transform(code, { transforms, jsxRuntime: "automatic", production: true }).code;

const placeOf = ({ line = 0, column = 0 }: Problem) => line * 1000 + column;

/**
 * Sucrase reads a broken tag a second time, as a type, and then points at the start of it. Without types it points at
 * the mistake itself, but it stops at the first type. So the later of the two is the better one.
 */
function toScript(code: string) {
  try {
    return read(code, ["typescript", "jsx", "imports"]);
  } catch (error) {
    try {
      read(code, ["jsx", "imports"]);
    } catch (other) {
      if (placeOf(describeProblem(other)) > placeOf(describeProblem(error))) throw other;
    }
    throw error;
  }
}

/** Turns the text of a file into its component. */
export function runCode(code: string, id: string): ComponentType {
  const folder = id.split("/")[0] ?? "";
  const file: { default?: ComponentType } = {};
  new Function("require", "exports", toScript(code))((name: string) => find(name, folder), file);
  if (typeof file.default !== "function") throw new Error("Start your component with “export default function”.");
  return file.default;
}

/** Says the same in fewer words, and where to look. */
export function describeProblem(error: unknown): Problem {
  const message = error instanceof Error ? error.message : String(error);
  const [, words, line, column] = message.match(/^(.+) \((\d+):(\d+)\)$/) ?? [];
  if (words) return { text: `Line ${line}: ${words}.`, line: Number(line), column: Number(column) };
  // Chromium and Firefox say "Card is not defined", and Safari "Can't find variable: Card".
  const missing = message
    .match(/^(\w+) is not defined$|^Can't find variable: (\w+)$/)
    ?.slice(1)
    .find(Boolean);
  if (missing && missing in newsprint) return { text: `${missing} is not imported from "newsprint-ui".`, missing };
  return { text: message };
}
