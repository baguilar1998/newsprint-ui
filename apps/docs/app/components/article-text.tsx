import docs from "docs-of:article-text";
import { ArticleText, Byline } from "newsprint-ui";
import { ComponentPage } from "../component-page.tsx";
import type { Prints } from "../print.tsx";

const prints: Prints = {
  poster: {
    shapes: (
      <>
        <path d="M400 0h800v250H400z" data-np-block="blue" />
        <path d="M400 250a150 150 0 0 1 300 0z" data-np-block="teal" />
        <path d="M640 250a190 190 0 0 1 380 0z" data-np-block="green" />
        <path d="M960 250a120 120 0 0 1 240 0z" data-np-block="lime" />
        <circle cx="1130" cy="56" r="32" />
      </>
    ),
  },
  words: {
    shapes: (
      <>
        <path d="M48 16h328v12H48zM48 38h280v12H48z" data-np-block="orange" />
        <path d="M340 38h12v12h-12z" />
      </>
    ),
  },
  aside: {
    wide: "on desktop",
    shapes: (
      <>
        <rect x="32" y="28" width="236" height="110" data-np-block="green" />
        <rect x="444" y="28" width="96" height="110" data-np-block="yellow" />
        <rect x="564" y="28" width="224" height="110" data-np-block="sand" />
      </>
    ),
  },
  "picture-and-quote": {
    wide: "on desktop",
    shapes: (
      <>
        <rect width="820" height="52" data-np-block="pink" />
        <rect x="32" y="16" width="20" height="20" />
      </>
    ),
  },
  break: {
    shapes: (
      <>
        <rect x="192" y="20" width="48" height="48" data-np-block="green" />
        <rect x="260" y="20" width="48" height="48" />
        <rect x="328" y="20" width="48" height="48" data-np-block="lime" />
      </>
    ),
  },
  "from-a-cms": {
    wide: "on desktop",
    shapes: (
      <>
        <rect x="420" width="400" height="150" data-np-block="teal" />
        <path d="M444 24h150v126H444z" className="paper" />
        <path d="M464 48h110v12H464zM464 74h110v12H464zM464 100h64v12h-64z" />
        <circle cx="720" cy="75" r="51" data-np-block="amber" />
      </>
    ),
  },
};

function LargeArticle() {
  return (
    <ArticleText aside={<Byline authors={<a href="#writer">Ines Calloway</a>} />}>
      <p>
        Look for long enough and you stop seeing water. You see <a href="#pigment">Prussian blue</a>, made by accident
        in Berlin.
      </p>
    </ArticleText>
  );
}

const sample = (
  <ArticleText>
    <h2>The wave</h2>
    <p>
      A deep <a href="#blue">blue</a>.
    </p>
  </ArticleText>
);

export default function ArticleTextPage() {
  return <ComponentPage docs={docs} prints={prints} sample={sample} parts={{ LargeArticle }} />;
}
