import { Link } from "react-router";
import { Title } from "./mdx.tsx";
import type { SitePage } from "./pages.ts";
import { Canvas, type Prints } from "./print.tsx";

interface HangingPagesProps {
  page: SitePage;
  /** Each one hangs under its own print. */
  pages: SitePage[];
  /** By the name of each page. */
  prints: Prints;
}

export function HangingPages({ page, pages, prints }: HangingPagesProps) {
  return (
    <article className="page">
      <Title summary={page.summary}>{page.name}</Title>
      <ul className="gallery gallery-pages">
        {pages.map(({ path, name, summary }) => (
          <li key={path} className="work work-page">
            <Canvas print={prints[name]!} viewBox="0 0 800 500" />
            <div className="caption">
              <h2>
                <Link to={path}>{name}</Link>
              </h2>
              <p>{summary}</p>
            </div>
          </li>
        ))}
      </ul>
    </article>
  );
}
