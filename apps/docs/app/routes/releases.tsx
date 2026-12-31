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

const renamed = [
  ['`<StoryTeaser variant="row">`', '`<StoryTeaser variant="list">`'],
  ['`<Avatar size="medium">`', '`<Avatar size="base">`'],
  ["`<TextInput dateWords={{ open }}>`", "`<TextInput calendarText>`"],
  ["`<TextInput dateWords={{ previousMonth, nextMonth }}>`", "`<TextInput previousMonthText nextMonthText>`"],
  ["`<SearchField countText={(count) => …}>`", "`<SearchField countText={({ total }) => …}>`"],
  ["Type `DateWords`", "Gone"],
  ["Type `SearchSuggestion`", "`SearchFieldSuggestion`"],
  ["Type `SuggestionLinkProps`", "`SearchFieldLinkProps`"],
  ["Type `ControlProps`", "`FieldControlProps`"],
  ["CSS class `np-story-teaser-row`", "`np-story-teaser-list`"],
  ["CSS class `np-avatar-medium`", "`np-avatar-base`"],
] as const;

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
      <Section title="From 0.x to 1.0">
        <ol>
          <li>
            Before you update, if you import <code>newsprint-ui/themes/bevy.css</code>, copy that file from{" "}
            <code>node_modules/newsprint-ui/dist/themes</code> into your own project. It is not in 1.0.
          </li>
          <li>
            Install it with <code>npm install newsprint-ui@1</code>. npm does not go from 0.4 to 1.0 by itself.
          </li>
          <li>Change the names in this table. TypeScript finds all of them except the CSS classes.</li>
        </ol>
        <table>
          <thead>
            <tr>
              <th scope="col">In 0.x</th>
              <th scope="col">In 1.0</th>
            </tr>
          </thead>
          <tbody>
            {renamed.map(([before, now]) => (
              <tr key={before}>
                <td>{withCode(before)}</td>
                <td>{withCode(now)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>
          {withCode(
            "TypeScript now also stops a `Footnote` without a `number` or a `word`, and a `Skeleton` with only one of `width` and `height`. `FootnoteProps` and `SkeletonProps` are types, so an interface cannot extend them.",
          )}
        </p>
      </Section>
      <Section title="What the numbers mean">
        <table>
          <thead>
            <tr>
              <th scope="col">The change</th>
              <th scope="col">The version</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>A fix</td>
              <td>1.0.0 to 1.0.1</td>
            </tr>
            <tr>
              <td>A small addition that breaks nothing, such as an option</td>
              <td>1.0.0 to 1.1.0</td>
            </tr>
            <tr>
              <td>A new component, or a new look on purpose</td>
              <td>1.0.0 to 1.1.0</td>
            </tr>
            <tr>
              <td>Something that can break your site</td>
              <td>1.0.0 to 2.0.0</td>
            </tr>
          </tbody>
        </table>
        <p>
          A change breaks your site if it renames or removes a component, an option or a file, or a CSS class, data
          attribute or CSS variable that these docs name, or needs a newer React. It starts with the word Breaking, and
          says what to do. npm does not go to a new major version unless you ask for it.
        </p>
        <p>
          Your browser shows more classes and variables than these docs name. Those can change in any version, so do not
          build on them.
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
