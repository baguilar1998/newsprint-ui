/** The value of each CSS variable in a theme. The phone has only the ones that change. */
export interface ThemeValues {
  desktop: Record<string, string>;
  phone: Record<string, string>;
}

export interface Change {
  text: string;
  /** The pull request that made the change. Old changes went straight to main and have none. */
  pull?: { number: number; url: string; authors: string[] };
}

export interface Release {
  name: string;
  changes: Change[];
}
