import docs from "docs-of:text-link";
import { Text, TextLink } from "newsprint-ui";
import { ComponentPage } from "../component-page.tsx";
import type { Prints } from "../print.tsx";

const prints: Prints = {
  poster: {
    shapes: (
      <>
        <circle cx="560" cy="170" r="130" data-np-block="blue" />
        <circle cx="1010" cy="280" r="180" data-np-block="orange" />
        <path d="M560 170L1010 280" className="outline" />
        <circle cx="560" cy="170" r="24" />
        <circle cx="1010" cy="280" r="24" />
      </>
    ),
  },
  "in-text": {
    shapes: (
      <>
        <path d="M30 30h340v24H30zM30 80h90v24H30zM300 80h70v24h-70zM30 130h230v24H30z" data-np-block="stone" />
        <rect x="136" y="80" width="148" height="24" data-np-block="blue" />
        <rect x="136" y="108" width="148" height="7" />
      </>
    ),
  },
  standalone: {
    shapes: (
      <>
        <path d="M400 0v400a200 200 0 0 1 0-400z" data-np-block="amber" />
        <circle cx="70" cy="70" r="16" />
      </>
    ),
  },
  "new-tab": {
    shapes: (
      <>
        <rect x="60" y="30" width="200" height="180" data-np-block="sand" />
        <rect x="150" y="70" width="200" height="180" data-np-block="yellow" />
        <path d="M350 70v64l-64-64z" />
      </>
    ),
  },
  "link-class": {
    shapes: (
      <>
        <path d="M40 200v-70a70 70 0 0 1 140 0v70z" data-np-block="green" />
        <path d="M220 200v-70a70 70 0 0 1 140 0v70z" data-np-block="pink" />
        <rect x="40" y="200" width="320" height="10" />
      </>
    ),
  },
  "on-a-block": {
    wide: "always",
    shapes: (
      <>
        <path d="M410 0h410v200H615z" data-np-block="lime" />
        <circle cx="560" cy="120" r="75" />
      </>
    ),
  },
};

function LargeLink() {
  return (
    <TextLink variant="standalone" href="#options">
      Follow me
    </TextLink>
  );
}

const sample = (
  <>
    <Text>
      By <TextLink href="#sample">Ito Mori</TextLink>
    </Text>
    <TextLink variant="standalone" href="#sample">
      All stories
    </TextLink>
  </>
);

export default function TextLinkPage() {
  return <ComponentPage docs={docs} prints={prints} sample={sample} parts={{ LargeLink }} />;
}
