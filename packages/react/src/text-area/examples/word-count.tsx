import { Field, TextArea } from "newsprint-ui";
import { useState } from "react";

const countWords = (words: string) =>
  words.split(/\s+/).filter(Boolean).length;

export default function WordCount() {
  const [words, setWords] = useState(
    "A colour maker in Berlin wanted red.",
  );
  const over = countWords(words) - 10;
  return (
    <Field
      label="Summary"
      hint="No more than 10 words."
      error={
        over > 0 &&
        `Take out ${over} ${over === 1 ? "word" : "words"}.`
      }
    >
      <TextArea
        rows={2}
        value={words}
        onChange={(event) => setWords(event.target.value)}
      />
    </Field>
  );
}
