import groups from "docs-data:examples";
import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { pathOf, playgroundPage, playgroundPathOf } from "../pages.ts";
import starterCode from "./starter.tsx?raw";

export interface PlaygroundFile {
  id: string;
  title: string;
  code: string;
  /** The component that it is an example of. The first file has none. */
  part?: { name: string; path: string };
}

export const starter: PlaygroundFile = { id: "", title: "A show", code: starterCode.trim() };

const files = new Map([
  [starter.id, starter],
  ...groups.flatMap(({ slug, name, examples }) =>
    examples.map((example) => {
      const file = { ...example, part: { name, path: `${pathOf(slug)}#option-${example.id.split("/")[1]}` } };
      return [example.id, file] as const;
    }),
  ),
]);

export const filePath = (id: string) => (id ? playgroundPathOf(id) : playgroundPage.path);

interface Saved {
  /** Only the code that someone changed. */
  edits: Record<string, string>;
  open: string[];
}

const key = "playground";

/** The browser keeps the work, so a reload does not take it away. */
function readSaved(): Saved {
  try {
    const { edits, open } = JSON.parse(localStorage.getItem(key) ?? "") as Saved;
    const known = Object.entries(edits).filter(([id, code]) => files.has(id) && typeof code === "string");
    return { edits: Object.fromEntries(known), open: open.filter((id) => known.some(([edited]) => edited === id)) };
  } catch {
    return { edits: {}, open: [] };
  }
}

/** A file that nobody changed makes room for the next one, so that looking around does not fill the tabs. */
function openFile(saved: Saved, id: string, last?: string): Saved {
  if (saved.open.includes(id)) return saved;
  const makesRoom = last !== undefined && !(last in saved.edits) && saved.open.includes(last);
  return { ...saved, open: makesRoom ? saved.open.map((tab) => (tab === last ? id : tab)) : [...saved.open, id] };
}

/** The files that are open, as in an editor. The address says which one is in front. */
export function useFiles() {
  const [search] = useSearchParams();
  const navigate = useNavigate();
  const file = files.get(search.get("example") ?? "") ?? starter;
  const [front, setFront] = useState(file.id);
  const [saved, setSaved] = useState(() => openFile(readSaved(), file.id));

  if (front !== file.id) {
    setFront(file.id);
    setSaved(openFile(saved, file.id, front));
  }

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(saved));
    } catch {}
  }, [saved]);

  return {
    file,
    code: saved.edits[file.id] ?? file.code,
    tabs: saved.open.flatMap((id) => files.get(id) ?? []),
    isChanged: (id: string) => id in saved.edits,
    change: (code: string) =>
      setSaved(({ open, edits: { [file.id]: _, ...others } }) => ({
        open,
        edits: code === file.code ? others : { ...others, [file.id]: code },
      })),
    /** The changes stay, for when someone opens it again. */
    async close(id: string) {
      const place = saved.open.indexOf(id);
      const next = saved.open[place - 1] ?? saved.open[place + 1] ?? starter.id;
      if (id === file.id) await navigate(filePath(next), { replace: true });
      setSaved((last) => ({ ...last, open: last.open.filter((tab) => tab !== id) }));
    },
  };
}
