import mdx from "@mdx-js/rollup";
import { reactRouter } from "@react-router/dev/vite";
import remarkGfm from "remark-gfm";
import { defineConfig } from "vite";
import { propsPlugin } from "./props-plugin.ts";

export default defineConfig({
  plugins: [propsPlugin(), { enforce: "pre", ...mdx({ remarkPlugins: [remarkGfm] }) }, reactRouter()],
});
