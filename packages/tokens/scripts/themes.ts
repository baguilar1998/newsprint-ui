import { readFile } from "node:fs/promises";
import { defineConfig, parse, type TokenNormalized } from "@terrazzo/parser";

export const themeNames = ["default", "bevy"] as const;
export type ThemeName = (typeof themeNames)[number];
export type Tokens = Record<string, TokenNormalized>;

export interface Theme {
  name: ThemeName;
  light: Tokens;
  dark: Tokens;
  phone: Tokens;
}

const source = new URL("../src/", import.meta.url);

export async function loadTheme(name: ThemeName): Promise<Theme> {
  const filename = new URL(`${name}.resolver.json`, source);
  const config = defineConfig({}, { cwd: source });
  const { resolver } = await parse([{ filename, src: await readFile(filename, "utf8") }], { config });

  return {
    name,
    light: resolver.apply({ scheme: "light", screen: "desktop" }),
    dark: resolver.apply({ scheme: "dark", screen: "desktop" }),
    phone: resolver.apply({ scheme: "light", screen: "phone" }),
  };
}
