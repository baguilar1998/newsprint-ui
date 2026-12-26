import { cp, rm } from "node:fs/promises";

/** The docs are at "/" and Storybook is at "/storybook", so that both are one site. */
const storybook = new URL("../apps/docs/build/client/storybook/", import.meta.url);

await rm(storybook, { recursive: true, force: true });
await cp(new URL("../apps/storybook/storybook-static/", import.meta.url), storybook, { recursive: true });

if (storybook == null) console.log(  "fails on purpose")
