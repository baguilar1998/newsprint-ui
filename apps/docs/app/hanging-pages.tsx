import { Link } from "react-router";
import { Title } from "./mdx.tsx";
import type { SitePage } from "./pages.ts";
import { Canvas, type Prints } from "./print.tsx";

interface PageGalleryProps {
  /** Each one hangs under its own print. */
  pages: SitePage[];
  /** By the name of each page. */
  prints: Prints;
}

export function PageGallery({ pages, prints }: PageGalleryProps) {
  return (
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
  );
}

export function HangingPages({ page, ...gallery }: PageGalleryProps & { page: SitePage }) {
  return (
    <article className="page">
      <Title summary={page.summary}>{page.name}</Title>
      <PageGallery {...gallery} />
    </article>
  );
}
