import docs from "docs-of:site-footer";
import { SiteFooter } from "newsprint-ui";
import { useId } from "react";
import { ComponentPage } from "../component-page.tsx";
import type { Prints } from "../print.tsx";

const prints: Prints = {
  poster: {
    edge: true,
    shapes: (
      <>
        <circle cx="230" cy="130" r="80" data-np-block="yellow" />
        <path d="M410 210L790 50l380 160z" data-np-block="orange" />
        <path d="M440 210h700v34H440z" />
        <path
          d="M470 244h80v316h-80zM630 244h80v316h-80zM870 244h80v316h-80zM1030 244h80v316h-80z"
          data-np-block="pink"
        />
        <path d="M740 290h100v270H740z" />
        <path d="M80 390a90 90 0 0 1 180 0v170H80z" data-np-block="green" />
      </>
    ),
  },
  links: {
    edge: true,
    shapes: (
      <>
        <path d="M192 100h16v220h-16z" />
        <circle cx="200" cy="86" r="66" data-np-block="green" />
        <circle cx="336" cy="60" r="28" data-np-block="orange" />
      </>
    ),
  },
  note: {
    edge: true,
    wide: "on desktop",
    shapes: (
      <>
        <path d="M40 62h150v240H40zM350 62h150v240H350zM600 62h180v240H600z" data-np-block="sand" />
        <path d="M200 40h140v260H200zM510 34h80v260h-80z" data-np-block="pink" />
        <path d="M40 62l75-46 75 46zM350 62l75-46 75 46zM600 62l90-46 90 46z" />
      </>
    ),
  },
  "many-links": {
    edge: true,
    wide: "on desktop",
    shapes: (
      <>
        <path d="M0 0h820v400H0z" data-np-block="blue" />
        <path d="M0 0h205v200H0zM410 0h205v200H410zM205 200h205v200H205zM615 200h205v200H615z" data-np-block="teal" />
      </>
    ),
  },
  "only-links": {
    edge: true,
    shapes: (
      <>
        <path d="M0 0h400v400H0z" data-np-block="amber" />
        <circle cx="200" cy="236" r="140" className="paper" />
      </>
    ),
  },
  "current-page": {
    edge: true,
    shapes: (
      <>
        <path d="M30 36h100v84H30zM270 36h100v84H270z" data-np-block="lime" />
        <path d="M150 36h100v84H150z" data-np-block="orange" />
        <path d="M150 132h100v12H150z" />
      </>
    ),
  },
  "on-a-block": {
    edge: true,
    wide: "on desktop",
    shapes: (
      <>
        <path
          d="M30 90a63 63 0 0 1 126 0v260H30zM347 90a63 63 0 0 1 126 0v260H347zM664 90a63 63 0 0 1 126 0v260H664z"
          data-np-block="blue"
        />
        <path d="M188 90a63 63 0 0 1 126 0v260H188zM505 90a63 63 0 0 1 126 0v260H505z" />
      </>
    ),
  },
};

function LargeSiteFooter() {
  return (
    <SiteFooter name="Proof" label="Poster" note="Printed in Leeds since 1998.">
      <a href="#about">About</a>
      <a href="#terms">Terms</a>
      <a href="#privacy">Privacy</a>
    </SiteFooter>
  );
}

function Sample() {
  return (
    <SiteFooter name="Proof" label={`Theme ${useId()}`} note="Printed in Leeds since 1998.">
      <a href="#about" aria-current="page">
        About
      </a>
      <a href="#terms">Terms</a>
    </SiteFooter>
  );
}

export default function SiteFooterPage() {
  return <ComponentPage docs={docs} prints={prints} sample={<Sample />} parts={{ LargeSiteFooter }} />;
}
