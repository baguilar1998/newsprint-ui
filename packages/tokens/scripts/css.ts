import type { TokenNormalized } from "@terrazzo/parser";
import type { Theme, Tokens } from "./themes.ts";

const layerOrder =
  "@layer newsprint.tokens, newsprint.themes, newsprint.schemes, newsprint.blocks, newsprint.components;";

const isSchemeColor = (id: string) => /^(color|button)\./.test(id);
const isCategory = (id: string) => id.startsWith("category.");
const isBreakpoint = (id: string) => ["layout.phone", "layout.tablet"].includes(id);
const isFluidPart = (id: string) => /\.(min|max|viewport-share)$/.test(id);
const blockColors = ["block", "on-block", "block-button", "block-line", "block-focus", "focus-ring"].map(
  (name) => `color.${name}`,
);

const variable = (id: string) => `--np-${id.replaceAll(".", "-")}`;
const schemeVariable = (scheme: "light" | "dark", id: string) =>
  `--np-${scheme}-${id.replace(/^color\./, "").replaceAll(".", "-")}`;

const quoteFont = (name: string) => (name.includes(" ") ? `"${name}"` : name);

const toHex = (part: number | null) =>
  Math.round(Number(part) * 255)
    .toString(16)
    .padStart(2, "0");

export function cssValue(id: string, token: TokenNormalized): string {
  switch (token.$type) {
    case "color": {
      const { components, alpha } = token.$value;
      const channels = [...components, ...(alpha === 1 ? [] : [alpha])];
      return `#${channels.map(toHex).join("")}`;
    }
    case "dimension":
      return token.$value.value === 0 ? "0" : `${token.$value.value}${token.$value.unit}`;
    case "fontFamily":
      return token.$value.map(quoteFont).join(", ");
    case "number":
      return id.startsWith("letter-spacing.") ? `${token.$value}em` : String(token.$value);
    case "fontWeight":
    case "string":
      return String(token.$value);
    default:
      throw new Error(`No CSS for ${id}, a ${token.$type} token`);
  }
}

function fluidSizes(tokens: Tokens): [string, string][] {
  return Object.keys(tokens)
    .filter((id) => id.endsWith(".viewport-share"))
    .map((id) => {
      const size = id.replace(".viewport-share", "");
      const read = (part: string) => cssValue(size, tokens[`${size}.${part}`]!);
      return [variable(size), `clamp(${read("min")}, ${read("viewport-share")}vw, ${read("max")})`];
    });
}

const rule = (selector: string, declarations: [string, string][]) =>
  `${selector} {\n${declarations.map(([name, value]) => `  ${name}: ${value};`).join("\n")}\n}`;

const layer = (name: string, ...content: string[]) => `@layer newsprint.${name} {\n${content.join("\n\n")}\n}`;

const schemeColors = (tokens: Tokens) =>
  Object.keys(tokens).filter((id) => isSchemeColor(id) && tokens[id]!.$type === "color" && !blockColors.includes(id));
const plainTokens = (tokens: Tokens) =>
  Object.keys(tokens).filter(
    (id) => !isCategory(id) && !isFluidPart(id) && !schemeColors(tokens).includes(id) && !isBreakpoint(id),
  );

export function themeCss(theme: Theme, settingsToReset: string[] = []): string {
  const { name, light, dark, phone } = theme;
  const isDefault = name === "default";
  const selector = isDefault ? `:root,\n[data-np-theme="default"]` : `[data-np-theme="${name}"]`;

  const declarations: [string, string][] = [
    ...plainTokens(light).map((id): [string, string] => [variable(id), cssValue(id, light[id]!)]),
    ...fluidSizes(light),
    ...schemeColors(light).map((id): [string, string] => [schemeVariable("light", id), cssValue(id, light[id]!)]),
    ...schemeColors(dark).map((id): [string, string] => [schemeVariable("dark", id), cssValue(id, dark[id]!)]),
    ...settingsToReset.map((setting): [string, string] => [setting, "initial"]),
  ];

  const phoneDeclarations = plainTokens(phone)
    .filter((id) => cssValue(id, phone[id]!) !== cssValue(id, light[id]!))
    .map((id): [string, string] => [variable(id), cssValue(id, phone[id]!)]);

  const css = layer(
    isDefault ? "tokens" : "themes",
    rule(selector, declarations),
    `@media (max-width: ${cssValue("layout.phone", light["layout.phone"]!)}) {\n${rule(selector, phoneDeclarations)}\n}`,
  );
  return `${layerOrder}\n\n${css}\n`;
}

export function schemeCss(themes: Theme[]): string {
  const ids = [...new Set(themes.flatMap((theme) => schemeColors(theme.light)))];
  const colors = ids.map((id): [string, string] => [
    variable(id),
    `light-dark(var(${schemeVariable("light", id)}), var(${schemeVariable("dark", id)}))`,
  ]);

  return `${layer(
    "schemes",
    rule(":root", [["color-scheme", "light dark"]]),
    rule(`[data-np-scheme="light"]`, [["color-scheme", "light"]]),
    rule(`[data-np-scheme="dark"]`, [["color-scheme", "dark"]]),
    rule(`:root,\n[data-np-theme],\n[data-np-scheme],\n[data-np-block]`, colors),
    rule(`:root,\n[data-np-theme],\n[data-np-scheme]`, [
      ["background-color", "var(--np-color-page)"],
      ["color", "var(--np-color-ink)"],
    ]),
  )}\n`;
}

export function categoryCss(theme: Theme): string {
  const rules = Object.keys(theme.light)
    .filter(isCategory)
    .map((id) =>
      rule(`[data-np-block="${id.replace("category.", "")}"]`, [["--np-color-block", cssValue(id, theme.light[id]!)]]),
    );
  return `${layerOrder}\n\n${layer("blocks", ...rules)}\n`;
}

export function themeSettings(theme: Theme, base: Theme): string[] {
  return Object.keys(theme.light)
    .filter((id) => !(id in base.light))
    .flatMap((id) =>
      schemeColors(theme.light).includes(id)
        ? [schemeVariable("light", id), schemeVariable("dark", id)]
        : [variable(id)],
    )
    .filter((name) => !name.startsWith("--np-category"));
}
