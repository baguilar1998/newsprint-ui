import docs from "docs-of:artwork-label";
import { ArtworkLabel } from "newsprint-ui";
import { ComponentPage } from "../component-page.tsx";
import type { Prints } from "../print.tsx";

const prints: Prints = {
  poster: {
    shapes: (
      <>
        <path d="M130 60h60l99 238H39zM500 60h60l119 238H381z" data-np-block="yellow" />
        <path d="M900 60h60l119 238H781z" data-np-block="amber" />
        <path d="M0 24h1200v12H0zM125 36h70v44h-70zM495 36h70v44h-70zM895 36h70v44h-70z" />
        <circle cx="1100" cy="130" r="50" data-np-block="pink" />
      </>
    ),
  },
  picture: {
    wide: "always",
    shapes: (
      <>
        <rect width="820" height="400" data-np-block="sand" />
        <rect y="350" width="820" height="50" />
      </>
    ),
  },
  "no-picture": {
    wide: "on desktop",
    shapes: (
      <>
        <rect x="560" width="260" height="400" data-np-block="blue" />
        <rect x="605" y="24" width="170" height="74" className="outline" />
        <circle cx="70" cy="75" r="36" data-np-block="orange" />
      </>
    ),
  },
  "unknown-artist": {
    shapes: (
      <>
        <path
          d="M348 10l52 30v60l-52 30-52-30v-60zM36 10l52 30v60l-52 30-52-30v-60zM192 100l52 30v60l-52 30-52-30v-60zM36 190l52 30v60l-52 30-52-30v-60zM348 190l52 30v60l-52 30-52-30v-60z"
          data-np-block="pink"
        />
        <path d="M244 10l52 30v60l-52 30-52-30v-60zM400 100l52 30v60l-52 30-52-30v-60zM88 100l52 30v60l-52 30-52-30v-60zM244 190l52 30v60l-52 30-52-30v-60z" />
        <path
          d="M140 10l52 30v60l-52 30-52-30v-60zM296 100l52 30v60l-52 30-52-30v-60zM140 190l52 30v60l-52 30-52-30v-60z"
          data-np-block="teal"
        />
      </>
    ),
  },
  "another-language": {
    shapes: (
      <>
        <circle cx="140" cy="150" r="110" data-np-block="green" />
        <circle cx="260" cy="150" r="110" data-np-block="orange" />
        <path d="M200 58a110 110 0 0 1 0 184 110 110 0 0 1 0-184z" />
      </>
    ),
  },
  actions: {
    shapes: (
      <>
        <path d="M76 90h8v280h-8zM196 60h8v310h-8zM316 100h8v270h-8z" />
        <circle cx="80" cy="85" r="45" data-np-block="yellow" />
        <circle cx="200" cy="60" r="50" data-np-block="pink" />
        <circle cx="320" cy="95" r="45" data-np-block="blue" />
      </>
    ),
  },
  "picture-link": {
    wide: "always",
    shapes: (
      <>
        <rect width="820" height="400" data-np-block="lime" />
        <circle cx="820" r="260" data-np-block="green" />
        <circle cx="820" r="130" />
      </>
    ),
  },
};

function LargeLabel() {
  return (
    <ArtworkLabel
      level={2}
      title="Tide table"
      artist="Ruth Abara"
      picture={
        <svg role="img" aria-label="A dark wave under a pink moon." width="660" height="240" viewBox="0 0 660 240">
          <path fill="#a2d3c9" d="M0 0h660v240H0z" />
          <circle fill="#f6b3c4" cx="500" cy="75" r="45" />
          <path fill="#171717" d="M0 240v-55a165 165 0 0 1 330 0 165 165 0 0 0 330 0v55z" />
        </svg>
      }
    />
  );
}

const sample = (
  <ArtworkLabel
    level={3}
    title="Two hills"
    artist="Marc Oyelaran"
    artistDetails="Born 1991"
    picture={
      <svg role="img" aria-label="An orange and a black hill." width="260" height="130" viewBox="0 0 260 130">
        <path fill="#a9c8f7" d="M0 0h260v130H0z" />
        <path fill="#f3a36d" d="M20 130a65 65 0 0 1 130 0z" />
        <path fill="#171717" d="M110 130a65 65 0 0 1 130 0z" />
      </svg>
    }
  />
);

export default function ArtworkLabelPage() {
  return <ComponentPage docs={docs} prints={prints} sample={sample} parts={{ LargeLabel }} />;
}
