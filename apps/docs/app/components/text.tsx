import docs from "docs-of:text";
import { Text } from "newsprint-ui";
import { ComponentPage } from "../component-page.tsx";
import type { Prints } from "../print.tsx";

const prints: Prints = {
  poster: {
    shapes: (
      <>
        <rect width="1200" height="600" data-np-block="blue" />
        <path d="M740 600a230 230 0 0 1 460 0z" data-np-block="teal" />
        <path d="M700 60h420v20H700zM700 110h420v20H700zM700 160h420v20H700zM700 210h250v20H700z" />
      </>
    ),
  },
  sizes: {
    wide: "on desktop",
    stacked: true,
    shapes: (
      <>
        <rect x="500" width="320" height="66" data-np-block="yellow" />
        <rect x="500" y="78" width="320" height="40" data-np-block="amber" />
        <rect x="500" y="130" width="320" height="22" data-np-block="orange" />
        <rect x="500" y="164" width="320" height="10" data-np-block="sand" />
      </>
    ),
  },
  soft: {
    shapes: (
      <>
        <circle cx="105" cy="120" r="80" />
        <circle cx="295" cy="120" r="80" data-np-block="stone" />
      </>
    ),
  },
  caption: {
    shapes: (
      <>
        <rect width="400" height="150" data-np-block="pink" />
        <circle cx="200" cy="40" r="10" />
      </>
    ),
  },
  "on-a-block": {
    wide: "on desktop",
    shapes: (
      <>
        <path d="M430 0h390v390A390 390 0 0 1 430 0z" data-np-block="lime" />
        <circle cx="730" cy="90" r="46" className="paper" />
      </>
    ),
  },
};

function LargeText() {
  return <Text size="large">You see a deep, slightly green blue.</Text>;
}

const sample = (
  <>
    <Text>A deep blue.</Text>
    <Text size="small" tone="soft">
      Berlin, about 1706
    </Text>
  </>
);

export default function TextPage() {
  return <ComponentPage docs={docs} prints={prints} sample={sample} parts={{ LargeText }} />;
}
