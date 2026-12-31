/** The value of each CSS variable in a theme. The phone has only the ones that change. */
export interface ThemeValues {
  desktop: Record<string, string>;
  phone: Record<string, string>;
}

/** The examples on the page of one component, with their code. */
export interface ExampleGroup {
  slug: string;
  name: string;
  examples: { id: string; title: string; code: string }[];
}

/** What a suggestion says about one prop of a component. */
export interface PartProp {
  name: string;
  type?: string;
  description?: string;
  required: boolean;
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
