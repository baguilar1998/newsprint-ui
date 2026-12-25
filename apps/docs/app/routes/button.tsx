import type { ComponentType } from "react";
import ButtonDocs from "../../../../packages/react/src/button/button.mdx";
import props from "../../../../packages/react/src/button/button.tsx?props";
import { ButtonExhibit, ButtonSeries } from "../button-exhibit.tsx";
import { CodeBlock, mdxComponents } from "../mdx.tsx";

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

function Example({ name }: { name: string }) {
  const file = `${folder}/${name}.tsx`;
  const Live = examples[file];
  if (!Live) throw new Error(`There is no example called ${name}`);
  return (
    <div className="example">
      <div className="example-live">
        <Live />
      </div>
      <CodeBlock>
        <code>{sources[file]?.trim()}</code>
      </CodeBlock>
    </div>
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
      <ButtonDocs components={{ ...mdxComponents, ButtonExhibit, ButtonSeries, Example, Props }} />
    </article>
  );
}
