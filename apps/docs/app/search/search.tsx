import { Button, Dialog, Field, SearchIcon, TextInput } from "newsprint-ui";
import { type KeyboardEvent, useRef, useState } from "react";
import { Link } from "react-router";
import { find, type SearchEntry } from "./find.ts";
import { useSearchKeys } from "./use-search-keys.ts";

const mostShown = 20;

function countOf(results: SearchEntry[], search: string) {
  if (!search.trim()) return "Try dialog, dark, caption or loading.";
  if (!results.length) return `Nothing found for “${search.trim()}”. Try another word.`;
  if (results.length === 1) return "1 result";
  if (results.length > mostShown) return `${results.length} results. These are the first ${mostShown}.`;
  return `${results.length} results`;
}

export function Search() {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [entries, setEntries] = useState<SearchEntry[]>();
  const [search, setSearch] = useState("");
  const results = find(entries ?? [], search);

  const open = async () => {
    if (!dialog.current?.open) dialog.current?.showModal();
    input.current?.focus();
    input.current?.select();
    setEntries((await import("docs-data:search")).default);
  };
  useSearchKeys(open);

  const move = (event: KeyboardEvent<HTMLElement>) => {
    const places = [input.current, ...(list.current?.querySelectorAll("a") ?? [])];
    const place = places.indexOf(document.activeElement as HTMLInputElement);
    const next = { ArrowDown: place + 1, ArrowUp: place - 1 }[event.key];
    if (next === undefined || place < 0) return;
    event.preventDefault();
    places[Math.max(0, Math.min(next, places.length - 1))]?.focus();
  };

  return (
    <>
      <Button aria-keyshortcuts="/ Control+K Meta+K" aria-haspopup="dialog" onClick={open}>
        <SearchIcon /> <span className="search-word">Search</span>
      </Button>
      <Dialog ref={dialog} title="Search" closeText="Close search" className="search">
        {/* biome-ignore lint/a11y/noStaticElementInteractions: the arrow keys move between the box and the links */}
        <div onKeyDown={move}>
          <Field label="Find a component, an option or a page" hint="Move through the results with the arrow keys.">
            <TextInput
              ref={input}
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") list.current?.querySelector("a")?.click();
                // Some browsers use the first Escape to empty the box.
                if (event.key === "Escape") dialog.current?.close();
              }}
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
            />
          </Field>
          <p role="status" className="search-count">
            {entries && countOf(results, search)}
          </p>
          <ul ref={list} aria-label="Results" className="search-results" hidden={!results.length}>
            {results.slice(0, mostShown).map(({ kind, title, of, note, path }) => (
              <li key={`${kind} ${of} ${title}`}>
                <Link to={path} onClick={() => dialog.current?.close()}>
                  <b>{title}</b>
                  <span>
                    {of ? `${kind} of ${of}` : kind}
                    {note && `. ${note}`}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Dialog>
    </>
  );
}
