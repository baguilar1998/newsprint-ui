export interface SearchEntry {
  kind: "Component" | "Pattern" | "Page" | "Option" | "Section" | "Prop" | "Variable";
  title: string;
  /** The page or component that it belongs to. */
  of?: string;
  note?: string;
  path: string;
  words?: string;
}

const kindOrder: SearchEntry["kind"][] = ["Component", "Page", "Pattern", "Option", "Section", "Prop", "Variable"];

const splitWords = (text: string) =>
  text
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);

const squash = (text: string) => splitWords(text).join("");

/** Lower is better. Without a value, the entry does not match. */
function rank({ kind, title, of = "", note = "", words = "" }: SearchEntry, search: string) {
  const whole = squash(search);
  const terms = splitWords(search);
  const has = (text: string) => {
    const names = splitWords(text);
    return terms.every((term) => names.some((name) => name.startsWith(term)));
  };
  const isPage = kindOrder.indexOf(kind) < 3;
  const checks = [
    squash(title) === whole,
    isPage && squash(title).startsWith(whole),
    isPage && has(title),
    isPage && has(`${title} ${words}`),
    squash(title).startsWith(whole),
    has(`${title} ${of}`),
    has(`${title} ${of} ${note}`),
  ];
  const first = checks.indexOf(true);
  return first < 0 ? undefined : first * kindOrder.length + kindOrder.indexOf(kind);
}

export function find(entries: SearchEntry[], search: string) {
  if (!squash(search)) return [];
  return entries
    .map((entry) => ({ entry, rank: rank(entry, search) }))
    .filter((result) => result.rank !== undefined)
    .sort((a, b) => a.rank! - b.rank! || a.entry.title.length - b.entry.title.length)
    .map(({ entry }) => entry);
}
