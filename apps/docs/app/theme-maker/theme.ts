import themes from "docs-data:themes";
import { contrast, contrastText, mix, pairs } from "../contrast.ts";

const { desktop: start } = themes.default;

export const schemes = ["light", "dark"] as const;
export type SchemeName = (typeof schemes)[number];

export interface ThemeChoices {
  light: { ink: string; page: string };
  dark: { ink: string; page: string };
  block: string;
  headline: string;
  reading: string;
  control: string;
  /** In pixels. */
  corner: number;
  /** The first of the nine steps, in pixels. */
  step: number;
}

export const fonts: Record<string, string> = {
  Besley: "Besley, Rockwell, Georgia, serif",
  "Source Serif 4": '"Source Serif 4", Georgia, serif',
  Archivo: "Archivo, system-ui, sans-serif",
  "Libre Franklin": '"Libre Franklin", system-ui, sans-serif',
  Georgia: "Georgia, serif",
  "Courier New": '"Courier New", monospace',
  "The device’s own": "system-ui, sans-serif",
};

/** These come with every computer or phone, so nobody has to add them. */
export const readyFonts = ["Georgia", "Courier New", "The device’s own"];

export const corners = [0, 2, 4, 8, 12];
export const steps = [3, 4, 5, 6];

const colour = (scheme: SchemeName, name: string) => start[`--np-${scheme}-${name}`]!;

export const defaultChoices: ThemeChoices = {
  light: { ink: colour("light", "ink"), page: colour("light", "page") },
  dark: { ink: colour("dark", "ink"), page: colour("dark", "page") },
  block: start["--np-color-block"]!,
  headline: "Besley",
  reading: "Source Serif 4",
  control: "Archivo",
  corner: 0,
  step: 4,
};

/** How much ink is in the greys, so that they follow a new ink or page. */
const greys = { soft: 0.69, wall: 0.08, line: 0.21, field: 0.57 };

function coloursOf(choices: ThemeChoices, scheme: SchemeName): Record<string, string> {
  const { ink, page } = choices[scheme];
  const others = { focus: colour(scheme, "focus"), error: colour(scheme, "error") };
  const isStart = ink === defaultChoices[scheme].ink && page === defaultChoices[scheme].page;
  const grey = (name: keyof typeof greys) => (isStart ? colour(scheme, name) : mix(ink, page, greys[name]));
  return { ink, page, soft: grey("soft"), wall: grey("wall"), line: grey("line"), field: grey("field"), ...others };
}

function variablesOf(choices: ThemeChoices): Record<string, string> {
  const colours = schemes.flatMap((scheme) =>
    Object.entries(coloursOf(choices, scheme)).map(([name, value]) => [`--np-${scheme}-${name}`, value]),
  );
  const spaces = Object.keys(start)
    .filter((name) => name.startsWith("--np-space-"))
    .map((name) => [name, `${(Number(name.split("-").at(-1)) * choices.step) / 16}rem`]);
  return {
    "--np-font-headline": fonts[choices.headline]!,
    "--np-font-reading": fonts[choices.reading]!,
    "--np-font-control": fonts[choices.control]!,
    ...Object.fromEntries(colours),
    "--np-color-block": choices.block,
    "--np-corner": choices.corner ? `${choices.corner}px` : "0",
    ...Object.fromEntries(spaces),
  };
}

/** Only what differs from the theme that everyone starts with. */
export function cssOf(choices: ThemeChoices) {
  const changed = Object.entries(variablesOf(choices)).filter(([name, value]) => value !== start[name]);
  if (!changed.length) return "";
  return `[data-np-theme="mine"] {\n${changed.map(([name, value]) => `  ${name}: ${value};\n`).join("")}}`;
}

export function findPaleColours(choices: ThemeChoices) {
  const onPages = schemes.flatMap((scheme) => {
    const colours = coloursOf(choices, scheme);
    return pairs.map(({ name, text, background, least }) => ({
      name: `${name}, ${scheme}`,
      colours: [colours[text]!, colours[background]!] as const,
      least,
    }));
  });
  const onBlock = {
    name: "Words on the block",
    colours: [start["--np-color-on-block"]!, choices.block] as const,
    least: 4.5,
  };
  return [...onPages, onBlock]
    .filter(({ colours, least }) => contrast(...colours) < least)
    .map(({ name, colours, least }) => `${name}: ${contrastText(...colours)}. It needs ${least} to 1.`);
}

export const fontsToAdd = ({ headline, reading, control }: ThemeChoices) =>
  [...new Set([headline, reading, control])].filter((font) => !readyFonts.includes(font));
