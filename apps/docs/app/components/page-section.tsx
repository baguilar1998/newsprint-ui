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
    wide: "always",
    shapes: (
      <>
        <rect x="32" y="28" width="236" height="90" data-np-block="green" />
        <rect x="292" y="28" width="496" height="90" data-np-block="sand" />
      </>
    ),
  },
  above: {
    stacked: true,
    wide: "always",
    shapes: (
      <>
        <rect x="32" y="20" width="756" height="24" data-np-block="yellow" />
        <rect x="32" y="60" width="180" height="70" data-np-block="blue" />
        <rect x="236" y="60" width="96" height="70" />
        <rect x="356" y="60" width="432" height="70" data-np-block="pink" />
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
    shapes: (
      <>
        <circle cx="110" cy="80" r="50" data-np-block="teal" />
        <path d="M200 30h170v100z" />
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
