import docs from "docs-of:story-label";
import { StoryLabel, Text, TextLink } from "newsprint-ui";
import { ComponentPage } from "../component-page.tsx";
import type { Prints } from "../print.tsx";

const prints: Prints = {
  poster: {
    shapes: (
      <>
        <rect x="470" y="50" width="210" height="280" data-np-block="blue" />
        <rect x="720" y="130" width="280" height="200" data-np-block="orange" />
        <rect x="1040" y="90" width="110" height="240" data-np-block="green" />
        <circle cx="575" cy="190" r="60" />
        <path d="M720 330l140-140 140 140z" />
        <rect x="1080" y="90" width="30" height="240" />
      </>
    ),
  },
  basic: {
    shapes: (
      <>
        <rect x="120" y="40" width="220" height="220" data-np-block="blue" />
        <path d="M120 260c0-110 70-170 150-150-50 10-60 60-20 70 40 8 70-20 90-50v130z" />
      </>
    ),
  },
  "no-colour": {
    shapes: (
      <>
        <path d="M80 60h240v170H80z" className="outline" />
        <path d="M80 60l120 95L320 60" className="outline" />
      </>
    ),
  },
  link: {
    shapes: (
      <>
        <rect x="60" y="40" width="280" height="200" data-np-block="orange" />
        <rect x="150" y="80" width="100" height="160" className="paper" />
        <circle cx="230" cy="165" r="9" />
      </>
    ),
  },
  "in-a-line": {
    shapes: (
      <>
        <path d="M0 60h400v8H0z" />
        <rect x="40" y="68" width="90" height="170" data-np-block="pink" />
        <rect x="150" y="68" width="100" height="120" data-np-block="stone" />
        <rect x="270" y="68" width="90" height="150" data-np-block="stone" />
      </>
    ),
  },
  "every-colour": {
    wide: "on desktop",
    shapes: (
      <>
        <rect x="420" width="80" height="80" data-np-block="blue" />
        <rect x="500" width="80" height="80" data-np-block="pink" />
        <rect x="580" width="80" height="80" data-np-block="orange" />
        <rect x="660" width="80" height="80" data-np-block="stone" />
        <rect x="740" width="80" height="80" data-np-block="green" />
        <rect x="420" y="80" width="80" height="80" data-np-block="yellow" />
        <rect x="500" y="80" width="80" height="80" data-np-block="lime" />
        <rect x="580" y="80" width="80" height="80" data-np-block="sand" />
        <rect x="660" y="80" width="80" height="80" data-np-block="amber" />
        <rect x="740" y="80" width="80" height="80" data-np-block="teal" />
      </>
    ),
  },
  "your-own-colour": {
    shapes: (
      <>
        <path d="M130 60h140v30c60 30 60 130-20 160H150c-80-30-80-130-20-160z" fill="#d9a78b" />
        <rect x="130" y="48" width="140" height="14" />
      </>
    ),
  },
  "on-a-block": {
    wide: "on desktop",
    shapes: <path d="M640 0h180v400H640z" data-np-block="stone" />,
  },
};

function LargeLabel() {
  return (
    <Text size="base">
      <StoryLabel block="blue">Printmaking</StoryLabel>
    </Text>
  );
}

const sample = (
  <>
    <Text size="base">
      <StoryLabel block="green">Books</StoryLabel>, by Ines
    </Text>
    <StoryLabel block="orange">
      <TextLink variant="standalone" href="#sample">
        Painting
      </TextLink>
    </StoryLabel>
  </>
);

export default function StoryLabelPage() {
  return <ComponentPage docs={docs} prints={prints} sample={sample} parts={{ LargeLabel }} />;
}
