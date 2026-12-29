import docs from "docs-of:card";
import { Button, Card } from "newsprint-ui";
import { ComponentPage } from "../component-page.tsx";
import type { Prints } from "../print.tsx";

const prints: Prints = {
  poster: {
    shapes: (
      <>
        <rect width="1200" height="600" data-np-block="blue" />
        <path d="M0 0h380v300z" data-np-block="orange" />
        <circle cx="250" cy="400" r="150" />
        <path d="M250 250a150 150 0 0 1 0 300z" className="paper" />
        <path d="M560 0h200v300H560z" />
        <circle cx="660" cy="190" r="70" data-np-block="pink" />
        <path d="M900 0h300v300a300 300 0 0 1-300-300z" data-np-block="yellow" />
        <circle cx="1120" cy="80" r="44" className="paper" />
      </>
    ),
  },
  ticket: {
    shapes: (
      <>
        <path d="M0 0h400v170H0z" data-np-block="pink" />
        <path d="M0 0h200L0 170z" />
        <circle cx="300" cy="70" r="48" className="paper" />
      </>
    ),
  },
  event: {
    shapes: (
      <>
        <rect width="400" height="400" data-np-block="orange" />
        <path d="M0 400V190l55 210z" />
        <circle cx="26" cy="60" r="60" className="paper" />
      </>
    ),
  },
  author: {
    wide: "always",
    stacked: true,
    shapes: (
      <>
        <rect width="820" height="400" data-np-block="pink" />
        <circle cx="690" cy="0" r="120" />
        <path d="M0 0h300L0 200z" data-np-block="blue" />
      </>
    ),
  },
  book: {
    shapes: (
      <>
        <path d="M0 0h400v230H0z" data-np-block="green" />
        <path d="M40 0h60v120H40zM112 0h34v120h-34z" />
        <path d="M158 0h50v120h-50z" data-np-block="yellow" />
        <path d="M222 0h40l24 120h-40z" className="paper" />
      </>
    ),
  },
  "sign-up": {
    stacked: true,
    shapes: (
      <>
        <rect width="400" height="400" data-np-block="teal" />
        <path d="M130 0h140v44l-70 40-70-40z" className="paper" />
        <path d="M130 0h140l-70 40z" />
      </>
    ),
  },
  row: {
    stacked: true,
    wide: "full",
    shapes: (
      <>
        <rect x="560" y="6" width="76" height="36" data-np-block="yellow" />
        <rect x="652" y="6" width="76" height="36" />
        <rect x="744" y="6" width="76" height="36" data-np-block="green" />
      </>
    ),
  },
};

const picture = (
  <img
    src={`data:image/svg+xml,${encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="260" viewBox="0 0 600 260" preserveAspectRatio="xMidYMid slice"><path fill="#f6b3c4" d="M0 0h600v260H0z"/><path fill="#171717" d="M60 260V110a80 80 0 0 1 160 0v150z"/><path fill="#fff" d="M100 260V120a40 40 0 0 1 80 0v140z"/><path fill="#a3d7b1" d="M260 90h130v170H260z"/><path fill="#f6d55c" d="M260 90h130l-65-60z"/><circle cx="490" cy="170" r="70" fill="#f3a36d"/><path fill="#171717" d="M420 240h140v20H420z"/></svg>`,
    )}`}
    width={600}
    height={260}
    alt=""
  />
);

function LargeCard() {
  return (
    <Card
      title={<a href="#options">A night in the museum</a>}
      details="Friday 23 January"
      picture={picture}
      actions={<Button>Book a bed</Button>}
    />
  );
}

const sample = (
  <Card
    title="Friend"
    details="£48 a year"
    actions={<Button>Join</Button>}
    style={{ width: "14rem", maxWidth: "90%", marginInline: "auto" }}
  />
);

export default function CardPage() {
  return <ComponentPage docs={docs} prints={prints} sample={sample} parts={{ LargeCard }} />;
}
