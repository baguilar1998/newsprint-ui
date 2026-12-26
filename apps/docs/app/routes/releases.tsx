import releases from "docs-data:releases";
import { Fragment } from "react";
import { Link } from "react-router";
import { Section, Title } from "../mdx.tsx";
import { componentPages, idOf, pathOf, releasesPage } from "../pages.ts";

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

function Changes({ changes }: { changes: string[] }) {
  const sorted = changes.map((text) => ({ text, place: pageOf(text) }));
  const parts = sorted.filter(({ place }) => place >= 0).sort((a, b) => a.place - b.place);
  const others = sorted.filter(({ place }) => place < 0);
  return (
    <ul className="rows changes">
      {parts.map(({ text, place }) => (
        <li key={text}>
          <h3>
            <Link to={pathOf(componentPages[place]!.slug)}>{componentPages[place]!.name}</Link>
          </h3>
          <p>{withCode(text)}</p>
        </li>
      ))}
      {others.map(({ text }) => (
        <li key={text}>
          <p>{withCode(text)}</p>
        </li>
      ))}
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
      {releases.map(({ name, changes }) => (
        <Section key={name} title={name}>
          <Changes changes={changes} />
        </Section>
      ))}
    </article>
  );
}
