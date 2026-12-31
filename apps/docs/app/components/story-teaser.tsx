import docs from "docs-of:story-teaser";
import { StoryTeaser } from "newsprint-ui";
import { ComponentPage } from "../component-page.tsx";
import type { Prints } from "../print.tsx";

const prints: Prints = {
  poster: {
    shapes: (
      <>
        <rect width="1200" height="600" data-np-block="sand" />
        <circle cx="980" cy="110" r="190" data-np-block="orange" />
        <path d="M0 0h420L210 210z" />
        <rect x="560" width="90" height="600" data-np-block="blue" />
      </>
    ),
  },
  picture: {
    shapes: (
      <>
        <rect x="334" width="28" height="400" data-np-block="pink" />
        <rect x="372" width="28" height="400" />
      </>
    ),
  },
  list: {
    stacked: true,
    shapes: (
      <>
        <rect y="44" width="236" height="14" />
        <rect y="74" width="264" height="14" data-np-block="green" />
        <rect y="104" width="250" height="14" />
        <circle cx="330" cy="80" r="44" data-np-block="yellow" />
      </>
    ),
  },
  "list-with-a-picture": {
    stacked: true,
    shapes: (
      <>
        <path d="M0 0h400v70a200 110 0 0 1-400 0z" data-np-block="lime" />
        <circle cx="200" cy="70" r="46" className="paper" />
      </>
    ),
  },
  lead: {
    wide: "always",
    stacked: true,
    shapes: (
      <>
        <rect width="820" height="400" data-np-block="blue" />
        <path d="M0 0h260a260 260 0 0 1-260 260z" className="paper" />
        <path d="M820 0v300a300 300 0 0 1-300-300z" />
      </>
    ),
  },
  opinion: {
    wide: "always",
    stacked: true,
    shapes: (
      <>
        <rect width="820" height="400" data-np-block="pink" />
        <path d="M410 0l200 200-200 200-200-200z" data-np-block="orange" />
        <circle cx="720" cy="70" r="40" />
      </>
    ),
  },
  "artwork-or-show": {
    stacked: true,
    shapes: (
      <>
        <rect width="400" height="106" data-np-block="amber" />
        <rect x="30" y="21" width="64" height="64" />
        <rect x="118" y="21" width="110" height="64" className="paper" />
        <rect x="252" y="21" width="40" height="64" data-np-block="teal" />
      </>
    ),
  },
  "with-a-button": {
    stacked: true,
    shapes: (
      <>
        <path d="M0 0h400v130H0z" data-np-block="teal" />
        <circle cx="120" cy="120" r="60" className="outline" />
        <path d="M270 130V50l50-34 50 34v80z" />
      </>
    ),
  },
  "missing-picture": {
    shapes: (
      <>
        <rect x="300" y="30" width="70" height="90" className="outline" />
        <circle cx="352" cy="190" r="48" data-np-block="stone" />
      </>
    ),
  },
};

const picture = (
  <img
    src={`data:image/svg+xml,${encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="272" viewBox="0 0 600 272" preserveAspectRatio="xMidYMid slice"><path fill="#a2d3c9" d="M0 0h600v272H0z"/><circle cx="440" cy="100" r="62" fill="#f6b3c4"/><path fill="#fff" d="M130 196 250 24v172z"/><path fill="#f3a36d" d="M266 196V70l84 126z"/><path fill="#171717" d="M100 204h280l-42 38H142z"/><path fill="#a9c8f7" d="M0 230h600v42H0z"/></svg>`,
    )}`}
    width={600}
    height={272}
    alt=""
  />
);

function LargeTeaser() {
  return (
    <StoryTeaser
      variant="lead"
      block="yellow"
      title={<a href="#boat">One boat</a>}
      picture={picture}
      details="Printmaking, by Ines Calloway"
      style={{ flex: "1 1 0" }}
    />
  );
}

const sample = (
  <StoryTeaser title={<a href="#boat">One boat</a>} picture={picture} details="Ines Calloway" style={{ width: 120 }} />
);

export default function StoryTeaserPage() {
  return <ComponentPage docs={docs} prints={prints} sample={sample} parts={{ LargeTeaser }} />;
}
