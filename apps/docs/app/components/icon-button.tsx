import docs from "docs-of:icon-button";
import { CheckIcon, CloseIcon, IconButton, SearchIcon } from "newsprint-ui";
import { useState } from "react";
import { ComponentPage } from "../component-page.tsx";
import type { Prints } from "../print.tsx";

const prints: Prints = {
  poster: {
    shapes: (
      <>
        <rect x="600" width="600" height="600" data-np-block="green" />
        <rect x="690" y="90" width="420" height="420" data-np-block="pink" />
        <rect x="780" y="180" width="240" height="240" className="paper" />
        <circle cx="900" cy="300" r="70" />
        <rect x="380" y="90" width="110" height="110" data-np-block="orange" />
      </>
    ),
  },
  share: {
    shapes: (
      <>
        <path d="M60 110h110v110H60z" data-np-block="teal" />
        <circle cx="205" cy="75" r="34" data-np-block="orange" />
        <circle cx="290" cy="45" r="22" data-np-block="yellow" />
        <circle cx="355" cy="28" r="12" />
      </>
    ),
  },
  main: {
    shapes: (
      <>
        <path d="M30 30h70v70H30zM120 30h70v70h-70zM30 120h70v70H30zM120 120h70v70h-70z" data-np-block="stone" />
        <rect x="210" y="30" width="190" height="190" data-np-block="orange" />
      </>
    ),
  },
  "no-fill": {
    shapes: (
      <>
        <rect x="70" y="35" width="260" height="170" className="outline" />
        <rect x="120" y="85" width="260" height="170" className="outline" />
        <circle cx="225" cy="145" r="34" data-np-block="blue" />
      </>
    ),
  },
  selected: {
    shapes: (
      <>
        <path d="M100 45l74 135H26z" className="outline" />
        <path d="M292 30l93 157H199z" data-np-block="lime" />
        <circle cx="292" cy="130" r="26" />
      </>
    ),
  },
  disabled: {
    shapes: (
      <>
        <path d="M110 190a90 90 0 0 1 180 0z" data-np-block="stone" />
        <rect y="190" width="400" height="10" />
      </>
    ),
  },
  "your-own-icon": {
    shapes: (
      <>
        <circle cx="85" cy="70" r="45" data-np-block="amber" />
        <circle cx="200" cy="70" r="45" data-np-block="amber" />
        <circle cx="315" cy="70" r="45" data-np-block="amber" />
        <circle cx="85" cy="185" r="45" data-np-block="amber" />
        <path d="M200 135l52 95H148z" />
        <circle cx="315" cy="185" r="45" data-np-block="amber" />
      </>
    ),
  },
};

function LargeIconButton() {
  const [visited, setVisited] = useState(false);
  return (
    <IconButton label="Visited" aria-pressed={visited} onClick={() => setVisited(!visited)}>
      <CheckIcon />
    </IconButton>
  );
}

const sample = (
  <div style={{ display: "flex", gap: "var(--np-space-2)" }}>
    <IconButton label="Search" variant="main">
      <SearchIcon />
    </IconButton>
    <IconButton label="Close">
      <CloseIcon />
    </IconButton>
  </div>
);

export default function IconButtonPage() {
  return <ComponentPage docs={docs} prints={prints} sample={sample} parts={{ LargeIconButton }} />;
}
