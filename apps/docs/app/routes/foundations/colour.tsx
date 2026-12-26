import themes from "docs-data:themes";
import { contrastText, pairs } from "../../contrast.ts";
import { DocPage } from "../../doc-page.tsx";
import Text from "../../foundations/colour.mdx";
import type { Prints } from "../../print.tsx";

const { desktop } = themes.default;
const categories = Object.entries(themes.categories);

const uses = [
  ["page", "The background"],
  ["ink", "Words, the main button and the selected option"],
  ["soft", "Captions, dates and labels in a list"],
  ["wall", "Behind an artwork, the footer and the quiet button"],
  ["line", "Thin lines in lists"],
  ["focus", "The outline around the part in use"],
  ["field", "The edge of a text box, checkbox and radio"],
  ["error", "The edge and icon of something that is wrong"],
] as const;

const Swatch = ({ colour }: { colour: string }) => (
  <span className="swatch">
    <span className="swatch-colour" style={{ backgroundColor: colour }} /> <code>{colour}</code>
  </span>
);

function PageColours() {
  return (
    <table className="four-columns">
      <thead>
        <tr>
          <th>Name</th>
          <th>Use</th>
          <th>Light</th>
          <th>Dark</th>
        </tr>
      </thead>
      <tbody>
        {uses.map(([name, use]) => (
          <tr key={name}>
            <th scope="row">
              <code>{name}</code>
            </th>
            <td>{use}</td>
            <td>
              <Swatch colour={desktop[`--np-light-${name}`]!} />
            </td>
            <td>
              <Swatch colour={desktop[`--np-dark-${name}`]!} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function PageContrast({ theme }: { theme: "default" | "bevy" }) {
  const values = themes[theme].desktop;
  const between = (scheme: "light" | "dark", text: string, background: string) =>
    contrastText(values[`--np-${scheme}-${text}`]!, values[`--np-${scheme}-${background}`]!);
  return (
    <table className="four-columns">
      <thead>
        <tr>
          <th>Pair</th>
          <th>Needs</th>
          <th>Light</th>
          <th>Dark</th>
        </tr>
      </thead>
      <tbody>
        {pairs.map(({ name, text, background, least }) => (
          <tr key={name}>
            <th scope="row">{name}</th>
            <td>{least} to 1</td>
            <td>{between("light", text, background)}</td>
            <td>{between("dark", text, background)}</td>
          </tr>
        ))}
        <tr>
          <th scope="row">Words on the theme’s own block</th>
          <td>4.5 to 1</td>
          <td colSpan={2}>{contrastText(values["--np-color-on-block"]!, values["--np-color-block"]!)} in both</td>
        </tr>
      </tbody>
    </table>
  );
}

function CategoryColours() {
  return (
    <ul className="swatches">
      {categories.map(([name, colour]) => (
        <li key={name} data-np-block={name}>
          <b>{name}</b>
          <code>{colour}</code>
          <span>{contrastText(desktop["--np-color-on-block"]!, colour)}</span>
        </li>
      ))}
    </ul>
  );
}

const heights = [420, 300, 520, 240, 380, 460, 200, 340, 500, 280];

const prints: Prints = {
  poster: {
    shapes: (
      <>
        {categories.map(([name], index) => (
          <path key={name} d={`M${index * 120} 0h120v${heights[index]}h-120z`} data-np-block={name} />
        ))}
        <circle cx="780" cy="470" r="90" />
      </>
    ),
  },
};

export default function ColourPage() {
  return <DocPage text={Text} prints={prints} parts={{ PageColours, PageContrast, CategoryColours }} />;
}
