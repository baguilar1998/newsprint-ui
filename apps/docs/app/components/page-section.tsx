import docs from "docs-of:page-section";
import { PageSection, Text } from "newsprint-ui";
import { ComponentPage } from "../component-page.tsx";
import type { Prints } from "../print.tsx";

const prints: Prints = {
  poster: {
    stacked: true,
    shapes: (
      <>
        <path d="M0 0h400v250H0z" data-np-block="teal" />
        <path d="M424 0h776v90H424z" data-np-block="orange" />
        <path d="M424 114h376v136H424z" data-np-block="pink" />
        <circle cx="1012" cy="182" r="68" />
      </>
    ),
  },
  beside: {
    stacked: true,
    wide: "full",
    shapes: (
      <>
        <rect x="-396" width="369" height="150" data-np-block="green" />
        <rect x="-3" width="799" height="60" data-np-block="sand" />
        <circle cx="42" cy="105" r="45" />
        <rect x="111" y="84" width="685" height="66" data-np-block="orange" />
      </>
    ),
  },
  above: {
    stacked: true,
    wide: "full",
    shapes: (
      <>
        <rect x="-396" width="1192" height="16" data-np-block="yellow" />
        <rect x="-396" y="28" width="280" height="32" data-np-block="blue" />
        <rect x="-92" y="28" width="150" height="32" />
        <rect x="82" y="28" width="714" height="32" data-np-block="pink" />
      </>
    ),
  },
  level: {
    stacked: true,
    shapes: (
      <>
        <rect x="24" y="24" width="352" height="48" data-np-block="orange" />
        <rect x="24" y="84" width="264" height="36" data-np-block="amber" />
        <rect x="24" y="132" width="176" height="24" />
      </>
    ),
  },
  "on-a-block": {
    stacked: true,
    edge: true,
    wide: "always",
    shapes: (
      <>
        <circle cx="530" cy="70" r="50" data-np-block="teal" />
        <path d="M620 20h170v100z" />
      </>
    ),
  },
};

function LargeSection() {
  return (
    <PageSection title="Shows">
      <Text>Paper Weather, until 28 February.</Text>
    </PageSection>
  );
}

const sample = (
  <PageSection title="Shows" style={{ paddingTop: 0 }}>
    <Text>Until 28 February.</Text>
  </PageSection>
);

export default function PageSectionPage() {
  return <ComponentPage docs={docs} prints={prints} sample={sample} parts={{ LargeSection }} />;
}
