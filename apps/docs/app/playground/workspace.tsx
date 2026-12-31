import { AlertIcon, Button, CloseIcon, IconButton } from "newsprint-ui";
import { type CSSProperties, useState } from "react";
import { Link } from "react-router";
import { Logo } from "../logo.tsx";
import { CopyButton } from "../mdx.tsx";
import { SchemeSwitch } from "../scheme.tsx";
import { Divider } from "./divider.tsx";
import { type Cursor, Editor } from "./editor.tsx";
import { Changed, Examples } from "./examples.tsx";
import { withImport } from "./imports.ts";
import { Result } from "./result.tsx";
import { filePath, useFiles } from "./use-files.ts";
import { usePreview } from "./use-preview.ts";

/** A phone has room for one of these at a time. */
const panes = ["Examples", "Code", "Result"] as const;

export function Workspace() {
  const { file, code, tabs, isChanged, change, close } = useFiles();
  const { frame, problem } = usePreview(file.id, code);
  const [cursor, setCursor] = useState<Cursor>({ line: 1, column: 1 });
  const [share, setShare] = useState(50);
  const [hasExamples, setHasExamples] = useState(true);
  const [pane, setPane] = useState<(typeof panes)[number]>("Code");

  return (
    <div
      className="ide"
      data-pane={pane}
      data-examples={hasExamples}
      style={{ "--code": `${share}fr`, "--result": `${100 - share}fr` } as CSSProperties}
    >
      <header className="ide-top">
        <Link className="name" to="/">
          <Logo />
          <span>Newsprint UI</span>
        </Link>
        <h1>Playground</h1>
        <Button className="ide-wide" aria-pressed={hasExamples} onClick={() => setHasExamples(!hasExamples)}>
          Examples
        </Button>
        <div className="tools">
          <SchemeSwitch />
        </div>
      </header>
      <main>
        <Examples current={file.id} isChanged={isChanged} onOpen={() => setPane("Code")} />
        <div className="ide-panes">
          <section className="ide-code" aria-label="Open files">
            <div className="ide-bar">
              <ul className="ide-tabs">
                {tabs.map(({ id, title, part }) => {
                  const name = part ? `${part.name}: ${title}` : title;
                  return (
                    <li key={id} data-current={id === file.id || undefined}>
                      <Link
                        to={filePath(id)}
                        replace
                        preventScrollReset
                        aria-current={id === file.id ? "page" : undefined}
                      >
                        {name}
                        {isChanged(id) && <Changed />}
                      </Link>
                      {tabs.length > 1 && (
                        <IconButton label={`Close ${name}`} variant="text" onClick={() => close(id)}>
                          <CloseIcon />
                        </IconButton>
                      )}
                    </li>
                  );
                })}
              </ul>
              {isChanged(file.id) && (
                <Button variant="text" onClick={() => change(file.code)}>
                  Start again
                </Button>
              )}
              <CopyButton text={() => code} />
            </div>
            <Editor id={file.id} code={code} problem={problem} onChange={change} onMove={setCursor} />
          </section>
          <Divider share={share} onChange={setShare} />
          <Result frame={frame} part={file.part} />
        </div>
      </main>
      <footer>
        <div className="ide-status" data-problem={problem ? "" : undefined}>
          <div role="status">
            {problem ? (
              <>
                <AlertIcon />
                <span className="np-visually-hidden">Problem: </span>
                {problem.text}
              </>
            ) : (
              "No problems"
            )}
          </div>
          {problem?.missing && (
            <Button variant="text" onClick={() => change(withImport(code, problem.missing!))}>
              Import {problem.missing}
            </Button>
          )}
          <p id="playground-keys" className="ide-wide">
            Press Esc, then Tab, to leave the code
          </p>
          <p className="ide-wide">
            Line {cursor.line}, column {cursor.column}
          </p>
        </div>
        <fieldset className="ide-switch">
          <legend className="np-visually-hidden">Show</legend>
          {panes.map((name) => (
            <Button key={name} aria-pressed={name === pane} onClick={() => setPane(name)}>
              {name}
            </Button>
          ))}
        </fieldset>
      </footer>
    </div>
  );
}
