import docs from "docs-of:button";
import { Button } from "newsprint-ui";
import { useState } from "react";
import { ComponentPage } from "../component-page.tsx";
import type { Prints } from "../print.tsx";

const prints: Prints = {
  poster: {
    shapes: (
      <>
        <rect x="700" width="500" height="600" data-np-block="yellow" />
        <circle cx="700" cy="250" r="210" data-np-block="orange" />
        <path d="M700 40a210 210 0 0 1 0 420z" />
        <path d="M1200 600H900a300 300 0 0 1 300-300z" data-np-block="blue" />
        <rect x="1000" y="90" width="110" height="110" data-np-block="pink" />
      </>
    ),
  },
  group: {
    wide: "on desktop",
    shapes: (
      <>
        <circle cx="690" cy="235" r="190" data-np-block="orange" />
        <circle cx="472" cy="78" r="46" data-np-block="sand" />
      </>
    ),
  },
  "hover-line": {
    shapes: (
      <>
        <rect width="400" height="190" data-np-block="pink" />
        <rect y="190" width="400" height="26" />
      </>
    ),
  },
  text: {
    wide: "on desktop",
    shapes: (
      <>
        <circle cx="660" cy="150" r="140" data-np-block="green" />
        <circle cx="430" cy="215" r="45" className="outline" />
      </>
    ),
  },
  selected: {
    shapes: (
      <>
        <rect x="35" y="45" width="150" height="150" className="outline" />
        <rect x="210" y="40" width="160" height="160" data-np-block="blue" />
      </>
    ),
  },
  loading: {
    shapes: (
      <>
        <rect width="400" height="235" data-np-block="teal" />
        <circle cx="70" cy="118" r="48" className="paper" />
        <path d="M200 70a48 48 0 0 1 0 96z" />
        <path d="M200 70a48 48 0 0 0 0 96z" className="paper" />
        <circle cx="330" cy="118" r="48" />
      </>
    ),
  },
  disabled: {
    shapes: (
      <>
        <rect x="190" width="210" height="400" data-np-block="sand" />
        <circle cx="222" cy="215" r="13" />
      </>
    ),
  },
  link: {
    shapes: (
      <>
        <path d="M0 30l130 95L0 220z" data-np-block="lime" />
        <path d="M135 30l130 95-130 95z" data-np-block="green" />
        <path d="M270 30l130 95-130 95z" />
      </>
    ),
  },
  "on-a-block": {
    wide: "on desktop",
    shapes: (
      <>
        <rect x="410" width="410" height="400" data-np-block="yellow" />
        <circle cx="620" cy="200" r="130" data-np-block="pink" />
      </>
    ),
  },
};

function LargeButton() {
  const [loading, setLoading] = useState(false);
  const subscribe = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };
  return (
    <Button variant="main" hover="line" loading={loading} loadingText="Thank you" onClick={subscribe}>
      Subscribe
    </Button>
  );
}

const sample = (
  <>
    <Button variant="main">Subscribe</Button>
    <Button>Save</Button>
  </>
);

export default function ButtonPage() {
  return <ComponentPage docs={docs} prints={prints} sample={sample} parts={{ LargeButton }} />;
}
