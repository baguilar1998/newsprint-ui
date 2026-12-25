import docs from "docs-of:heading";
import { Heading } from "newsprint-ui";
import { ComponentPage } from "../component-page.tsx";
import type { Prints } from "../print.tsx";

const prints: Prints = {
  poster: {
    shapes: (
      <>
        <rect width="1200" height="600" data-np-block="pink" />
        <path d="M1200 0v300a300 300 0 0 1-300-300z" data-np-block="orange" />
        <rect x="560" width="250" height="170" />
        <circle cx="1040" cy="430" r="120" data-np-block="yellow" />
      </>
    ),
  },
  sizes: {
    wide: "on desktop",
    stacked: true,
    shapes: (
      <>
        <rect x="550" y="30" width="240" height="240" data-np-block="green" />
        <rect x="400" y="30" width="120" height="120" data-np-block="teal" />
        <rect x="310" y="30" width="60" height="60" />
      </>
    ),
  },
  size: {
    wide: "on desktop",
    shapes: (
      <>
        <circle cx="630" cy="190" r="170" data-np-block="orange" />
        <circle cx="110" cy="70" r="24" />
      </>
    ),
  },
  link: {
    shapes: (
      <>
        <rect width="400" height="240" data-np-block="amber" />
        <circle cx="330" cy="75" r="45" className="paper" />
        <rect x="30" y="170" width="340" height="16" />
      </>
    ),
  },
  "words-link": {
    shapes: (
      <>
        <rect width="120" height="200" data-np-block="stone" />
        <rect x="140" width="120" height="200" data-np-block="blue" />
        <rect x="280" width="120" height="200" data-np-block="stone" />
        <rect x="140" y="176" width="120" height="12" />
      </>
    ),
  },
  "another-element": {
    shapes: (
      <>
        <rect x="45" y="55" width="130" height="130" />
        <path d="M290 28l92 92-92 92-92-92z" data-np-block="sand" />
      </>
    ),
  },
  "on-a-block": {
    wide: "on desktop",
    shapes: (
      <>
        <path d="M420 400a200 200 0 0 1 400 0z" data-np-block="teal" />
        <rect x="560" width="260" height="130" data-np-block="pink" />
        <circle cx="620" cy="65" r="30" />
      </>
    ),
  },
};

function LargeHeading() {
  return <Heading size="title">Read all about it</Heading>;
}

const sample = (
  <>
    <Heading level={3} size="heading">
      Blue
    </Heading>
    <Heading level={4}>
      <a href="#story">Wet Paper</a>
    </Heading>
  </>
);

export default function HeadingPage() {
  return <ComponentPage docs={docs} prints={prints} sample={sample} parts={{ LargeHeading }} />;
}
