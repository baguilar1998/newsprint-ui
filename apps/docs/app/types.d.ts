/** The main address of the site, without a "/" at the end. */
declare const SITE_URL: string;

declare module "docs-of:*" {
  const docs: import("./component-page.tsx").ComponentDocs;
  export default docs;
}

declare module "docs-data:search" {
  const entries: import("./search/find.ts").SearchEntry[];
  export default entries;
}

declare module "docs-data:examples" {
  const examples: import("./site-data.ts").ExampleGroup[];
  export default examples;
}

declare module "docs-data:parts" {
  const parts: Record<string, import("./site-data.ts").PartProp[]>;
  export default parts;
}

declare module "docs-data:summaries" {
  const summaries: Record<string, string | undefined>;
  export default summaries;
}

declare module "docs-data:themes" {
  const themes: {
    default: import("./site-data.ts").ThemeValues;
    categories: Record<string, string>;
  };
  export default themes;
}

declare module "docs-data:releases" {
  const releases: import("./site-data.ts").Release[];
  export default releases;
}
