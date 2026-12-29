import docs from "docs-of:spinner";
import { Button, Spinner } from "newsprint-ui";
import { type CSSProperties, useState } from "react";
import { ComponentPage } from "../component-page.tsx";
import type { Prints } from "../print.tsx";

const mountains = "M0 180v-60l50-54 72 68 28-22v68z";
const waves = "M0 180v-32q25-24 50 0t50 0 50 0v32z";

const prints: Prints = {
  poster: {
    shapes: (
      <>
        <path d="M0 40h1200v5H0z" />
        <g transform="translate(560 45)">
          <rect width="150" height="180" data-np-block="yellow" />
          <circle cx="104" cy="50" r="28" className="paper" />
          <path d={mountains} data-np-block="stone" />
          <path d={waves} />
        </g>
        <g transform="translate(730 45)">
          <circle cx="75" cy="80" r="66" data-np-block="orange" />
          <path d="M0 126h150v54H0z" data-np-block="blue" />
          <path d="M66 38v70H22zM78 20v88h50zM16 118h118l-22 32H38z" />
        </g>
        <g transform="translate(900 45)">
          <rect width="150" height="180" data-np-block="pink" />
          <circle cx="46" cy="50" r="28" className="paper" />
          <path d={mountains} data-np-block="teal" transform="matrix(-1 0 0 1 150 0)" />
          <path d={waves} />
        </g>
        <g transform="translate(1070 45)">
          <rect width="150" height="180" data-np-block="green" />
          <circle cx="75" cy="60" r="34" />
          <path d={waves} data-np-block="lime" />
        </g>
      </>
    ),
  },
  line: {
    shapes: (
      <>
        <path d="M0 0h200a200 200 0 0 1-200 200z" data-np-block="pink" />
        <path d="M400 0a200 200 0 0 1-200 200V0z" />
        <circle cx="300" cy="260" r="34" data-np-block="yellow" />
      </>
    ),
  },
  print: {
    wide: "on desktop",
    shapes: (
      <>
        <rect x="400" y="16" width="400" height="184" data-np-block="yellow" />
        <circle cx="690" cy="78" r="38" className="paper" />
        <path d="M392 200V122l96-76 158 154z" data-np-block="stone" />
        <path d="M410 200v-36q49-40 98 0t98 0 98 0 98 0v36z" />
        <rect x="806" width="14" height="216" />
      </>
    ),
  },
  category: {
    shapes: (
      <>
        <rect width="128" height="150" data-np-block="blue" />
        <rect x="136" width="128" height="150" data-np-block="orange" />
        <rect x="272" width="128" height="150" data-np-block="green" />
        <circle cx="64" cy="75" r="36" className="paper" />
        <circle cx="200" cy="75" r="36" className="paper" />
        <circle cx="336" cy="75" r="36" />
      </>
    ),
  },
  picture: {
    wide: "on desktop",
    shapes: (
      <>
        <path d="M0 0h820v8H0z" />
        <path d="M430 8h130v126H430z" data-np-block="orange" />
        <path d="M600 8h190v95H600z" />
        <circle cx="495" cy="71" r="40" className="paper" />
        <path d="M615 103a80 80 0 0 1 160 0z" data-np-block="pink" />
      </>
    ),
  },
  "on-a-block": {
    stacked: true,
    wide: "full",
    edge: true,
    shapes: (
      <>
        <path d="M560 6h44a44 44 0 0 1-44 44z" data-np-block="blue" />
        <path d="M660 6a44 44 0 0 1-44 44V6z" />
        <path d="M716 6h44a44 44 0 0 1-44 44z" data-np-block="yellow" />
      </>
    ),
  },
};

const sizeOf = (size: string) => ({ "--np-spinner-size": size }) as CSSProperties;

const isOfSpinner = (animation: Animation) =>
  animation instanceof CSSAnimation && animation.animationName.startsWith("np-spinner");

function LargeSpinner() {
  const [playing, setPlaying] = useState(true);
  const toggle = () => {
    for (const animation of document.getAnimations().filter(isOfSpinner)) {
      if (playing) animation.pause();
      else animation.play();
    }
    setPlaying(!playing);
  };

  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "end", gap: "var(--np-space-6)", paddingTop: "8rem" }}>
      <Spinner variant="print" loadingText="Preparing your picture…" style={sizeOf("8rem")} />
      <Spinner loadingText="Searching the archive…" />
      <Button onClick={toggle}>{playing ? "Pause" : "Play"}</Button>
    </div>
  );
}

const sample = (
  <div style={{ display: "grid", justifyItems: "start", gap: "var(--np-space-6)" }}>
    <Spinner loadingText="Searching the archive…" />
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--np-space-6)" }}>
      <Spinner hideText style={sizeOf("6rem")} />
      <Spinner variant="print" hideText />
    </div>
  </div>
);

export default function SpinnerPage() {
  return <ComponentPage docs={docs} prints={prints} sample={sample} parts={{ LargeSpinner }} />;
}
