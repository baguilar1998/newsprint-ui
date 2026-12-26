import docs from "docs-of:article-header";
import { ArticleHeader } from "newsprint-ui";
import { ComponentPage } from "../component-page.tsx";
import type { Prints } from "../print.tsx";

const prints: Prints = {
  poster: {
    shapes: (
      <>
        <rect width="1200" height="600" data-np-block="sand" />
        <circle cx="930" cy="190" r="130" data-np-block="orange" />
        <path d="M0 330l260-210 260 210z" />
        <path d="M172 191l88-71 88 71-44 24-44-20-44 20z" className="paper" />
        <path d="M0 330h1200v270H0z" data-np-block="teal" />
      </>
    ),
  },
  block: {
    wide: "always",
    shapes: (
      <>
        <rect width="820" height="400" data-np-block="sand" />
        <path d="M60 0h180v70a90 90 0 0 1-180 0z" data-np-block="teal" />
        <path d="M300 0h180v70a90 90 0 0 1-180 0z" />
        <path d="M540 0h180v70a90 90 0 0 1-180 0z" data-np-block="orange" />
      </>
    ),
  },
  label: {
    shapes: (
      <>
        <path d="M70 12l43 25v50l-43 25-43-25V37z" data-np-block="pink" />
        <path d="M156 12l43 25v50l-43 25-43-25V37z" />
        <path d="M242 12l43 25v50l-43 25-43-25V37z" data-np-block="orange" />
        <path d="M328 12l43 25v50l-43 25-43-25V37z" data-np-block="pink" />
      </>
    ),
  },
  "work-title": {
    shapes: (
      <>
        <rect width="400" height="150" data-np-block="blue" />
        <circle cx="90" cy="105" r="45" data-np-block="orange" />
        <circle cx="200" cy="105" r="45" data-np-block="green" />
        <circle cx="310" cy="105" r="45" data-np-block="orange" />
        <path d="M90 60a30 30 0 0 1 30-30 30 30 0 0 1-30 30z" />
        <path d="M200 60a30 30 0 0 1 30-30 30 30 0 0 1-30 30z" />
        <path d="M310 60a30 30 0 0 1 30-30 30 30 0 0 1-30 30z" />
      </>
    ),
  },
  details: {
    wide: "always",
    shapes: (
      <>
        <rect width="820" height="400" data-np-block="teal" />
        <path d="M330 24h200L430 124z" className="paper" />
        <path d="M424 110h12v90h-12z" className="paper" />
        <circle cx="526" cy="44" r="28" data-np-block="yellow" />
        <circle cx="700" cy="90" r="60" data-np-block="lime" />
        <path d="M700 30a60 60 0 0 1 0 120z" />
      </>
    ),
  },
  "long-title": {
    wide: "always",
    shapes: (
      <>
        <rect width="820" height="400" data-np-block="pink" />
        <path
          d="M24 24h110v90H24zM156 24h110v90H156zM420 24h110v90H420zM552 24h110v90H552zM684 24h110v90H684z"
          className="paper"
        />
        <rect x="288" y="24" width="110" height="90" />
        <circle cx="343" cy="69" r="26" data-np-block="yellow" />
      </>
    ),
  },
};

function LargeHeader() {
  return <ArticleHeader block="yellow" title="After the wave" summary="What Hokusai’s printers did next." />;
}

const sample = <ArticleHeader block="" title="Slow Looms" summary="Three weavers, one mill." />;

export default function ArticleHeaderPage() {
  return <ComponentPage docs={docs} prints={prints} sample={sample} parts={{ LargeHeader }} />;
}
