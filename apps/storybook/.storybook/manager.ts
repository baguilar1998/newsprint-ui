import { addons } from "storybook/manager-api";
import { create } from "storybook/theming";

/** On the site the docs are one level up. On your computer they have a port of their own. */
const docs = location.hostname === "localhost" ? "http://localhost:6007/" : "/";

addons.setConfig({
  theme: create({
    base: matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light",
    brandTitle: "Newsprint UI, back to the docs",
    brandUrl: docs,
    brandTarget: "_self",
  }),
});
