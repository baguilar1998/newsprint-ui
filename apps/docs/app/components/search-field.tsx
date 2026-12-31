import docs from "docs-of:search-field";
import { Field, SearchField } from "newsprint-ui";
import { useState } from "react";
import { Link } from "react-router";
import { ComponentPage } from "../component-page.tsx";
import { componentPages, pathOf } from "../pages.ts";
import type { Prints } from "../print.tsx";

const prints: Prints = {
  poster: {
    stacked: true,
    shapes: (
      <>
        <rect width="1200" height="600" data-np-block="blue" />
        <circle cx="800" cy="210" r="170" data-np-block="yellow" />
        <circle cx="800" cy="210" r="118" className="paper" />
        <path d="M682 210a118 118 0 0 0 236 0q-30-34-59 0t-59 0-59 0-59 0z" data-np-block="teal" />
        <path d="M908 346l34-34 150 150-34 34z" />
      </>
    ),
  },
  basic: {
    stacked: true,
    shapes: (
      <>
        <circle cx="180" cy="80" r="80" data-np-block="orange" />
        <circle cx="180" cy="80" r="46" className="paper" />
        <path d="M232 146l16-16 76 76-16 16z" />
      </>
    ),
  },
  suggestions: {
    stacked: true,
    wide: "on desktop",
    shapes: (
      <>
        <rect x="470" width="290" height="190" data-np-block="yellow" />
        <circle cx="690" cy="60" r="34" data-np-block="orange" />
        <path d="M470 190v-50q36-40 73 0t72 0 73 0 72 0v50z" />
        <path d="M60 0h20v190H60zM100 0h20v190h-20zM140 0h20v190h-20z" data-np-block="blue" />
      </>
    ),
  },
  "from-a-server": {
    stacked: true,
    shapes: (
      <>
        <path d="M40 0h140v34H40zM40 44h140v34H40zM40 88h140v34H40zM40 132h140v34H40z" data-np-block="stone" />
        <path d="M180 78h60v12h-60z" />
        <circle cx="300" cy="84" r="62" data-np-block="pink" />
        <circle cx="300" cy="84" r="20" />
      </>
    ),
  },
  large: {
    stacked: true,
    wide: "on desktop",
    shapes: (
      <>
        <circle cx="620" cy="66" r="80" data-np-block="blue" />
        <path d="M620-14a80 80 0 0 1 0 160z" />
        <circle cx="620" cy="66" r="30" data-np-block="yellow" />
        <path d="M60 0h90v100H60zM250 0h90v60h-90z" data-np-block="pink" />
        <path d="M160 0h80v130h-80z" />
      </>
    ),
  },
  "in-a-header": {
    stacked: true,
    wide: "full",
    edge: true,
    shapes: (
      <>
        <path d="M-60 0h180v60H-60z" data-np-block="orange" />
        <path d="M580 0h110a55 55 0 0 1-110 0z" data-np-block="green" />
      </>
    ),
  },
  "in-a-dialog": {
    shapes: (
      <>
        <rect x="60" width="280" height="210" data-np-block="green" />
        <rect x="110" y="50" width="180" height="110" className="paper" />
        <circle cx="200" cy="105" r="34" />
      </>
    ),
  },
  "other-language": {
    stacked: true,
    shapes: (
      <>
        <path d="M200 0l130 190H70z" data-np-block="teal" />
        <path d="M200 0l65 95H135z" />
        <circle cx="330" cy="50" r="34" data-np-block="orange" />
      </>
    ),
  },
  "on-a-block": {
    stacked: true,
    edge: true,
    shapes: (
      <>
        <path d="M120 0h160l-80 110z" data-np-block="amber" />
        <path d="M194 100h12v80h-12zM150 176h100v12H150z" />
        <circle cx="226" cy="26" r="16" className="paper" />
      </>
    ),
  },
};

function LargeSearch() {
  const [search, setSearch] = useState("");
  const words = search.trim().toLowerCase();
  const found = componentPages.filter(({ name }) => words && name.toLowerCase().includes(words));

  return (
    <SearchField
      aria-label="Search the components"
      value={search}
      onChange={(event) => setSearch(event.target.value)}
      suggestions={found.slice(0, 4).map(({ slug, name }) => ({ text: name, href: pathOf(slug) }))}
      renderLink={({ href, ...props }) => <Link to={href} {...props} />}
    />
  );
}

const sample = (
  <div style={{ display: "grid", gap: "var(--np-space-4)", width: "min(85%, 18rem)", marginInline: "auto" }}>
    <Field label="Search the magazine">
      <SearchField placeholder="A name or a place" />
    </Field>
    <SearchField size="large" aria-label="Search the archive" defaultValue="Berlin blue" />
  </div>
);

export default function SearchFieldPage() {
  return <ComponentPage docs={docs} prints={prints} sample={sample} parts={{ LargeSearch }} />;
}
