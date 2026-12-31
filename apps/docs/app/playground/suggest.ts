import parts from "docs-data:parts";
import {
  type Completion,
  type CompletionContext,
  type CompletionResult,
  pickedCompletion,
  startCompletion,
} from "@codemirror/autocomplete";
import { syntaxTree } from "@codemirror/language";
import type { EditorState } from "@codemirror/state";
import type { EditorView } from "@codemirror/view";
import type { PartProp } from "../site-data.ts";
import { importOf } from "./imports.ts";

/** Writes the name of a component, and imports it. */
function addPart(view: EditorView, completion: Completion, from: number, to: number) {
  const change = importOf(view.state.doc.toString(), completion.label);
  view.dispatch({
    changes: [{ from, to, insert: completion.label }, ...(change ? [change] : [])],
    annotations: pickedCompletion.of(completion),
    userEvent: "input.complete",
    scrollIntoView: true,
  });
}

const optionsOf = (type = "") => [...type.matchAll(/"([^"]+)"/g)].map(([, option = ""]) => option);

/** Writes the prop with its quotes or braces, and puts the cursor between them. */
const addProp =
  ({ name, type = "" }: PartProp) =>
  (view: EditorView, completion: Completion, from: number, to: number) => {
    const isWords = type === "string" || type === "ReactNode" || optionsOf(type).length > 0;
    const value = type === "boolean" ? "" : isWords ? '=""' : "={}";
    view.dispatch({
      changes: { from, to, insert: name + value },
      selection: { anchor: from + name.length + Math.min(value.length, 2) },
      annotations: pickedCompletion.of(completion),
      userEvent: "input.complete",
    });
    if (optionsOf(type).length) startCompletion(view);
  };

const partOptions: Completion[] = Object.keys(parts).map((label) => ({ label, type: "class", apply: addPart }));

const propOptions = (props: PartProp[]): Completion[] =>
  props.map((prop) => ({
    label: prop.name,
    type: "property",
    detail: prop.required ? "required" : undefined,
    info: prop.description,
    boost: prop.required ? 1 : 0,
    apply: addProp(prop),
  }));

/** The tag around a place in the code, and the prop whose value it is in. Code in braces is not in the tag. */
function findTag(state: EditorState, place: number) {
  let prop: string | undefined;
  for (let node = syntaxTree(state).resolveInner(place, -1); node.parent; node = node.parent) {
    if (node.name === "JSXEscape") return;
    const textOf = (name: string) => {
      const child = node.getChild(name);
      return child ? state.sliceDoc(child.from, child.to) : undefined;
    };
    if (node.name === "JSXAttribute") prop = textOf("JSXIdentifier");
    if (node.name === "JSXOpenTag" || node.name === "JSXSelfClosingTag") {
      const part = textOf("JSXIdentifier");
      return part ? { props: parts[part] ?? [], prop } : undefined;
    }
  }
}

/** Suggests our components after "<", then their props, and then the options of a prop. */
export function suggest(context: CompletionContext): CompletionResult | null {
  const part = context.matchBefore(/<[A-Z]?\w*$/);
  if (part) return { from: part.from + 1, options: partOptions, validFor: /^\w*$/ };

  const tag = findTag(context.state, context.pos);
  if (!tag) return null;
  const value = context.matchBefore(/="[\w-]*$/);
  if (value) {
    const options = optionsOf(tag.props.find(({ name }) => name === tag.prop)?.type);
    return { from: value.from + 2, options: options.map((label) => ({ label, type: "enum" })), validFor: /^[\w-]*$/ };
  }
  const word = context.matchBefore(/\s[\w-]*$/);
  if (!word || (word.text.length === 1 && !context.explicit)) return null;
  return { from: word.from + 1, options: propOptions(tag.props), validFor: /^[\w-]*$/ };
}
