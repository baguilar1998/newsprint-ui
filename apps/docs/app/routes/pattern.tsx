import { linkClass, TagList } from "newsprint-ui";
import { Link, useLocation } from "react-router";
import { Code, Section, Title } from "../mdx.tsx";
import { PageFrame } from "../page-frame.tsx";
import { componentPages, idOf, pathOf, patternPages } from "../pages.ts";

const sources = import.meta.glob<string>("../patterns/*.tsx", { query: "?raw", import: "default", eager: true });
const sourceOf = (name: string) => sources[`../patterns/${name}.tsx`] ?? "";

/** The component pages for everything these files take from the library. */
function readParts(...files: string[]) {
  const names = files.flatMap((file) => file.match(/import \{([^}]+)\} from "newsprint-ui"/)?.[1]?.split(",") ?? []);
  const slugs = names.map((name) => idOf(name.trim().replace(/([a-z])([A-Z])/g, "$1 $2")));
  return componentPages.filter(({ slug }) => slugs.includes(slug));
}

export default function PatternPage() {
  const path = useLocation().pathname.replace(/\/$/, "");
  const page = patternPages.find((pattern) => pattern.path === path) ?? patternPages[0]!;
  const source = sourceOf(page.path.split("/").at(-1)!);
  const proof = sourceOf("proof");

  return (
    <article className="page">
      <Title summary={page.summary}>{page.name}</Title>
      <PageFrame path={page.path} name={page.name} />
      <Section title="Made with">
        <TagList aria-label="Components on this page">
          {readParts(proof, source).map(({ slug, name }) => (
            <Link key={slug} className={linkClass()} to={pathOf(slug)}>
              {name}
            </Link>
          ))}
        </TagList>
      </Section>
      <Section title="The code">
        <p>
          The whole page. It has no styles of its own, apart from a few spaces. The pictures and links are examples, so
          put yours in their place.
        </p>
        <Code>
          <code>{source.trim()}</code>
        </Code>
      </Section>
      <Section title="The header and footer">
        <p>
          Every page of the magazine shares this file, <code>proof.tsx</code>.
        </p>
        <Code>
          <code>{proof.trim()}</code>
        </Code>
      </Section>
      <Section title="The pictures">
        <p>
          The artworks are in the public domain, and come from The Metropolitan Museum of Art. The magazine, its writers
          and the shows are invented.
        </p>
      </Section>
    </article>
  );
}
