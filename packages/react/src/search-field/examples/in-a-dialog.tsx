import {
  Button,
  Dialog,
  Field,
  SearchField,
  type SearchFieldSuggestion,
  SearchIcon,
} from "newsprint-ui";
import { useRef, useState } from "react";

const stories: SearchFieldSuggestion[] = [
  { text: "After the wave", href: "#after", note: "Essay" },
  { text: "Under the wave", href: "#under", note: "Essay" },
  {
    text: "The last blue mill",
    href: "#mill",
    note: "Report",
  },
  {
    text: "A mistake in Berlin",
    href: "#berlin",
    note: "Report",
  },
];

export default function InADialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const box = useRef<HTMLInputElement>(null);
  const [search, setSearch] = useState("");
  const words = search.trim().toLowerCase();

  const open = () => {
    dialog.current?.showModal();
    box.current?.focus();
  };

  return (
    <>
      <Button aria-haspopup="dialog" onClick={open}>
        <SearchIcon /> Search
      </Button>
      <Dialog ref={dialog} title="Search">
        <search>
          <form action="/search">
            <Field label="Find a story">
              <SearchField
                ref={box}
                name="q"
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                suggestions={stories.filter(
                  ({ text }) =>
                    words &&
                    text.toLowerCase().includes(words),
                )}
              />
            </Field>
          </form>
        </search>
      </Dialog>
    </>
  );
}
