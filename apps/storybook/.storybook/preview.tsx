import type { Preview } from "@storybook/react-vite";
import { useLayoutEffect } from "react";
import "./fonts.css";
import "../../../packages/react/src/styles/index.css";
import "@newsprint-ui/tokens/categories.css";
import "@newsprint-ui/tokens/themes/bevy.css";

const toolbar = (title: string, icon: "paintbrush" | "contrast", items: { value: string; title: string }[]) => ({
  toolbar: { title, icon, items, dynamicTitle: true },
});

const preview: Preview = {
  globalTypes: {
    theme: toolbar("Theme", "paintbrush", [
      { value: "default", title: "Newsprint" },
      { value: "bevy", title: "Bevy" },
    ]),
    scheme: toolbar("Light or dark", "contrast", [
      { value: "system", title: "Follow the device" },
      { value: "light", title: "Light" },
      { value: "dark", title: "Dark" },
    ]),
  },
  initialGlobals: { theme: "default", scheme: "light" },
  parameters: {
    a11y: { test: "error" },
    backgrounds: { disabled: true },
    controls: { expanded: true },
  },
  decorators: [
    (Story, { globals }) => {
      useLayoutEffect(() => {
        const root = document.documentElement;
        root.dataset.npTheme = globals.theme;
        if (globals.scheme === "system") delete root.dataset.npScheme;
        else root.dataset.npScheme = globals.scheme;
      }, [globals.theme, globals.scheme]);
      return <Story />;
    },
  ],
};

export default preview;
