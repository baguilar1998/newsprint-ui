import docs from "docs-of:byline";
import { Byline } from "newsprint-ui";
import { ComponentPage } from "../component-page.tsx";
import type { Prints } from "../print.tsx";

const prints: Prints = {
  poster: {
    stacked: true,
    shapes: (
      <>
        <rect x="640" width="560" height="350" data-np-block="sand" />
        <circle cx="900" cy="122" r="76" />
        <path d="M750 350a150 135 0 0 1 300 0z" data-np-block="orange" />
        <path d="M900 215l32 45-32 90-32-90z" className="paper" />
        <rect x="1120" y="45" width="24" height="200" data-np-block="yellow" />
        <path d="M1120 245h24l-12 34z" />
      </>
    ),
  },
  basic: {
    stacked: true,
    shapes: (
      <>
        <path d="M0 0h400v210H0z" data-np-block="pink" />
        <circle cx="200" cy="95" r="52" />
        <path d="M95 210a105 60 0 0 1 210 0z" className="paper" />
      </>
    ),
  },
  "several-authors": {
    stacked: true,
    shapes: (
      <>
        <circle cx="75" cy="80" r="42" data-np-block="orange" />
        <path d="M10 210a65 75 0 0 1 130 0z" data-np-block="orange" />
        <circle cx="200" cy="80" r="42" />
        <path d="M135 210a65 75 0 0 1 130 0z" />
        <circle cx="325" cy="80" r="42" data-np-block="teal" />
        <path d="M260 210a65 75 0 0 1 130 0z" data-np-block="teal" />
      </>
    ),
  },
  "with-links": {
    stacked: true,
    shapes: (
      <>
        <rect x="30" y="40" width="150" height="160" data-np-block="green" />
        <rect x="220" y="40" width="150" height="160" data-np-block="yellow" />
        <circle cx="105" cy="120" r="34" />
        <circle cx="295" cy="120" r="34" />
        <rect x="105" y="115" width="190" height="10" />
      </>
    ),
  },
  "with-avatars": {
    stacked: true,
    shapes: (
      <>
        <rect x="20" y="25" width="110" height="140" data-np-block="yellow" />
        <rect x="145" y="25" width="110" height="140" data-np-block="blue" />
        <rect x="270" y="25" width="110" height="140" data-np-block="pink" />
        <circle cx="75" cy="82" r="30" />
        <path d="M30 165a45 48 0 0 1 90 0z" />
        <circle cx="200" cy="82" r="30" className="paper" />
        <path d="M155 165a45 48 0 0 1 90 0z" className="paper" />
        <circle cx="325" cy="82" r="30" />
        <path d="M280 165a45 48 0 0 1 90 0z" />
      </>
    ),
  },
  "with-more-lines": {
    stacked: true,
    shapes: (
      <>
        <rect width="400" height="165" data-np-block="blue" />
        <rect x="110" y="25" width="180" height="140" className="paper" />
        <rect x="130" y="45" width="140" height="14" />
        <rect x="130" y="73" width="105" height="14" data-np-block="stone" />
        <rect x="130" y="101" width="120" height="14" data-np-block="stone" />
        <rect x="130" y="129" width="36" height="36" data-np-block="pink" />
        <rect x="176" y="129" width="36" height="36" data-np-block="orange" />
      </>
    ),
  },
  "other-language": {
    stacked: true,
    shapes: (
      <>
        <path d="M35 35h200v120H120l-45 45v-45H35z" data-np-block="lime" />
        <path d="M255 75h110v120h-15v35l-35-35h-60z" />
      </>
    ),
  },
  "on-a-block": {
    stacked: true,
    shapes: (
      <>
        <path d="M0 170L200 20l200 150v230H0z" data-np-block="yellow" />
        <circle cx="200" cy="110" r="36" />
      </>
    ),
  },
};

function LargeByline() {
  return (
    <Byline
      authors={[
        "Ines Calloway",
        <a key="marc" href="#options">
          Marc Oyelaran
        </a>,
      ]}
      date="18 December 2026"
      style={{ maxWidth: 200 }}
    />
  );
}

const sample = <Byline authors={<a href="#sample">Ines Calloway</a>} date="18 December 2026" />;

export default function BylinePage() {
  return <ComponentPage docs={docs} prints={prints} sample={sample} parts={{ LargeByline }} />;
}
