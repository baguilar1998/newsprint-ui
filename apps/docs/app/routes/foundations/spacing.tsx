import themes from "docs-data:themes";
import { DocPage } from "../../doc-page.tsx";
import Text from "../../foundations/spacing.mdx";
import { pixels, sizeText } from "../../pixels.ts";
import type { Prints } from "../../print.tsx";

const { desktop, phone } = themes.default;
const steps = Object.entries(desktop).filter(([name]) => name.startsWith("--np-space-"));

const pageSizes = [
  { name: "--np-layout-margin", use: "Space at both sides of the page" },
  { name: "--np-layout-gutter", use: "Space between two columns" },
  { name: "--np-layout-max-width", use: "The widest the columns get" },
  { name: "--np-layout-article-width", use: "The widest a line of text gets" },
  { name: "--np-layout-picture-row-height", use: "The height of pictures in a row on a phone" },
  { name: "--np-control-size", use: "The smallest height and width of a control" },
];

function Steps() {
  return (
    <ul className="rows">
      {steps.map(([name, value]) => (
        <li key={name} className="step">
          <span className="step-bar" style={{ width: `var(${name})` }} />
          <b>{pixels(value)}px</b> <code>{name}</code>
        </li>
      ))}
    </ul>
  );
}

function Columns() {
  return (
    <div className="columns" aria-hidden="true">
      {Array.from({ length: 12 }, (_, index) => index + 1).map((column) => (
        <span key={column} className="columns-one">
          {column}
        </span>
      ))}
      <span className="columns-heading" data-np-block="blue">
        Shows
      </span>
      <span className="columns-text" data-np-block="yellow">
        Text starts here
      </span>
    </div>
  );
}

function PageSizes() {
  return (
    <table className="four-columns">
      <thead>
        <tr>
          <th>Variable</th>
          <th>Use</th>
          <th>Wide screen</th>
          <th>Phone</th>
        </tr>
      </thead>
      <tbody>
        {pageSizes.map(({ name, use }) => (
          <tr key={name}>
            <th scope="row">
              <code>{name}</code>
            </th>
            <td>{use}</td>
            <td>{sizeText(desktop[name]!)}</td>
            <td>{sizeText(phone[name] ?? desktop[name]!)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const colours = ["teal", "pink", "yellow", "blue", "orange", "green", "sand", "lime", "stone"];
const scale = 3;
const gap = 30;

const squares = steps.map(([name, value], index) => {
  const size = pixels(value) * scale;
  const before = steps.slice(0, index).reduce((total, [, value]) => total + pixels(value) * scale + gap, gap);
  return { name, size, x: before, colour: colours[index] };
});

const prints: Prints = {
  poster: {
    shapes: (
      <g transform="translate(0 440) scale(0.97)">
        {squares.map(({ name, size, x, colour }) => (
          <rect key={name} x={x} y={-size} width={size} height={size} data-np-block={colour} />
        ))}
        <rect y="0" width="1300" height="12" />
      </g>
    ),
  },
};

export default function SpacingPage() {
  return <DocPage text={Text} prints={prints} parts={{ Steps, Columns, PageSizes }} />;
}
