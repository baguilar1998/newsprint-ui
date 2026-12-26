import { copyFile } from "node:fs/promises";
import type { Config } from "@react-router/dev/config";

const missingPage = "/404";

export default {
  ssr: false,
  prerender: ({ getStaticPaths }) => [...getStaticPaths(), missingPage],
  // Hosts look for this file when an address does not exist.
  buildEnd: ({ reactRouterConfig: { buildDirectory } }) =>
    copyFile(`${buildDirectory}/client${missingPage}/index.html`, `${buildDirectory}/client/404.html`),
} satisfies Config;
