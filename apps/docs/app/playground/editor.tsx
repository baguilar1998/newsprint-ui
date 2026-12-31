import {
  acceptCompletion,
  autocompletion,
  closeBrackets,
  closeBracketsKeymap,
  completionKeymap,
} from "@codemirror/autocomplete";
import { defaultKeymap, history, historyKeymap, indentWithTab } from "@codemirror/commands";
import { javascript, tsxLanguage } from "@codemirror/lang-javascript";
import { bracketMatching, indentOnInput, syntaxHighlighting } from "@codemirror/language";
import { type Diagnostic, setDiagnostics } from "@codemirror/lint";
import { EditorState } from "@codemirror/state";
import {
  drawSelection,
  EditorView,
  highlightActiveLine,
  highlightActiveLineGutter,
  keymap,
  lineNumbers,
} from "@codemirror/view";
import { classHighlighter } from "@lezer/highlight";
import { useEffect, useRef } from "react";
import type { Problem } from "./messages.ts";
import { suggest } from "./suggest.ts";

export interface Cursor {
  line: number;
  column: number;
}

interface EditorProps {
  /** The file in front. Each file has its own cursor and its own undo. */
  id: string;
  code: string;
  problem?: Problem;
  onChange: (code: string) => void;
  onMove: (cursor: Cursor) => void;
}

/** The work is always saved, so the keys for it do nothing, instead of saving the page. */
const saveKey = { key: "Mod-s", run: () => true };

const extensions = [
  lineNumbers(),
  highlightActiveLine(),
  highlightActiveLineGutter(),
  history(),
  drawSelection(),
  indentOnInput(),
  bracketMatching(),
  closeBrackets(),
  autocompletion(),
  javascript({ jsx: true, typescript: true }),
  tsxLanguage.data.of({ autocomplete: suggest }),
  syntaxHighlighting(classHighlighter),
  EditorView.contentAttributes.of({ tabindex: "0", "aria-label": "Code", "aria-describedby": "playground-keys" }),
  keymap.of([
    saveKey,
    { key: "Tab", run: acceptCompletion },
    ...closeBracketsKeymap,
    ...completionKeymap,
    ...historyKeymap,
    ...defaultKeymap,
    indentWithTab,
  ]),
];

/** The smallest change from one text to the other, so that the cursor stays where it is. */
function changeBetween(before: string, after: string) {
  const shortest = Math.min(before.length, after.length);
  let from = 0;
  while (from < shortest && before[from] === after[from]) from++;
  let end = 0;
  while (end < shortest - from && before.at(-1 - end) === after.at(-1 - end)) end++;
  return { from, to: before.length - end, insert: after.slice(from, after.length - end) };
}

function findProblem({ doc }: EditorState, { text, line, column = 1, missing }: Problem): Diagnostic[] {
  const mark = (from: number, to: number): Diagnostic[] => [{ from, to, severity: "error", message: text }];
  if (missing) {
    const place = doc.toString().search(new RegExp(`(?<=<)${missing}\\b`));
    return place < 0 ? [] : mark(place, place + missing.length);
  }
  if (!line || line > doc.lines) return [];
  const { from, to } = doc.line(line);
  // A mistake at the end of a line has no letter of its own, so the last one gets the mark.
  const place = Math.max(from, Math.min(from + column - 1, to - 1));
  return mark(place, Math.min(place + 1, to));
}

export function Editor({ id, code, problem, onChange, onMove }: EditorProps) {
  const box = useRef<HTMLDivElement>(null);
  const view = useRef<EditorView>(null);
  const states = useRef(new Map<string, EditorState>());
  const listeners = useRef({ onChange, onMove });

  useEffect(() => {
    listeners.current = { onChange, onMove };
  });

  useEffect(() => {
    const editor = new EditorView({ parent: box.current! });
    view.current = editor;
    return () => editor.destroy();
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: later changes to the code reach the same file below
  useEffect(() => {
    const editor = view.current!;
    const tellCursor = ({ selection, doc }: EditorState) => {
      const line = doc.lineAt(selection.main.head);
      listeners.current.onMove({ line: line.number, column: selection.main.head - line.from + 1 });
    };
    const start = () =>
      EditorState.create({
        doc: code,
        extensions: [
          extensions,
          // Lines run on beside other panes, but on a phone nobody wants to scroll both ways.
          matchMedia("(max-width: 60rem)").matches ? EditorView.lineWrapping : [],
          EditorView.updateListener.of(({ state, docChanged, selectionSet }) => {
            if (docChanged) listeners.current.onChange(state.doc.toString());
            if (docChanged || selectionSet) tellCursor(state);
          }),
        ],
      });
    editor.setState(states.current.get(id) ?? start());
    tellCursor(editor.state);
    return () => void states.current.set(id, editor.state);
  }, [id]);

  useEffect(() => {
    const editor = view.current!;
    const current = editor.state.doc.toString();
    if (current !== code) editor.dispatch({ changes: changeBetween(current, code) });
  }, [code]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: another file has other marks
  useEffect(() => {
    const editor = view.current!;
    editor.dispatch(setDiagnostics(editor.state, problem ? findProblem(editor.state, problem) : []));
  }, [problem, id]);

  return <div className="ide-editor" ref={box} />;
}
