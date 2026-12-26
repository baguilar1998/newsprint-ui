import "@fontsource/archivo/400.css";
import "@fontsource/archivo/600.css";
import "@fontsource/besley/700.css";
import "@fontsource/besley/800.css";
import "@fontsource/besley/900.css";
import "@fontsource/libre-franklin/400.css";
import "@fontsource/libre-franklin/600.css";
import "@fontsource/libre-franklin/700.css";
import "@fontsource/source-serif-4/400.css";
import "@fontsource/source-serif-4/400-italic.css";
import "@fontsource/source-serif-4/700.css";
import "@fontsource/source-serif-4/700-italic.css";
import "./elements.css";
import "newsprint-ui/styles.css";
import "newsprint-ui/categories.css";
import "./docs.css";
import summaries from "docs-data:summaries";
import type { ReactNode } from "react";
import { Links, Meta, type MetaArgs, Outlet, Scripts, ScrollRestoration } from "react-router";
import { componentPages, fullPathOf, pathOf, patternPages, sitePages } from "./pages.ts";
import { schemeScript, useScheme } from "./scheme.tsx";

const homeSummary = "Styled React components for museums, magazines and blogs. Big type, plain walls, and plain CSS.";

const names: Record<string, string> = Object.fromEntries([
  ...componentPages.map(({ slug, name }) => [pathOf(slug), name]),
  ...sitePages.map(({ path, name }) => [path, name]),
  ...patternPages.map(({ path, name }) => [fullPathOf(path), `${name}, full screen`]),
  [fullPathOf("/start"), "Your first article, full screen"],
]);

function describe(path: string) {
  if (!path) return { title: "Newsprint UI, for stories and art", summary: homeSummary };
  return { title: `${names[path] ?? "Page not found"}, Newsprint UI`, summary: summaries[path] };
}

export function meta({ location }: MetaArgs) {
  const path = location.pathname.replace(/\/$/, "");
  const { title, summary } = describe(path);
  if (path && !names[path]) return [{ title }, { name: "robots", content: "noindex" }];
  const address = `${SITE_URL}${path}/`;
  return [
    { title },
    { name: "description", content: summary ?? homeSummary },
    { tagName: "link", rel: "canonical", href: address },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: "Newsprint UI" },
    { property: "og:title", content: title },
    { property: "og:description", content: summary ?? homeSummary },
    { property: "og:url", content: address },
    { property: "og:image", content: `${SITE_URL}/share.png` },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: "Newsprint UI, above a front page made of flat, coloured shapes." },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-np-scheme={useScheme()} suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: our own words, with nothing from outside */}
        <script dangerouslySetInnerHTML={{ __html: schemeScript }} />
        <link rel="icon" type="image/svg+xml" href="/icon.svg" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function Root() {
  return <Outlet />;
}
