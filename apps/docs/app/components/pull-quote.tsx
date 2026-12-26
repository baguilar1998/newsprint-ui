import docs from "docs-of:pull-quote";
import { PullQuote } from "newsprint-ui";
import { ComponentPage } from "../component-page.tsx";
import type { Prints } from "../print.tsx";

const prints: Prints = {
  poster: {
    edge: true,
    shapes: (
      <>
        <rect width="1200" height="600" data-np-block="sand" />
        <circle cx="940" cy="150" r="110" data-np-block="yellow" />
        <path d="M-200 600L330 70l530 530z" />
        <path d="M330 70l80 80-50 30-30-20-30 20-50-30z" className="paper" />
        <circle cx="660" cy="400" r="180" data-np-block="teal" />
        <circle cx="1020" cy="400" r="180" data-np-block="orange" />
      </>
    ),
  },
  basic: {
    edge: true,
    wide: "always",
    shapes: (
      <>
        <rect width="820" height="400" data-np-block="stone" />
        <circle cx="690" cy="60" r="110" data-np-block="blue" />
        <path d="M0 0h260a130 130 0 0 1-260 0z" />
      </>
    ),
  },
  block: {
    edge: true,
    shapes: (
      <>
        <path d="M100-40l87 50v100l-87 50-87-50V10z" data-np-block="orange" />
        <path d="M300-40l87 50v100l-87 50-87-50V10z" />
        <circle cx="300" cy="50" r="28" className="paper" />
      </>
    ),
  },
  source: {
    edge: true,
    shapes: (
      <>
        <rect width="400" height="400" data-np-block="lime" />
        <circle cx="120" cy="50" r="34" />
        <circle cx="280" cy="50" r="34" />
        <circle cx="120" cy="50" r="12" className="paper" />
        <circle cx="280" cy="50" r="12" className="paper" />
      </>
    ),
  },
  long: {
    edge: true,
    wide: "always",
    shapes: (
      <>
        <rect width="820" height="400" data-np-block="sand" />
        <path d="M60 200V95a75 75 0 0 1 150 0v105h-45V95a30 30 0 0 0-60 0v105z" />
        <path d="M610 200V95a75 75 0 0 1 150 0v105h-45V95a30 30 0 0 0-60 0v105z" className="paper" />
      </>
    ),
  },
  repeated: {
    edge: true,
    wide: "always",
    shapes: (
      <>
        <rect width="820" height="400" data-np-block="teal" />
        <circle cx="250" cy="110" r="160" data-np-block="yellow" />
        <circle cx="600" cy="110" r="160" data-np-block="yellow" />
      </>
    ),
  },
};

function LargePullQuote() {
  return <PullQuote block="blue">The blue came from Berlin.</PullQuote>;
}

const sample = <PullQuote source="Ruth Abara">Slow down.</PullQuote>;

export default function PullQuotePage() {
  return <ComponentPage docs={docs} prints={prints} sample={sample} parts={{ LargePullQuote }} />;
}
