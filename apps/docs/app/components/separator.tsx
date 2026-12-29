import docs from "docs-of:separator";
import { Separator, Text } from "newsprint-ui";
import { ComponentPage } from "../component-page.tsx";
import type { Prints } from "../print.tsx";

const prints: Prints = {
  poster: {
    stacked: true,
    shapes: (
      <>
        <path d="M0 0h1200v24H0zM0 48h1200v8H0z" />
        <path d="M560 56h640v300H560z" data-np-block="blue" />
        <circle cx="880" cy="180" r="84" data-np-block="yellow" />
        <path d="M560 356a150 150 0 0 1 300 0z" data-np-block="orange" />
        <path d="M900 356a150 150 0 0 1 300 0z" />
      </>
    ),
  },
  line: {
    stacked: true,
    shapes: (
      <>
        <path d="M200 0h200v90H200z" data-np-block="teal" />
        <path d="M200 110h200v90H200z" data-np-block="sand" />
        <rect x="200" y="96" width="200" height="8" />
      </>
    ),
  },
  squares: {
    stacked: true,
    shapes: (
      <>
        <rect x="40" y="36" width="80" height="80" data-np-block="green" />
        <rect x="160" y="36" width="80" height="80" />
        <rect x="280" y="36" width="80" height="80" data-np-block="lime" />
      </>
    ),
  },
  double: {
    stacked: true,
    shapes: (
      <>
        <rect width="400" height="30" />
        <rect y="60" width="400" height="10" />
        <path d="M230 70h170v110H230z" data-np-block="pink" />
        <path d="M230 70h170l-85 66z" />
      </>
    ),
  },
  details: {
    shapes: (
      <>
        <rect width="190" height="250" data-np-block="orange" />
        <rect x="196" width="8" height="250" />
        <rect x="210" width="190" height="250" data-np-block="stone" />
        <circle cx="305" cy="125" r="60" />
        <path d="M301 84h8v45h-8z" className="paper" />
      </>
    ),
  },
  actions: {
    shapes: (
      <>
        <circle cx="70" cy="110" r="50" data-np-block="yellow" />
        <circle cx="185" cy="110" r="50" data-np-block="amber" />
        <rect x="256" y="50" width="8" height="120" />
        <circle cx="335" cy="110" r="50" />
      </>
    ),
  },
  "on-a-block": {
    stacked: true,
    edge: true,
    shapes: (
      <>
        <path d="M80 200a120 120 0 0 1 240 0z" data-np-block="blue" />
        <rect y="200" width="400" height="8" />
        <circle cx="330" cy="60" r="34" />
      </>
    ),
  },
};

function LargeSeparators() {
  return (
    <div style={{ display: "grid", gap: "var(--np-space-4)" }}>
      <Separator variant="double" />
      <Separator variant="squares" />
      <Separator />
    </div>
  );
}

const sample = (
  <div style={{ display: "grid", gap: "var(--np-space-4)", width: "14rem", maxWidth: "90%", marginInline: "auto" }}>
    <Separator variant="double" />
    <Text size="base" style={{ display: "flex", gap: "var(--np-space-3)" }}>
      <span>Letters</span>
      <Separator orientation="vertical" aria-hidden />
      <span>12 replies</span>
    </Text>
    <Separator />
    <Text>The last ferry left.</Text>
    <Separator variant="squares" />
  </div>
);

export default function SeparatorPage() {
  return <ComponentPage docs={docs} prints={prints} sample={sample} parts={{ LargeSeparators }} />;
}
