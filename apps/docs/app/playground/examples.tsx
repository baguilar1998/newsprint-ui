import groups from "docs-data:examples";
import { ChevronDownIcon, Field, TextInput } from "newsprint-ui";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { pageGroups } from "../pages.ts";
import { filePath, starter } from "./use-files.ts";

const bySlug = new Map(groups.map((group) => [group.slug, group]));

interface ExamplesProps {
  current: string;
  isChanged: (id: string) => boolean;
  onOpen: () => void;
}

/** Every example, under its component. */
export function Examples({ current, isChanged, onOpen }: ExamplesProps) {
  const [words, setWords] = useState("");
  const list = useRef<HTMLDivElement>(null);
  const wanted = words.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = (text: string) => wanted.every((word) => text.toLowerCase().includes(word));

  // biome-ignore lint/correctness/useExhaustiveDependencies: the list follows the file in front
  useEffect(() => {
    list.current?.querySelector("[aria-current]")?.scrollIntoView({ block: "center" });
  }, [current]);

  const link = (id: string, title: string) => (
    <Link
      to={filePath(id)}
      replace
      preventScrollReset
      aria-current={id === current ? "page" : undefined}
      onClick={onOpen}
    >
      {title}
      {isChanged(id) && <Changed />}
    </Link>
  );

  const found = pageGroups.flatMap(({ name, pages }) => {
    const parts = pages.flatMap(({ slug, name, words = "" }) => {
      const all = bySlug.get(slug)?.examples ?? [];
      const examples = all.filter(({ title }) => matches(`${name} ${words} ${title}`));
      return examples.length ? [{ slug, name, examples }] : [];
    });
    return parts.length ? [{ name, parts }] : [];
  });

  return (
    <nav className="ide-examples" aria-label="Examples">
      <Field label="Find an example">
        <TextInput type="search" value={words} onChange={(event) => setWords(event.target.value)} />
      </Field>
      <div className="ide-list" ref={list}>
        {!wanted.length && link(starter.id, starter.title)}
        {found.map(({ name, parts }) => (
          <section key={name} aria-label={name}>
            <p>{name}</p>
            {parts.map(({ slug, name, examples }) => (
              <details key={slug} open={wanted.length > 0 || current.startsWith(`${slug}/`)}>
                <summary>
                  <ChevronDownIcon />
                  {name}
                </summary>
                <ul>
                  {examples.map(({ id, title }) => (
                    <li key={id}>{link(id, title)}</li>
                  ))}
                </ul>
              </details>
            ))}
          </section>
        ))}
        {!found.length && <p role="status">No example has these words.</p>}
      </div>
    </nav>
  );
}

export const Changed = () => (
  <span className="ide-changed">
    <span className="np-visually-hidden">, changed</span>
  </span>
);
