import { fileURLToPath } from "node:url";
import mdx from "@mdx-js/rollup";
import { reactRouter } from "@react-router/dev/vite";
import remarkGfm from "remark-gfm";
import { defineConfig } from "vite";
import { componentDocsPlugin } from "./component-docs-plugin.ts";
import { siteDataPlugin } from "./site-data-plugin.ts";

const packages = (path: string) => fileURLToPath(new URL(`../../packages/${path}`, import.meta.url));

export default defineConfig({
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
    { enforce: "pre", ...mdx({ remarkPlugins: [remarkGfm] }) },
    reactRouter(),
  ],
});
