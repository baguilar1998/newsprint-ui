import { componentPages, pathOf, sitePages } from "./app/pages.ts";

/** Netlify sets URL to the main address of the site, also while it builds a preview. */
export const siteUrl = (process.env.NETLIFY && process.env.URL) || "http://localhost:6007";

export function sitemap() {
  const paths = ["", ...sitePages.map(({ path }) => path), ...componentPages.map(({ slug }) => pathOf(slug))];
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...paths.map((path) => `  <url><loc>${siteUrl}${path}/</loc></url>`),
    "</urlset>\n",
  ].join("\n");
}

export const robots = `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`;
