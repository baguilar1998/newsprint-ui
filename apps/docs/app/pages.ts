interface PageGroup {
  name: string;
  pages: { slug: string; name: string }[];
}

const groups: PageGroup[] = [
  {
    name: "Basics",
    pages: [
      { slug: "button", name: "Button" },
      { slug: "icon-button", name: "Icon button" },
      { slug: "icons", name: "Icons" },
      { slug: "heading", name: "Heading" },
      { slug: "text", name: "Text" },
      { slug: "text-link", name: "Text link" },
      { slug: "tag-list", name: "Tag list" },
      { slug: "notice", name: "Notice" },
      { slug: "skip-link", name: "Skip link" },
    ],
  },
  { name: "Forms", pages: [] },
];

export const pageGroups = groups.filter(({ pages }) => pages.length > 0);

export const componentPages = groups.flatMap(({ pages }) => pages);

export const pathOf = (slug: string) => `/components/${slug}`;
