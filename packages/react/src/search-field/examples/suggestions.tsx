import {
  Field,
  SearchField,
  type SearchFieldSuggestion,
} from "newsprint-ui";
import { useState } from "react";

const collection: SearchFieldSuggestion[] = [
  {
    text: "Katsushika Hokusai",
    note: "Artist, 1760 to 1849",
    href: "#hokusai",
  },
  {
    text: "Utagawa Hiroshige",
    note: "Artist, 1797 to 1858",
    href: "#hiroshige",
  },
  {
    text: "Under the Wave off Kanagawa",
    note: "Woodcut by Hokusai, about 1831",
    href: "#under-the-wave",
  },
  {
    text: "Fine Wind, Clear Morning",
    note: "Woodcut by Hokusai, about 1831",
    href: "#fine-wind",
  },
  {
    text: "Sudden Shower over Shin-Ohashi Bridge",
    note: "Woodcut by Hiroshige, 1857",
    href: "#sudden-shower",
  },
  { text: "woodcut" },
  { text: "waves and water" },
  { text: "views of Mount Fuji" },
];

const has =
  (words: string) => (one: SearchFieldSuggestion) =>
    `${one.text} ${one.note}`.toLowerCase().includes(words);

export default function Suggestions() {
  const [search, setSearch] = useState("");
  const words = search.trim().toLowerCase();
  const found = words ? collection.filter(has(words)) : [];

  return (
    <search>
      <form action="/collection">
        <Field label="Search the collection">
          <SearchField
            name="q"
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
            suggestions={found}
          />
        </Field>
      </form>
    </search>
  );
}
