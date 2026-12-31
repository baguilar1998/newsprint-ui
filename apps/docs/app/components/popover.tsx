import docs from "docs-of:popover";
import { Button, Footnote, Popover, Text } from "newsprint-ui";
import { useId } from "react";
import { ComponentPage } from "../component-page.tsx";
import type { Prints } from "../print.tsx";

const prints: Prints = {
  poster: {
    shapes: (
      <>
        <rect width="1200" height="600" data-np-block="orange" />
        <rect x="560" width="640" height="600" data-np-block="blue" />
        <circle cx="880" cy="270" r="190" data-np-block="yellow" />
        <path d="M690 270a190 190 0 0 1 380 0z" />
        <path d="M780 270a100 100 0 0 1 200 0z" className="paper" />
      </>
    ),
  },
  share: {
    shapes: (
      <>
        <rect width="400" height="400" data-np-block="pink" />
        <path d="M200 30l90 100H110z" />
        <rect x="165" y="130" width="70" height="90" />
      </>
    ),
  },
  account: {
    wide: "on desktop",
    stacked: true,
    shapes: (
      <>
        <circle cx="620" cy="60" r="42" data-np-block="teal" />
        <path d="M540 192a80 80 0 0 1 160 0z" />
      </>
    ),
  },
  explain: {
    stacked: true,
    shapes: (
      <>
        <path d="M130 90a70 70 0 1 1 100 63v27h-60v-65h30a25 25 0 1 0-25-25z" data-np-block="green" />
      </>
    ),
  },
  footnote: {
    stacked: true,
    edge: true,
    shapes: (
      <>
        <rect x="150" y="26" width="76" height="66" data-np-block="blue" />
        <rect x="240" y="12" width="22" height="22" />
      </>
    ),
  },
  word: {
    shapes: (
      <>
        <path
          d="M0 110a50 50 0 0 1 100 0 50 50 0 0 1 100 0 50 50 0 0 1 100 0 50 50 0 0 1 100 0z"
          data-np-block="blue"
        />
        <circle cx="300" cy="30" r="22" data-np-block="orange" />
      </>
    ),
  },
  "on-a-block": {
    stacked: true,
    shapes: (
      <>
        <circle cx="200" cy="130" r="90" data-np-block="yellow" />
        <circle cx="200" cy="130" r="34" />
      </>
    ),
  },
  "other-language": {
    stacked: true,
    shapes: (
      <>
        <path d="M200 30l100 100-100 100-100-100z" data-np-block="sand" />
        <path d="M200 30v200l-100-100z" />
      </>
    ),
  },
};

function LargePopover() {
  return (
    <>
      <Button variant="main" popoverTarget="poster-label">
        What is it?
      </Button>
      <Popover id="poster-label" label="What is it?">
        <p>
          <strong>Half a sun over half the sea.</strong>
        </p>
        <p>Cut paper, 2026. The label stands beside the work, and goes when you have read it.</p>
      </Popover>
    </>
  );
}

const Sample = () => (
  <div style={{ display: "grid", gap: "var(--np-space-4)" }}>
    <Text>
      A blue made in Berlin<Footnote number={1}>Bartoll, 2008.</Footnote>, for{" "}
      <Footnote word="ukiyo-e">Pictures of the floating world.</Footnote>.
    </Text>
    <Popover id={useId()} label="Share" style={{ position: "static", display: "block", margin: 0 }}>
      <ul>
        <li>
          <button type="button">Copy the link</button>
        </li>
        <li>
          <a href="#light-and-dark">Email</a>
        </li>
      </ul>
    </Popover>
  </div>
);

export default function PopoverPage() {
  return <ComponentPage docs={docs} prints={prints} sample={<Sample />} parts={{ LargePopover }} />;
}
