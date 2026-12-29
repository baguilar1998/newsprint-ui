import docs from "docs-of:drawer";
import { Button, Drawer, Text } from "newsprint-ui";
import { useId, useRef } from "react";
import { ComponentPage } from "../component-page.tsx";
import type { Prints } from "../print.tsx";

const prints: Prints = {
  poster: {
    shapes: (
      <>
        <rect width="1200" height="600" data-np-block="green" />
        <circle cx="620" cy="300" r="190" data-np-block="yellow" />
        <path d="M430 300a190 190 0 0 0 380 0z" />
        <rect x="780" width="420" height="600" className="paper" />
        <rect x="840" y="80" width="200" height="40" />
        <path
          d="M840 190h260v22H840zM840 260h200v22H840zM840 330h280v22H840zM840 400h160v22H840z"
          data-np-block="pink"
        />
      </>
    ),
  },
  menu: {
    wide: "on desktop",
    stacked: true,
    shapes: (
      <>
        <rect x="470" width="350" height="400" data-np-block="pink" />
        <path d="M530 60h230v20H530zM530 130h230v20H530zM530 200h230v20H530z" />
      </>
    ),
  },
  filters: {
    shapes: (
      <>
        <path d="M70 0h30v250H70zM185 0h30v250h-30zM300 0h30v250h-30z" data-np-block="blue" />
        <circle cx="85" cy="150" r="38" />
        <circle cx="200" cy="70" r="38" data-np-block="orange" />
        <circle cx="315" cy="190" r="38" />
      </>
    ),
  },
  contents: {
    shapes: (
      <>
        <rect width="190" height="400" data-np-block="yellow" />
        <path d="M40 50h110v16H40zM40 100h80v16H40zM40 150h100v16H40zM40 200h60v16H40z" />
        <circle cx="290" cy="130" r="70" data-np-block="teal" />
      </>
    ),
  },
  "saved-stories": {
    shapes: (
      <>
        <path d="M60 0h110v230l-55-50-55 50z" data-np-block="orange" />
        <path d="M230 0h110v170l-55-50-55 50z" />
      </>
    ),
  },
  "other-language": {
    shapes: (
      <>
        <rect width="170" height="400" data-np-block="blue" />
        <path d="M170 40a100 100 0 0 0 0 200z" />
        <path d="M170 40a100 100 0 0 1 0 200z" data-np-block="sand" />
      </>
    ),
  },
  "on-a-block": {
    shapes: (
      <>
        <rect x="150" width="250" height="400" data-np-block="yellow" />
        <circle cx="150" cy="130" r="90" />
        <path d="M150 40a90 90 0 0 1 0 180z" className="paper" />
      </>
    ),
  },
};

function LargeDrawer() {
  const drawer = useRef<HTMLDialogElement>(null);
  return (
    <>
      <Button variant="main" onClick={() => drawer.current?.showModal()}>
        Look behind the edge
      </Button>
      <Drawer ref={drawer} title="A sun over the sea">
        <Text>It was here all the time, one step to the right of the picture. A drawer works the same way.</Text>
      </Drawer>
    </>
  );
}

const showInPlace = (drawer: HTMLDialogElement | null) => drawer?.setAttribute("open", "");

const Sample = () => (
  <div
    style={{
      padding: "var(--np-space-3)",
      paddingInlineStart: "var(--np-control-size)",
      backgroundColor: "color-mix(in srgb, var(--np-color-field) 85%, var(--np-color-page))",
    }}
  >
    <Drawer
      ref={showInPlace}
      title="Menu"
      style={{ position: "static", width: "auto", maxWidth: "none", height: "auto" }}
    >
      <nav aria-label={`Sections ${useId()}`}>
        <ul>
          <li>
            <a href="#light-and-dark" aria-current="true">
              Stories
            </a>
          </li>
          <li>
            <a href="#light-and-dark">Works</a>
          </li>
        </ul>
      </nav>
    </Drawer>
  </div>
);

export default function DrawerPage() {
  return <ComponentPage docs={docs} prints={prints} sample={<Sample />} parts={{ LargeDrawer }} />;
}
