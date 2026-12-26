import docs from "docs-of:accordion";
import { Accordion, AccordionItem } from "newsprint-ui";
import { ComponentPage } from "../component-page.tsx";
import type { Prints } from "../print.tsx";

const prints: Prints = {
  poster: {
    stacked: true,
    shapes: (
      <>
        <path d="M0 0h150v240H0zM300 0h150v180H300zM600 0h150v140H600zM900 0h150v180H900z" data-np-block="orange" />
        <path d="M150 0h150v210H150zM450 0h150v155H450zM750 0h150v155H750zM1050 0h150v240h-150z" data-np-block="pink" />
        <circle cx="675" cy="245" r="62" data-np-block="yellow" />
      </>
    ),
  },
  several: {
    stacked: true,
    shapes: (
      <>
        <rect width="400" height="160" data-np-block="blue" />
        <path d="M60 30h60v100H60zM170 30h60v100h-60zM280 30h60v100h-60z" />
        <path d="M30 30h30v100H30zM120 30h30v100h-30zM250 30h30v100h-30zM340 30h30v100h-30z" className="paper" />
        <path d="M170 30h29v100h-29zM201 30h29v100h-29z" className="paper" />
      </>
    ),
  },
  "one-at-a-time": {
    stacked: true,
    wide: "on desktop",
    shapes: (
      <>
        <path
          d="M66 54V22h52v32zM162 54V22h52v32zM258 54V22h52v32zM354 54V22h52v32zM450 54V22h52v32zM642 54V22h52v32zM738 54V22h52v32z"
          data-np-block="sand"
        />
        <path d="M546 54V4h52v50z" data-np-block="pink" />
      </>
    ),
  },
  alone: {
    stacked: true,
    shapes: (
      <>
        <path d="M30 40a100 100 0 0 1 0 200z" data-np-block="orange" />
        <path d="M370 40a100 100 0 0 0 0 200z" data-np-block="teal" />
        <circle cx="200" cy="140" r="16" />
      </>
    ),
  },
  "open-at-the-start": {
    stacked: true,
    shapes: (
      <>
        <circle cx="70" cy="62" r="46" data-np-block="green" />
        <path d="M150 62a62 62 0 0 1 124 0z" data-np-block="lime" transform="translate(0 30)" />
        <path d="M208 84V46a38 38 0 0 0-38 38zM216 84V46a38 38 0 0 1 38 38z" className="paper" />
        <path d="M310 24h70l-35 40zM342 60h6v42h-6zM325 98h40v8h-40z" />
      </>
    ),
  },
  "your-own-state": {
    stacked: true,
    shapes: (
      <>
        <rect x="60" y="150" width="280" height="50" data-np-block="stone" />
        <path d="M192 156l84-92 14 13-78 86z" />
        <circle cx="288" cy="62" r="36" data-np-block="amber" />
      </>
    ),
  },
  "link-to-a-part": {
    stacked: true,
    shapes: (
      <>
        <path d="M0 112L300 42h100v70z" data-np-block="teal" />
        <circle cx="140" cy="46" r="26" className="outline" />
        <rect x="336" y="0" width="40" height="42" />
      </>
    ),
  },
  "on-a-block": {
    stacked: true,
    wide: "on desktop",
    shapes: (
      <>
        <path d="M480 0h340v400H480z" data-np-block="yellow" />
        <circle cx="690" cy="76" r="50" data-np-block="pink" />
        <path d="M600 160h180v14H600zM600 200h180v14H600zM600 240h180v14H600zM600 280h110v14H600z" />
      </>
    ),
  },
};

function LargeAccordion() {
  return (
    <AccordionItem title="Tonight" style={{ maxWidth: 420 }}>
      The curtain goes up at eight.
    </AccordionItem>
  );
}

const sample = (
  <Accordion style={{ width: "7.5rem", marginInline: "auto" }}>
    <AccordionItem title="Hours" open>
      10 to 18.
    </AccordionItem>
    <AccordionItem title="Shop">Free on Sundays.</AccordionItem>
  </Accordion>
);

export default function AccordionPage() {
  return <ComponentPage docs={docs} prints={prints} sample={sample} parts={{ LargeAccordion }} />;
}
