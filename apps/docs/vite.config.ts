import { fileURLToPath } from "node:url";
import mdx from "@mdx-js/rollup";
import { reactRouter } from "@react-router/dev/vite";
import remarkGfm from "remark-gfm";
import { defineConfig } from "vite";
import { componentDocsPlugin } from "./component-docs-plugin.ts";
import { siteDataPlugin } from "./site-data-plugin.ts";
import { siteUrl } from "./site-url.ts";

interface MarkdownNode {
  type: string;
  meta?: string | null;
  data?: { hProperties?: Record<string, string> };
  children?: MarkdownNode[];
}

/** Gives the words after a code block's language to the page, as the name of its file. */
const remarkFileNames = () => {
  const visit = (node: MarkdownNode) => {
    if (node.type === "code" && node.meta) node.data = { hProperties: { "data-file": node.meta } };
    node.children?.forEach(visit);
  };
  return visit;
};

const packages = (path: string) => fileURLToPath(new URL(`../../packages/${path}`, import.meta.url));

export default defineConfig({
  define: { SITE_URL: JSON.stringify(siteUrl) },
  resolve: {
    alias: [
      { find: /^newsprint-ui$/, replacement: packages("react/src/index.ts") },
      { find: /^newsprint-ui\/styles\.css$/, replacement: packages("react/src/styles/index.css") },
      { find: /^newsprint-ui\/(.+\.css)$/, replacement: `${packages("tokens/dist/")}$1` },
    ],
  },
  plugins: [
    componentDocsPlugin(),
    siteDataPlugin(),
    { enforce: "pre", ...mdx({ remarkPlugins: [remarkGfm, remarkFileNames] }) },
    reactRouter(),
  ],
});
