import { describe, expect, test } from "vitest";
import { cssValue } from "../scripts/css.ts";
import { loadTheme, type Tokens, themeNames } from "../scripts/themes.ts";

function luminance(hex: string) {
  const [red, green, blue] = [1, 3, 5].map((start) => {
    const channel = Number.parseInt(hex.slice(start, start + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function contrast(first: string, second: string) {
  const [light, dark] = [luminance(first), luminance(second)].sort((a, b) => b - a) as [number, number];
  return (light + 0.05) / (dark + 0.05);
}

const color = (tokens: Tokens, id: string) => cssValue(id, tokens[id]!);

describe.each(themeNames)("%s theme", async (name) => {
  const theme = await loadTheme(name);

  describe.each(["light", "dark"] as const)("%s", (scheme) => {
    const tokens = theme[scheme];

    test.each([
      ["color.ink", "color.page"],
      ["color.ink", "color.wall"],
      ["color.soft", "color.page"],
      ["color.soft", "color.wall"],
      ["color.ink", "color.line"],
      ["color.page", "color.soft"],
    ])("%s is readable on %s", (text, background) => {
      expect(contrast(color(tokens, text), color(tokens, background))).toBeGreaterThanOrEqual(4.5);
    });

    test.each(["color.focus", "color.field"])("%s stands out from the page", (id) => {
      expect(contrast(color(tokens, id), color(tokens, "color.page"))).toBeGreaterThanOrEqual(3);
    });

    test.each(["color.page", "color.wall"])("the error colour stands out from %s", (background) => {
      expect(contrast(color(tokens, "color.error"), color(tokens, background))).toBeGreaterThanOrEqual(3);
    });
  });

  test("text is readable on every block", () => {
    const blocks = Object.keys(theme.light).filter((id) => id === "color.block" || id.startsWith("category."));
    expect(blocks).toHaveLength(11);
    for (const id of blocks) {
      expect(contrast(color(theme.light, "color.on-block"), color(theme.light, id)), id).toBeGreaterThanOrEqual(4.5);
    }
  });

  test("every colour is stored as the hex value it was designed with", () => {
    for (const tokens of [theme.light, theme.dark]) {
      for (const [id, token] of Object.entries(tokens)) {
        if (token.$type === "color") expect(cssValue(id, token).slice(0, 7), id).toBe(token.$value.hex);
      }
    }
  });

  test("a fluid size grows to at most 2.5 times its smallest", () => {
    for (const size of ["text.lead", "text.display", "text.title"]) {
      const rem = (part: string) => Number.parseFloat(cssValue(size, theme.light[`${size}.${part}`]!));
      expect(rem("max") / rem("min"), size).toBeLessThanOrEqual(2.5);
    }
  });

  test("text is never smaller than its theme allows", () => {
    const smallest = name === "default" ? 15 : 14;
    for (const tokens of [theme.light, theme.phone]) {
      for (const [id, token] of Object.entries(tokens)) {
        if (id.startsWith("text.") && token.$type === "dimension") {
          expect(token.$value.value * 16, id).toBeGreaterThanOrEqual(smallest);
        }
      }
    }
  });
});
