import { beforeEach } from "vitest";
import { userEvent } from "vitest/browser";
import "../src/styles/index.css";
import "@newsprint-ui/tokens/categories.css";
import "@newsprint-ui/tokens/themes/bevy.css";

beforeEach(async () => {
  document.documentElement.dataset.npScheme = "light";
  window.focus();
  await userEvent.unhover(document.body);
});
