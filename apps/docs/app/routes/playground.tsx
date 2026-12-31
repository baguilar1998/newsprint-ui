import groups from "docs-data:examples";
import { Button, Field, Notice, Select, TextArea } from "newsprint-ui";
import { useState, useSyncExternalStore } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { CopyButton, Title } from "../mdx.tsx";
import { playgroundPage, playgroundPathOf, previewPath } from "../pages.ts";
import starterCode from "../playground/starter.tsx?raw";
import { usePreview } from "../playground/use-preview.ts";

const starter = { id: "", title: "A show", code: starterCode.trim() };
const examples = groups.flatMap(({ examples }) => examples);
const sizes = ["Phone", "Half", "Full"] as const;

/** Kept here, so that a look at another page does not take them away. */
let lastEdits: Record<string, string | undefined> = {};

/** The page is built without an address, so the example in it only counts once React runs. */
function useExample() {
  const [search] = useSearchParams();
  const isRunning = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  return (isRunning && examples.find(({ id }) => id === search.get("example"))) || starter;
}

export default function PlaygroundPage() {
  const example = useExample();
  const navigate = useNavigate();
  const [edits, setEdits] = useState(lastEdits);
  const [size, setSize] = useState<(typeof sizes)[number]>("Half");
  const code = edits[example.id] ?? example.code;
  const change = (text?: string) => {
    lastEdits = { ...lastEdits, [example.id]: text };
    setEdits(lastEdits);
  };
  const { frame, problem } = usePreview(code, example.id.split("/")[0] ?? "");

  const choose = (id: string) =>
    navigate(id ? playgroundPathOf(id) : playgroundPage.path, { replace: true, preventScrollReset: true });

  return (
    <article className="page">
      <Title summary={playgroundPage.summary}>{playgroundPage.name}</Title>
      <div className="playground" data-size={size}>
        <div className="playground-tools">
          <Field label="Start from">
            <Select value={example.id} onChange={(event) => choose(event.target.value)}>
              <option value="">{starter.title}</option>
              {groups.flatMap(({ name, examples }) =>
                examples.map(({ id, title }) => (
                  <option key={id} value={id}>
                    {name}: {title}
                  </option>
                )),
              )}
            </Select>
          </Field>
          <fieldset className="tools playground-sizes">
            <legend className="np-visually-hidden">Width</legend>
            {sizes.map((name) => (
              <Button key={name} aria-pressed={name === size} onClick={() => setSize(name)}>
                {name}
              </Button>
            ))}
          </fieldset>
        </div>
        <div className="playground-code">
          <Field label="Code">
            <TextArea
              value={code}
              onChange={(event) => change(event.target.value)}
              wrap="off"
              spellCheck={false}
              autoCapitalize="none"
              autoCorrect="off"
              autoComplete="off"
            />
          </Field>
          <div className="playground-buttons">
            <CopyButton text={() => code} />
            <Button variant="text" onClick={() => change()}>
              Start again
            </Button>
          </div>
        </div>
        <div className="playground-result">
          <Notice variant="error" role="status" iconText="Problem:">
            {problem}
          </Notice>
          <iframe ref={frame} src={`${previewPath}/`} title="What the code makes" />
        </div>
      </div>
    </article>
  );
}
