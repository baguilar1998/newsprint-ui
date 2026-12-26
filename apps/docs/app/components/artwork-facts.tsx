import docs from "docs-of:artwork-facts";
import { ArtworkFacts, Fact } from "newsprint-ui";
import { ComponentPage } from "../component-page.tsx";
import type { Prints } from "../print.tsx";

const prints: Prints = {
  poster: {
    shapes: (
      <>
        <rect x="620" y="40" width="250" height="210" data-np-block="orange" />
        <path d="M620 250a125 125 0 0 1 250 0z" />
        <rect x="900" y="40" width="120" height="210" data-np-block="blue" />
        <circle cx="960" cy="110" r="38" className="paper" />
        <rect x="1050" y="40" width="150" height="210" data-np-block="yellow" />
      </>
    ),
  },
  basic: {
    wide: "on desktop",
    shapes: (
      <>
        <rect x="580" y="0" width="200" height="94" data-np-block="orange" />
        <path d="M622 94a58 58 0 0 1 116 0z" />
        <path d="M654 20h52v20h-52z" data-np-block="yellow" />
      </>
    ),
  },
  "missing-facts": {
    shapes: (
      <>
        <rect x="30" y="35" width="100" height="130" data-np-block="green" />
        <rect x="155" y="40" width="90" height="120" className="outline" />
        <rect x="270" y="35" width="100" height="130" data-np-block="green" />
      </>
    ),
  },
  "several-values": {
    shapes: (
      <>
        <rect x="190" y="30" width="180" height="26" />
        <rect x="190" y="68" width="180" height="26" data-np-block="pink" />
        <rect x="190" y="106" width="180" height="26" data-np-block="lime" />
      </>
    ),
  },
  "with-links": {
    wide: "on desktop",
    shapes: (
      <>
        <path d="M520 135V70l75-50 75 50v65z" data-np-block="blue" />
        <path d="M578 135V95h34v40z" />
        <path d="M670 95h70v12h-70z" />
        <circle cx="765" cy="101" r="30" data-np-block="pink" />
      </>
    ),
  },
  "a-recipe": {
    shapes: (
      <>
        <path d="M155 40h120l-16 110h-88z" data-np-block="lime" />
        <path d="M161 80h108l-10 70h-88z" data-np-block="green" />
        <circle cx="278" cy="48" r="32" data-np-block="yellow" />
      </>
    ),
  },
  "on-a-block": {
    wide: "on desktop",
    shapes: (
      <>
        <rect width="820" height="400" data-np-block="blue" />
        <path d="M600 0h170v120l-85-50-85 50z" className="paper" />
        <circle cx="500" cy="60" r="34" />
      </>
    ),
  },
};

function LargeFacts() {
  return (
    <ArtworkFacts style={{ maxWidth: "none" }}>
      <Fact name="Date">1893</Fact>
      <Fact name="Medium">Lithograph</Fact>
    </ArtworkFacts>
  );
}

const sample = (
  <ArtworkFacts style={{ width: "min(100% - 1.5rem, 18rem)", margin: "1rem auto" }}>
    <Fact name="Date">1893</Fact>
    <Fact name="Size">
      <a href="#sample">138 × 99 cm</a>
    </Fact>
  </ArtworkFacts>
);

export default function ArtworkFactsPage() {
  return <ComponentPage docs={docs} prints={prints} sample={sample} parts={{ LargeFacts }} />;
}
