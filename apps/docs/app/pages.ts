export interface Page {
  slug: string;
  name: string;
  /** Other words that people may search for. */
  words?: string;
}

export interface PageGroup {
  name: string;
  pages: Page[];
}

/** A page outside the components. Its text is in a file of its own, so its summary is here. */
export interface SitePage {
  path: string;
  name: string;
  summary: string;
  words?: string;
}

const groups: PageGroup[] = [
  {
    name: "Basics",
    pages: [
      { slug: "button", name: "Button", words: "action press submit" },
      { slug: "icon-button", name: "Icon button", words: "action press" },
      { slug: "icons", name: "Icons", words: "svg symbol" },
      { slug: "heading", name: "Heading", words: "title headline" },
      { slug: "text", name: "Text", words: "paragraph caption" },
      { slug: "text-link", name: "Text link", words: "anchor" },
      { slug: "separator", name: "Separator", words: "divider hr horizontal rule line break dinkus" },
      { slug: "tag-list", name: "Tag list", words: "topics filters chips" },
      { slug: "notice", name: "Notice", words: "alert message banner toast error success" },
      { slug: "skeleton", name: "Skeleton", words: "loading placeholder shimmer suspense" },
      { slug: "spinner", name: "Spinner", words: "loading loader wait busy progress activity" },
      { slug: "skip-link", name: "Skip link", words: "skip to content" },
    ],
  },
  {
    name: "Forms",
    pages: [
      { slug: "field", name: "Field", words: "form label hint error" },
      { slug: "text-input", name: "Text input", words: "form email search" },
      { slug: "text-area", name: "Text area", words: "form multiline" },
      { slug: "search-field", name: "Search field", words: "combobox autocomplete suggestions typeahead find box" },
      { slug: "select", name: "Select", words: "form dropdown menu" },
      { slug: "checkbox", name: "Checkbox", words: "form tick" },
      { slug: "radio-group", name: "Radio group", words: "form choice" },
      { slug: "questionnaire", name: "Questionnaire", words: "form survey quiz wizard steps feedback stepper" },
    ],
  },
  {
    name: "Pop-ups and sections",
    pages: [
      { slug: "dialog", name: "Dialog", words: "modal pop-up overlay" },
      { slug: "drawer", name: "Drawer", words: "side panel sheet sidebar menu hamburger filters overlay" },
      {
        slug: "popover",
        name: "Popover",
        words: "tooltip menu dropdown footnote glossary share definition source citation hint toggletip",
      },
      { slug: "accordion", name: "Accordion", words: "collapse disclosure expand faq" },
      { slug: "tabs", name: "Tabs", words: "tab panel" },
    ],
  },
  {
    name: "Reading",
    pages: [
      { slug: "article-header", name: "Article header", words: "hero title" },
      { slug: "story-label", name: "Story label", words: "category tag badge" },
      { slug: "byline", name: "Byline", words: "author date" },
      { slug: "avatar", name: "Avatar", words: "author portrait face profile photo initials user" },
      { slug: "article-text", name: "Article text", words: "body prose" },
      { slug: "pull-quote", name: "Pull quote", words: "blockquote" },
      { slug: "figure", name: "Figure", words: "image picture photo caption" },
      { slug: "poll", name: "Poll", words: "vote question survey results bars percentages" },
    ],
  },
  {
    name: "Lists and pages",
    pages: [
      { slug: "story-teaser", name: "Story teaser", words: "story card article headline link lead" },
      { slug: "story-grid", name: "Story grid", words: "cards gallery" },
      { slug: "card", name: "Card", words: "box panel tile surface event ticket membership product newsletter" },
      { slug: "carousel", name: "Carousel", words: "slider slideshow gallery scroller swipe photo story" },
      { slug: "page-section", name: "Page section", words: "layout" },
      { slug: "breadcrumbs", name: "Breadcrumbs", words: "trail navigation" },
      { slug: "pagination", name: "Pagination", words: "pager next previous page numbers navigation" },
      { slug: "site-header", name: "Site header", words: "navigation navbar menu masthead" },
      { slug: "site-footer", name: "Site footer", words: "navigation" },
    ],
  },
  {
    name: "Art",
    pages: [
      { slug: "artwork-label", name: "Artwork label", words: "museum wall label" },
      {
        slug: "image-viewer",
        name: "Image viewer",
        words: "lightbox zoom gallery fullscreen enlarge magnify photo picture modal",
      },
      { slug: "artwork-facts", name: "Artwork facts", words: "details description list" },
    ],
  },
];

