import {
  Field,
  SearchField,
  type SearchFieldSuggestion,
} from "newsprint-ui";
import { useEffect, useState } from "react";

const topics = [
  "paper",
  "paper from mulberry bark",
  "pigments",
  "printmaking",
  "Prussian blue",
];

// Your own fetch() goes here.
async function askServer(words: string) {
  await new Promise((done) => setTimeout(done, 900));
  return topics
    .filter((topic) => topic.toLowerCase().includes(words))
    .map((text) => ({ text }));
}

export default function FromAServer() {
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [found, setFound] = useState<
    SearchFieldSuggestion[]
  >([]);
  const words = search.trim().toLowerCase();

  useEffect(() => {
    if (!words) return;
    let isLatest = true;
    setLoading(true);
    askServer(words)
      .catch(() => [])
      .then((answer) => {
        if (!isLatest) return;
        setFound(answer);
        setLoading(false);
      });
    return () => {
      isLatest = false;
    };
  }, [words]);

  return (
    <search>
      <form action="/search">
        <Field
          label="Search the archive"
          hint="Try paper, blue or anything else."
        >
          <SearchField
            name="q"
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
            suggestions={words ? found : []}
            loading={loading && words !== ""}
          />
        </Field>
      </form>
    </search>
  );
}
