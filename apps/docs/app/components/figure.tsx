import docs from "docs-of:figure";
import { Figure } from "newsprint-ui";
import { ComponentPage } from "../component-page.tsx";
import type { Prints } from "../print.tsx";

const prints: Prints = {
  poster: {
    stacked: true,
    shapes: (
      <>
        <rect width="860" height="450" data-np-block="blue" />
        <rect x="860" width="340" height="450" data-np-block="orange" />
        <circle cx="860" cy="170" r="120" data-np-block="yellow" />
        <path d="M860 50a120 120 0 0 1 0 240z" />
      </>
    ),
  },
  caption: {
    stacked: true,
    shapes: (
      <>
        <path d="M200 10l136 150h-14L200 24 78 160H64z" />
        <circle cx="200" cy="14" r="10" data-np-block="orange" />
      </>
    ),
  },
  "missing-picture": {
    stacked: true,
    shapes: (
      <>
        <path d="M200 10l130 90H70z" />
        <rect x="70" y="100" width="260" height="90" data-np-block="amber" />
        <circle cx="352" cy="50" r="26" data-np-block="yellow" />
      </>
    ),
  },
  full: {
    edge: true,
    wide: "always",
    stacked: true,
    shapes: <rect width="820" height="230" data-np-block="pink" />,
  },
  link: {
    stacked: true,
    shapes: (
      <>
        <path d="M24 34h200v44H24z" data-np-block="green" />
        <path d="M224 6l100 50-100 50z" />
      </>
    ),
  },
  "on-a-block": {
    stacked: true,
    shapes: (
      <>
        <path d="M0 0h130v110H0zM270 0h130v110H270z" data-np-block="stone" />
        <rect x="130" width="140" height="55" />
      </>
    ),
  },
};

function LargeFigure() {
  return (
    <Figure
      caption={
        <>
          <i>Night Ferry</i>, a print in three colours.
        </>
      }
      credit="Hanna Lindqvist for Proof"
      style={{ maxWidth: 300 }}
    >
      <svg viewBox="0 0 300 180" role="img" aria-label="A white ferry on a black sea, under a pink sky.">
        <rect width="300" height="180" fill="#f6b3c4" />
        <rect y="110" width="300" height="70" />
        <path d="M60 84h180l-26 44H82zM110 56h80v22h-80z" fill="#fff" />
        <rect x="140" y="30" width="18" height="22" />
      </svg>
    </Figure>
  );
}

const sample = (
  <Figure caption="A square sun." credit="Ruth Abara" style={{ width: "min(80%, 11rem)", marginInline: "auto" }}>
    <svg viewBox="0 0 176 110" role="img" aria-label="An orange square over a green field.">
      <rect width="176" height="110" fill="#ecebe7" />
      <rect x="62" y="24" width="52" height="52" fill="#f3a36d" />
      <rect y="76" width="176" height="34" fill="#a3d7b1" />
    </svg>
  </Figure>
);

export default function FigurePage() {
  return <ComponentPage docs={docs} prints={prints} sample={sample} parts={{ LargeFigure }} />;
}
