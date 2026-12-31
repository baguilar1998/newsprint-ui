import docs from "docs-of:story-grid";
import { StoryGrid, StoryTeaser } from "newsprint-ui";
import { ComponentPage } from "../component-page.tsx";
import type { Prints } from "../print.tsx";

const prints: Prints = {
  poster: {
    stacked: true,
    shapes: (
      <>
        <rect width="1200" height="10" />
        <path d="M150 10h6v50h-6zM420 10h6v50h-6zM760 10h6v50h-6zM1050 10h6v50h-6z" />
        <rect x="32" y="50" width="242" height="190" data-np-block="yellow" />
        <rect x="298" y="50" width="250" height="190" data-np-block="blue" />
        <rect x="572" y="50" width="388" height="190" data-np-block="pink" />
        <rect x="984" y="50" width="138" height="190" data-np-block="green" />
        <circle cx="766" cy="145" r="60" data-np-block="orange" />
        <path d="M32 240l121-120 121 120z" />
        <path d="M984 50h138v95z" />
        <circle cx="423" cy="145" r="60" className="paper" />
      </>
    ),
  },
  pictures: {
    stacked: true,
    wide: "full",
    shapes: (
      <>
        <rect x="-420" width="1240" height="5" />
        <rect x="540" y="5" width="60" height="38" data-np-block="yellow" />
        <rect x="615" y="5" width="95" height="38" data-np-block="blue" />
        <rect x="725" y="5" width="60" height="38" />
        <circle cx="755" cy="24" r="11" data-np-block="orange" />
      </>
    ),
  },
  many: {
    stacked: true,
    wide: "full",
    shapes: (
      <>
        <path d="M490 12h28v28h-28zM548 12h40v28h-40zM638 12h28v28h-28zM728 12h40v28h-40z" data-np-block="orange" />
        <path d="M524 12h18v28h-18zM672 12h50v28h-50zM774 12h46v28h-46z" data-np-block="teal" />
        <path d="M594 12h38v28h-38z" />
      </>
    ),
  },
  "without-pictures": {
    stacked: true,
    wide: "full",
    shapes: (
      <>
        <rect x="560" y="8" width="70" height="34" data-np-block="green" />
        <rect x="645" y="13" width="60" height="24" className="outline" />
        <rect x="720" y="8" width="100" height="34" data-np-block="green" />
      </>
    ),
  },
  list: {
    stacked: true,
    wide: "full",
    shapes: (
      <>
        <path d="M500 0h64v40h-64z" data-np-block="teal" />
        <path d="M564 0h64v26h-64z" data-np-block="sand" />
        <path d="M628 0h64v48h-64z" />
        <path d="M692 0h64v32h-64z" data-np-block="yellow" />
        <path d="M756 0h64v44h-64z" data-np-block="pink" />
      </>
    ),
  },
  "three-in-a-list": {
    stacked: true,
    wide: "full",
    shapes: (
      <>
        <path d="M604 42a32 32 0 0 1 64 0z" data-np-block="pink" />
        <path d="M676 42a32 32 0 0 1 64 0z" data-np-block="amber" />
        <path d="M748 42a32 32 0 0 1 64 0z" data-np-block="blue" />
        <path d="M596 42h224v6H596z" />
      </>
    ),
  },
};

const stories = ["A crooked stair", "The number under a print", "Letters to the editor"];

function LargeStoryGrid() {
  return (
    <StoryGrid layout="list">
      {stories.map((title) => (
        <StoryTeaser key={title} variant="list" title={<a href="#options">{title}</a>} />
      ))}
    </StoryGrid>
  );
}

const sample = (
  <StoryGrid
    layout="list"
    style={{ gridTemplateColumns: "minmax(0, 1fr)", width: "14rem", maxWidth: "90%", marginInline: "auto" }}
  >
    <StoryTeaser variant="list" title={<a href="#sample">Slow Looms</a>} details="Norrköping" />
    <StoryTeaser variant="list" title={<a href="#sample">Paper</a>} details="Bristol" />
  </StoryGrid>
);

export default function StoryGridPage() {
  return <ComponentPage docs={docs} prints={prints} sample={sample} parts={{ LargeStoryGrid }} />;
}
