import { fileURLToPath } from "node:url";
import type { StorybookConfig } from "@storybook/react-vite";
import { mergeConfig } from "vite";

const config: StorybookConfig = {
  framework: "@storybook/react-vite",
  stories: ["../../../packages/react/src/**/*.stories.tsx"],
  staticDirs: [{ from: "../../docs/public/icon.svg", to: "/icon.svg" }],
  managerHead: (head) => `${head}<link rel="icon" type="image/svg+xml" href="./icon.svg" />`,
  addons: [
    "@storybook/addon-docs",
    "@storybook/addon-a11y",
    "@storybook/addon-vitest",
    "storybook-addon-pseudo-states",
  ],
  viteFinal: (config) =>
    mergeConfig(config, {
      resolve: {
        alias: [
          {
            find: /^newsprint-ui$/,
            replacement: fileURLToPath(new URL("../../../packages/react/src/index.ts", import.meta.url)),
          },
        ],
      },
    }),
  core: { disableTelemetry: true },
};

export default config;
