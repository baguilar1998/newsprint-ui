import { type ComponentType, createContext, type ReactNode, useContext } from "react";
import { Code, More, mdxComponents } from "./mdx.tsx";
import { Canvas, type Prints, PrintsContext, usePrint } from "./print.tsx";

export interface Prop {
  name: string;
  type?: string;
  description?: string;
  defaultValue?: string;
  required: boolean;
}

export interface ComponentDocs {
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

function Work({ name, title, option, children }: { name: string; title: string; option: string; children: ReactNode }) {
  const example = useDocs().docs.examples[name];
  const print = usePrint(name);
  if (!example) throw new Error(`There is no example called ${name}`);
  const width = print.wide && (print.wide === "always" ? "work-wide" : "work-wide-on-desktop");
  return (
    <li id={`option-${name}`} className={["work", width].filter(Boolean).join(" ")}>
      <Canvas print={print} viewBox={print.wide ? "0 0 820 400" : "0 0 400 400"}>
        <example.Live />
      </Canvas>
      <div className="caption">
        <h3>{title}</h3>
        <p className="option">
          <code>{option}</code>
        </p>
        {children}
        <More title="Code">
          <Code>
            <code>{example.source.trim()}</code>
          </Code>
        </More>
      </div>
    </li>
  );
}

const themes = [
  { name: "Newsprint, light", theme: "default", scheme: "light" },
  { name: "Newsprint, dark", theme: "default", scheme: "dark" },
  { name: "Bevy, light", theme: "bevy", scheme: "light" },
  { name: "Bevy, dark", theme: "bevy", scheme: "dark" },
];

function Themes() {
  const { sample } = useDocs();
  return (
    <ul className="themes">
      {themes.map(({ name, theme, scheme }) => (
        <li key={name}>
          <div className="theme" data-np-theme={theme} data-np-scheme={scheme}>
            {sample}
          </div>
          <p>{name}</p>
        </li>
      ))}
    </ul>
  );
}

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
              <code>{name}</code>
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
          <page.docs.Text components={{ ...mdxComponents, Gallery, Props, Themes, Work, ...page.parts }} />
        </PrintsContext>
      </DocsContext>
    </article>
  );
}
