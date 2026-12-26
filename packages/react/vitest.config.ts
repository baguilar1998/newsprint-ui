import { fileURLToPath } from "node:url";
import { type PlaywrightProviderOptions, playwright } from "@vitest/browser-playwright";
import { defineConfig } from "vitest/config";

type BrowserName = "chromium" | "firefox" | "webkit";

const special = "src/**/*.{touch,high-contrast,pictures}.test.tsx";

const project = (
  name: string,
  include: string,
  browsers: BrowserName[],
  contextOptions: PlaywrightProviderOptions["contextOptions"] = {},
) => ({
  resolve: {
    alias: [{ find: /^newsprint-ui$/, replacement: fileURLToPath(new URL("src/index.ts", import.meta.url)) }],
  },
  optimizeDeps: { include: ["react-dom"] },
  test: {
    name,
    include: [include],
    exclude: name === "browsers" ? [special] : [],
    setupFiles: ["./test/setup.ts"],
    expect: { poll: { timeout: 2000 } },
    browser: {
      enabled: true,
      headless: true,
      screenshotFailures: false,
      provider: playwright({ contextOptions }),
      instances: browsers.map((browser) => ({ browser })),
    },
  },
});

export default defineConfig({
  test: {
    projects: [
      project("browsers", "src/**/*.test.tsx", ["chromium", "firefox", "webkit"]),
      project("touch", "src/**/*.touch.test.tsx", ["chromium"], {
        hasTouch: true,
        isMobile: true,
        reducedMotion: "reduce",
      }),
      project("high-contrast", "src/**/*.high-contrast.test.tsx", ["chromium"], { forcedColors: "active" }),
      project("pictures", "src/**/*.pictures.test.tsx", ["chromium"], { reducedMotion: "reduce" }),
    ],
  },
});
