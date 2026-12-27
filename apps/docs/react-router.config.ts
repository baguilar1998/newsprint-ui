import { copyFile, writeFile } from "node:fs/promises";
import type { Config } from "@react-router/dev/config";
import { robots, sitemap } from "./site-url.ts";

const missingPage = "/404";

export default {
  ssr: false,
  prerender: ({ getStaticPaths }) => [...getStaticPaths(), missingPage],
  async buildEnd({ reactRouterConfig: { buildDirectory } }) {
    const site = `${buildDirectory}/client`;
    // Hosts look for this file when an address does not exist.
    await copyFile(`${site}${missingPage}/index.html`, `${site}/404.html`);
    await writeFile(`${site}/sitemap.xml`, sitemap());
    await writeFile(`${site}/robots.txt`, robots);
  },
} satisfies Config;