export const pageGroups = groups.filter(({ pages }) => pages.length > 0);

export const componentPages = groups.flatMap(({ pages }) => pages);

export const pathOf = (slug: string) => `/components/${slug}`;

export const startPage: SitePage = {
  path: "/start",
  name: "Get started",
  summary: "Choose your framework, and make your first article page in about ten minutes.",
  words: "install setup next.js react router vite astro",
};

/** One whole guide for each framework. */
export const guidePages: SitePage[] = [
  {
    path: "/start/next",
    name: "Next.js",
    summary: "A new Next.js site with its first article, in five steps.",
    words: "install setup app router server components",
  },
  {
    path: "/start/react-router",
    name: "React Router",
    summary: "A new React Router site with its first article, in five steps.",
    words: "install setup remix",
  },
  {
    path: "/start/vite",
    name: "Vite",
    summary: "A small app with its first article, in five steps.",
    words: "install setup spa",
  },
  {
    path: "/start/astro",
    name: "Astro",
    summary: "A new Astro site with its first article, in five steps.",
    words: "install setup islands",
  },
];

export const foundationPages: SitePage[] = [
  {
    path: "/foundations/colour",
    name: "Colour",
    summary: "Black and white pages, with one large area of colour that means something.",
    words: "color contrast palette block category dark",
  },
  {
    path: "/foundations/type",
    name: "Type",
    summary: "Three fonts, eight sizes and five weights.",
    words: "typography font text size weight",
  },
  {
    path: "/foundations/spacing",
    name: "Spacing and grid",
    summary: "Nine steps of space, and twelve columns with an empty left side.",
    words: "layout margin padding gutter columns width",
  },
  {
    path: "/foundations/themes",
    name: "Themes",
    summary: "Change the colours, fonts, corners and spacing, then copy a short CSS file.",
    words: "theming customise css variables tokens dark mode",
  },
];

export const foundationsPage: SitePage = {
  path: "/foundations",
  name: "Foundations",
  summary: "The colours, type and space that every component shares.",
};

export const patternPages: SitePage[] = [
  {
    path: "/patterns/article",
    name: "Article",
    summary: "One story, with its colour, a picture from edge to edge, and text that is good to read.",
    words: "story blog post news",
  },
  {
    path: "/patterns/artwork",
    name: "Artwork",
    summary: "One work on a grey wall, with its label beside it.",
    words: "museum object painting product",
  },
  {
    path: "/patterns/front-page",
    name: "Front page",
    summary: "The first page of a magazine: one lead story, then everything else in lists.",
    words: "home landing magazine",
  },
  {
    path: "/patterns/exhibition",
    name: "Exhibition",
    summary: "A show, with a form to ask a question, tabs and practical answers.",
    words: "event museum gallery visit",
  },
];

export const patternsPage: SitePage = {
  path: "/patterns",
  name: "Patterns",
  summary: "Whole pages, made only from the components. Take one and change it.",
};

export const playgroundPage: SitePage = {
  path: "/playground",
  name: "Playground",
  summary: "Change the code of any example, and see it at once. There is nothing to install.",
  words: "try live editor sandbox repl demo code",
};

export const releasesPage: SitePage = {
  path: "/releases",
  name: "Releases",
  summary: "What is new, and what comes next.",
  words: "changelog version changes npm",
};

export const sitePages = [
  startPage,
  ...guidePages,
  foundationsPage,
  ...foundationPages,
  playgroundPage,
  patternsPage,
  ...patternPages,
  releasesPage,
];

/** Runs the code of the playground. It is a window of its own, with its own width. */
export const previewPath = `${playgroundPage.path}/preview`;

/** Opens an example, such as "button/hover-line", in the playground. */
export const playgroundPathOf = (example: string) => `${playgroundPage.path}?example=${example}`;

/** Shows a whole page alone, without the docs around it. */
export const fullPathOf = (path: string) => `${path}/full`;

/** The order of the previous and next links. A guide is not in it, because its next step is not another framework. */
export const pagesInOrder: { path: string; name: string }[] = [
  startPage,
  ...foundationPages,
  ...componentPages.map(({ slug, name }) => ({ path: pathOf(slug), name })),
  ...patternPages,
];

/** The part of the address after the "#" for a section with this title. */
export const idOf = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
