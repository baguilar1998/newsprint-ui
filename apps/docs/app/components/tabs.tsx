import docs from "docs-of:tabs";
import { Tab, TabList, TabPanel, Tabs } from "newsprint-ui";
import { ComponentPage } from "../component-page.tsx";
import type { Prints } from "../print.tsx";

const prints: Prints = {
  poster: {
    shapes: (
      <>
        <path d="M640 120V20h180v100h380v480H640z" data-np-block="green" />
        <path d="M640 260h190V160h180v100h190v340H640z" data-np-block="yellow" />
        <path d="M640 400h380V300h180v300H640z" data-np-block="orange" />
        <circle cx="730" cy="74" r="26" />
        <circle cx="920" cy="214" r="26" className="paper" />
        <circle cx="1110" cy="354" r="26" />
      </>
    ),
  },
  start: {
    stacked: true,
    shapes: (
      <>
        <path d="M150 70V30h100v40h110v110H40V70z" data-np-block="blue" />
        <path d="M40 180V90h100v30h220v60z" data-np-block="pink" />
        <circle cx="305" cy="150" r="14" />
      </>
    ),
  },
  "your-own-state": {
    stacked: true,
    shapes: (
      <>
        <path d="M60 24h136v92H60zM204 24h136v92H204z" data-np-block="sand" />
        <path d="M80 100a48 48 0 0 1 96 0z" data-np-block="teal" />
        <path d="M290 24h30v66l-15-14-15 14z" />
      </>
    ),
  },
  "many-tabs": {
    stacked: true,
    wide: "on desktop",
    shapes: (
      <>
        <rect x="40" y="16" width="70" height="98" data-np-block="orange" />
        <rect x="114" y="36" width="50" height="78" data-np-block="blue" />
        <rect x="168" y="24" width="90" height="90" data-np-block="yellow" />
        <rect x="262" y="46" width="40" height="68" />
        <rect x="460" y="28" width="80" height="86" data-np-block="pink" />
        <rect x="544" y="42" width="50" height="72" data-np-block="green" />
        <rect x="598" y="18" width="60" height="96" data-np-block="teal" />
        <path d="M672 114l28-86 40 13-24 73z" data-np-block="amber" />
        <path d="M40 114h740v8H40z" />
      </>
    ),
  },
  "only-the-chosen-panel": {
    stacked: true,
    shapes: (
      <>
        <path d="M40 200V80a45 45 0 0 1 90 0v120z" data-np-block="lime" />
        <path d="M160 195V80a40 40 0 0 1 80 0v115z" className="outline" />
        <path d="M275 195V80a40 40 0 0 1 80 0v115z" className="outline" />
        <circle cx="112" cy="130" r="6" />
      </>
    ),
  },
  disabled: {
    stacked: true,
    shapes: (
      <>
        <rect x="35" y="50" width="100" height="130" data-np-block="amber" />
        <rect x="150" y="50" width="100" height="130" data-np-block="stone" />
        <rect x="265" y="50" width="100" height="130" data-np-block="amber" />
        <path d="M35 180l100-130v130zM365 180L265 50v130z" data-np-block="orange" />
        <path d="M150 74h100v8H150zM150 98h100v8H150zM150 122h100v8H150zM150 146h100v8H150z" className="paper" />
      </>
    ),
  },
  "on-a-block": {
    stacked: true,
    wide: "on desktop",
    shapes: (
      <>
        <path d="M0 0h820v400H0z" data-np-block="yellow" />
        <rect x="300" y="50" width="220" height="70" />
        <path d="M250 80h50v10h-50zM520 80h50v10h-50z" />
        <path d="M250 80h10v80h-10zM560 80h10v80h-10z" />
        <path d="M640 40h180v90H640z" data-np-block="pink" />
      </>
    ),
  },
};

function LargeTabs() {
  return (
    <Tabs defaultValue="ink" style={{ maxWidth: 230 }}>
      <TabList label="A print">
        <Tab value="paper">Paper</Tab>
        <Tab value="ink">Ink</Tab>
      </TabList>
      <TabPanel value="paper">Made by hand.</TabPanel>
      <TabPanel value="ink">Prussian blue.</TabPanel>
    </Tabs>
  );
}

const sample = (
  <Tabs defaultValue="works">
    <TabList label="Ana Ferreira">
      <Tab value="works">Works</Tab>
      <Tab value="life">Life</Tab>
    </TabList>
    <TabPanel value="works">Forty prints.</TabPanel>
    <TabPanel value="life">Born in Porto.</TabPanel>
  </Tabs>
);

export default function TabsPage() {
  return <ComponentPage docs={docs} prints={prints} sample={sample} parts={{ LargeTabs }} />;
}
