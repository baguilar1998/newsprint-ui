const ours = /import\s*\{([^}]*)\}\s*from\s*"newsprint-ui"/;
const longestLine = 60;

/** The change that imports one more component, or nothing when it is there already. */
export function importOf(code: string, name: string) {
  const found = ours.exec(code);
  if (!found) return { from: 0, to: 0, insert: `import { ${name} } from "newsprint-ui";\n` };
  const names = (found[1] ?? "").split(",").flatMap((word) => word.trim() || []);
  if (names.includes(name)) return;
  const all = [...names, name].sort((a, b) => a.localeCompare(b));
  const line = `import { ${all.join(", ")} } from "newsprint-ui"`;
  const insert =
    line.length < longestLine ? line : `import {\n${all.map((word) => `  ${word},\n`).join("")}} from "newsprint-ui"`;
  return { from: found.index, to: found.index + found[0].length, insert };
}

export function withImport(code: string, name: string) {
  const change = importOf(code, name);
  return change ? code.slice(0, change.from) + change.insert + code.slice(change.to) : code;
}
