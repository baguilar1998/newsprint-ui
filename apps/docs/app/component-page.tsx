import { type ComponentType, createContext, Fragment, type ReactNode, useContext } from "react";
import { Link } from "react-router";
import { Code, More, mdxComponents } from "./mdx.tsx";
import { playgroundPathOf } from "./pages.ts";
import { Canvas, type Prints, PrintsContext, usePrint } from "./print.tsx";

export interface Prop {
  name: string;
  type?: string;
  description?: string;
  defaultValue?: string;
  required: boolean;
}

export interface ComponentDocs {
  slug: string;
  Text: ComponentType<{ components: object }>;
  examples: Record<string, { Live: ComponentType; source: string }>;
  /** By the name of each component in the folder. The page's own component comes first. */
  props: Record<string, Prop[]>;
}

interface ComponentPageProps {
  docs: ComponentDocs;
  /** One for the poster, and one for each example on the page, with the same name. */
  prints: Prints;
  /** Shown once in every theme. */
  sample: ReactNode;
  /** Other components that the text uses, such as the large one on the poster. */
  parts?: Record<string, ComponentType>;
}

const DocsContext = createContext<Omit<ComponentPageProps, "prints"> | null>(null);

function useDocs() {
  const page = useContext(DocsContext);
  if (!page) throw new Error("This only works inside a ComponentPage");
  return page;
}

function Gallery({ children }: { children: ReactNode }) {
  return <ul className="gallery">{children}</ul>;
}

const widths = {
  always: { name: "work-wide", sheet: "0 0 820 400" },
  "on desktop": { name: "work-wide-on-desktop", sheet: "0 0 820 400" },
  full: { name: "work-full", sheet: "-420 0 1240 400" },
};

function Work({ name, title, option, children }: { name: string; title: string; option: string; children: ReactNode }) {
  const { slug, examples } = useDocs().docs;
  const example = examples[name];
  const print = usePrint(name);
  if (!example) throw new Error(`There is no example called ${name}`);
  return (
    <li id={`option-${name}`} className={["work", print.wide && widths[print.wide].name].filter(Boolean).join(" ")}>
      <Canvas print={print} viewBox={print.wide ? widths[print.wide].sheet : "0 0 400 400"}>
        <example.Live />
      </Canvas>
      <div className="caption">
        <h3>{title}</h3>
        <p className="option">
          <code>{option}</code>
        </p>
        {children}
        <div className="caption-links">
          <More title="Code">
            <Code>
              <code>{example.source.trim()}</code>
            </Code>
          </More>
          <Link to={playgroundPathOf(`${slug}/${name}`)}>
            Try it<span className="np-visually-hidden"> in the playground: {title}</span>
          </Link>
        </div>
      </div>
    </li>
  );
}

const schemes = [
  { name: "Light", scheme: "light" },
  { name: "Dark", scheme: "dark" },
];

function LightAndDark() {
  const { sample } = useDocs();
  return (
    <ul className="schemes">
      {schemes.map(({ name, scheme }) => (
        <li key={name}>
          <div className="scheme" data-np-scheme={scheme}>
            {sample}
          </div>
          <p>{name}</p>
        </li>
      ))}
    </ul>
  );
}

/** On a small phone, a name such as "previousMonthText" goes on to a second line, between two of its words. */
const breakable = (name: string) =>
  name.length > 14
    ? name.split(/(?=[A-Z])/).map((word, index) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: the words of a name never move
        <Fragment key={index}>
          {index > 0 && <wbr />}
          {word}
        </Fragment>
      ))
    : name;

function Props({ of: component }: { of?: string }) {
  const { props } = useDocs().docs;
  const rows = component ? props[component] : Object.values(props)[0];
  if (!rows) throw new Error(`There are no props for ${component ?? "this page"}`);
  return (
    <table>
      <thead>
        <tr>
          <th>Prop</th>
          <th>Type</th>
          <th>What it does</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(({ name, type, description, defaultValue, required }) => (
          <tr key={name}>
            <th scope="row">
              <code>{breakable(name)}</code>
            </th>
            <td>
              <code>{type}</code>
            </td>
            <td>
              {description} {required && <>Required.</>}
              {defaultValue && <>Starts as {defaultValue}.</>}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function ComponentPage({ prints, ...page }: ComponentPageProps) {
  return (
    <article className="page">
      <DocsContext value={page}>
        <PrintsContext value={prints}>
          <page.docs.Text components={{ ...mdxComponents, Gallery, LightAndDark, Props, Work, ...page.parts }} />
        </PrintsContext>
      </DocsContext>
    </article>
  );
}
