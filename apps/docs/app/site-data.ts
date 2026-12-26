/** The value of each CSS variable in a theme. The phone has only the ones that change. */
export interface ThemeValues {
  desktop: Record<string, string>;
  phone: Record<string, string>;
}

export interface Release {
  name: string;
  changes: string[];
}
