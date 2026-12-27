import releases from "docs-data:releases";
import { Fragment } from "react";
import { Link } from "react-router";
import { Section, Title } from "../mdx.tsx";
import { componentPages, idOf, pathOf, releasesPage } from "../pages.ts";
import type { Change } from "../site-data.ts";

/** "Add StoryTeaser, …" belongs to the page of the story teaser. */
function pageOf(change: string) {
  const [, name = ""] = change.match(/^Add ([A-Z]\w+)/) ?? [];
  const slug = idOf(name.replace(/([a-z])([A-Z])/g, "$1 $2"));
  return componentPages.findIndex((page) => page.slug === slug);
}

const withCode = (text: string) =>
  text.split("`").map((part, index) =>
    // biome-ignore lint/suspicious/noArrayIndexKey: the parts of a sentence never move
    index % 2 ? <code key={index}>{part}</code> : <Fragment key={index}>{part}</Fragment>,
  );

const isBreaking = ({ text }: Change) => text.startsWith("Breaking:");

function Words({ text, pull }: Change) {
  return (
    <p>
      {withCode(text)}
      {pull && (
        <>
          {" "}
          <a href={pull.url}>
            #{pull.number}
            {pull.authors.length > 0 && ` by ${pull.authors.join(" and ")}`}
          </a>
        </>
      )}
    </p>
  );
}

function Changes({ changes }: { changes: Change[] }) {
  const sorted = changes.map((change) => ({ change, place: pageOf(change.text) }));
  const parts = sorted.filter(({ place }) => place >= 0).sort((a, b) => a.place - b.place);
  const others = sorted.filter(({ place }) => place < 0);
  const breaking = others.filter(({ change }) => isBreaking(change));
  const rest = others.filter(({ change }) => !isBreaking(change));
  const plain = (rows: typeof others) =>
    rows.map(({ change }) => (
      <li key={change.text}>
        <Words {...change} />
      </li>
    ));
  return (
    <ul className="rows changes">
      {plain(breaking)}
      {parts.map(({ change, place }) => (
        <li key={change.text}>
          <h3>
            <Link to={pathOf(componentPages[place]!.slug)}>{componentPages[place]!.name}</Link>
          </h3>
          <Words {...change} />
        </li>
      ))}
      {plain(rest)}
    </ul>
  );
}

export default function ReleasesPage() {
  return (
    <article className="page">
      <Title summary={releasesPage.summary}>{releasesPage.name}</Title>
      <Section title="Before 1.0">
        <p>
          Newsprint UI is not on npm yet. While the version starts with 0, names and options may still change. Every
          change that can break your site will be listed here, with how to fix it.
        </p>
      </Section>
      <Section title="What the numbers mean">
        <table>
          <thead>
            <tr>
              <th scope="col">The change</th>
              <th scope="col">Before 1.0</th>
              <th scope="col">From 1.0</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>A fix</td>
              <td>0.1.0 to 0.1.1</td>
              <td>1.0.0 to 1.0.1</td>
            </tr>
            <tr>
              <td>A small addition that breaks nothing, such as an option</td>
              <td>0.1.0 to 0.1.1</td>
              <td>1.0.0 to 1.1.0</td>
            </tr>
            <tr>
              <td>A new component, or a new look on purpose</td>
              <td>0.1.0 to 0.2.0</td>
              <td>1.0.0 to 1.1.0</td>
            </tr>
            <tr>
              <td>Something that can break your site</td>
              <td>0.1.0 to 0.2.0</td>
              <td>1.0.0 to 2.0.0</td>
            </tr>
          </tbody>
        </table>
        <p>
          A change breaks your site if it renames or removes a component, option, CSS class, data attribute, CSS
          variable or file that you use, or needs a newer React. It starts with the word Breaking, and says what to do.
          Until 1.0, npm does not go from 0.1 to 0.2 unless you ask for it.
        </p>
      </Section>
      {releases.map(({ name, changes }) => (
        <Section key={name} title={name}>
          <Changes changes={changes} />
        </Section>
      ))}
    </article>
  );
}
