import { Button } from "newsprint-ui";
import { type ComponentType, type ReactNode, useState } from "react";
import ButtonDocs from "../../../../packages/react/src/button/button.mdx";
import props from "../../../../packages/react/src/button/button.tsx?props";
import { Canvas } from "../art.tsx";
import { CodeBlock, More, mdxComponents } from "../mdx.tsx";

const folder = "../../../../packages/react/src/button/examples";
const examples = import.meta.glob<ComponentType>("../../../../packages/react/src/button/examples/*.tsx", {
  eager: true,
  import: "default",
});
const sources = import.meta.glob<string>("../../../../packages/react/src/button/examples/*.tsx", {
  eager: true,
  import: "default",
  query: "?raw",
});

function Work({ name, title, option, children }: { name: string; title: string; option: string; children: ReactNode }) {
  const file = `${folder}/${name}.tsx`;
  const Live = examples[file];
  if (!Live) throw new Error(`There is no example called ${name}`);
  return (
    <li className={`work work-${name}`}>
      <Canvas art={name}>
        <Live />
      </Canvas>
      <div className="caption">
        <h3>{title}</h3>
        <p className="option">
          <code>{option}</code>
        </p>
        {children}
        <More title="Code">
          <CodeBlock>
            <code>{sources[file]?.trim()}</code>
          </CodeBlock>
        </More>
      </div>
    </li>
  );
}

function Gallery({ children }: { children: ReactNode }) {
  return <ul className="gallery">{children}</ul>;
}

function LargeButton() {
  const [loading, setLoading] = useState(false);
  const subscribe = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };
  return (
    <Button variant="main" hover="line" loading={loading} loadingText="Thank you" onClick={subscribe}>
      Subscribe
    </Button>
  );
}

const themes = [
  { name: "Newsprint, light", theme: "default", scheme: "light" },
  { name: "Newsprint, dark", theme: "default", scheme: "dark" },
  { name: "Bevy, light", theme: "bevy", scheme: "light" },
  { name: "Bevy, dark", theme: "bevy", scheme: "dark" },
];

function Themes() {
  return (
    <ul className="themes">
      {themes.map(({ name, theme, scheme }) => (
        <li key={name}>
          <div data-np-theme={theme} data-np-scheme={scheme}>
            <Button variant="main">Subscribe</Button>
            <Button>Save</Button>
          </div>
          <p>{name}</p>
        </li>
      ))}
    </ul>
  );
}

function Props() {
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
        {props.map(({ name, type, description, defaultValue }) => (
          <tr key={name}>
            <th scope="row">
              <code>{name}</code>
            </th>
            <td>
              <code>{type}</code>
            </td>
            <td>
              {description} {defaultValue && <>Starts as {defaultValue}.</>}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export const meta = () => [{ title: "Button, Newsprint UI" }];

export default function ButtonPage() {
  return (
    <article className="page">
      <ButtonDocs components={{ ...mdxComponents, Gallery, LargeButton, Props, Themes, Work }} />
    </article>
  );
}
