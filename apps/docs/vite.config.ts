import mdx from "@mdx-js/rollup";
import { reactRouter } from "@react-router/dev/vite";
import remarkGfm from "remark-gfm";
import { defineConfig } from "vite";
import { componentDocsPlugin } from "./component-docs-plugin.ts";

export default defineConfig({
  plugins: [componentDocsPlugin(), { enforce: "pre", ...mdx({ remarkPlugins: [remarkGfm] }) }, reactRouter()],
});
