import themes from "docs-data:themes";
import type { CSSProperties } from "react";
import { DocPage } from "../../doc-page.tsx";
import Text from "../../foundations/type.mdx";
import { sizeText } from "../../pixels.ts";
import type { Prints } from "../../print.tsx";

const { desktop, phone } = themes.default;

const fonts = [
  { name: "headline", font: "Besley", use: "Titles, headings, quotes and the name of the site", words: "Wet Paper" },
  {
    name: "reading",
    font: "Source Serif 4",
    use: "Articles, summaries and wall labels",
    words: "Weather is hard to print",
  },
  {
    name: "control",
    font: "Archivo",
    use: "Buttons, menus, bylines, captions and facts",
    words: "Save, by Ines Calloway",
  },
];

const sizes = [
  { name: "small", font: "control", weight: "text", use: "Captions and notes" },
  { name: "base", font: "control", weight: "text", use: "Controls, bylines and facts" },
  { name: "reading", font: "reading", weight: "text", use: "Articles and wall labels" },
  { name: "large", font: "reading", weight: "text", use: "Summaries, and headings in lists" },
  { name: "heading", font: "headline", weight: "heading", use: "Headings of a section" },
  { name: "lead", font: "headline", weight: "display", use: "The lead story, and long titles" },
  { name: "display", font: "headline", weight: "display", use: "Pull quotes and opinion" },
  { name: "title", font: "headline", weight: "display", use: "The title of an article" },
];

const weights = [
  { name: "text", use: "Text", font: "reading" },
  { name: "control", use: "Buttons, menus and names", font: "control" },
  { name: "heading", use: "Headings", font: "headline" },
  { name: "display", use: "The lead, display and title sizes", font: "headline" },
  { name: "site-name", use: "The name of the site, and nothing else", font: "headline" },
];

const styleOf = (font: string, weight: string, size: string): CSSProperties => ({
  fontFamily: `var(--np-font-${font})`,
  fontWeight: `var(--np-weight-${weight})`,
  fontSize: `var(--np-text-${size})`,
  lineHeight: `var(--np-line-height-${size})`,
});

function Fonts() {
  return (
    <ul className="rows">
      {fonts.map(({ name, font, use, words }) => (
        <li key={name}>
          <p style={styleOf(name, name === "headline" ? "display" : "text", "heading")}>{words}</p>
          <p className="rows-note">
            <b>{font}</b>, <code>--np-font-{name}</code>. {use}.
          </p>
        </li>
      ))}
    </ul>
  );
}

function Sizes() {
  return (
    <ul className="rows">
      {sizes.map(({ name, font, weight, use }) => {
        const wide = desktop[`--np-text-${name}`]!;
        const narrow = phone[`--np-text-${name}`];
        return (
          <li key={name}>
            <p style={styleOf(font, weight, name)}>Ink and water</p>
            <p className="rows-note">
              <b>{name[0]!.toUpperCase() + name.slice(1)}</b>, {sizeText(wide)}
              {narrow && ` and ${sizeText(narrow)} on a phone`}. <code>--np-text-{name}</code>. {use}.
            </p>
          </li>
        );
      })}
    </ul>
  );
}

function Weights() {
  return (
    <ul className="rows">
      {weights.map(({ name, use, font }) => (
        <li key={name}>
          <p style={styleOf(font, name, "large")}>{desktop[`--np-weight-${name}`]}</p>
          <p className="rows-note">
            <code>--np-weight-{name}</code>. {use}.
          </p>
        </li>
      ))}
    </ul>
  );
}

const letters: { font: string; weight: string; x: number }[] = [
  { font: "headline", weight: "site-name", x: 40 },
  { font: "reading", weight: "text", x: 450 },
  { font: "control", weight: "control", x: 830 },
];

const prints: Prints = {
  poster: {
    shapes: (
      <>
        <rect x="400" width="400" height="600" data-np-block="pink" />
        <rect x="800" width="400" height="600" data-np-block="yellow" />
        {letters.map(({ font, weight, x }) => (
          <text
            key={font}
            x={x}
            y="470"
            fontSize="480"
            style={{ fontFamily: `var(--np-font-${font})`, fontWeight: `var(--np-weight-${weight})` }}
          >
            a
          </text>
        ))}
        <rect y="470" width="1200" height="12" />
      </>
    ),
  },
};

export default function TypePage() {
  return <DocPage text={Text} prints={prints} parts={{ Fonts, Sizes, Weights }} />;
}
