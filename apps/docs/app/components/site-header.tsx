import docs from "docs-of:site-header";
import { Button, IconButton, SearchIcon, SiteHeader } from "newsprint-ui";
import { useId } from "react";
import { ComponentPage } from "../component-page.tsx";
import type { Prints } from "../print.tsx";

const prints: Prints = {
  poster: {
    stacked: true,
    shapes: (
      <>
        <path d="M0 250h700v350H0z" data-np-block="blue" />
        <path d="M0 600V470a175 175 0 0 1 350 0 175 175 0 0 1 350 0v130z" />
        <circle cx="560" cy="330" r="45" className="paper" />
        <path d="M700 250h500v350H700z" data-np-block="orange" />
        <path d="M790 600V440h130v160zM960 600V350h130v250z" data-np-block="yellow" />
      </>
    ),
  },
  basic: {
    shapes: (
      <>
        <path d="M0 0h400v24H0z" />
        <path d="M0 24h100v106H0z" data-np-block="pink" />
        <path d="M100 24h100v66H100z" data-np-block="yellow" />
        <path d="M200 24h100v106H200z" data-np-block="blue" />
        <path d="M300 24h100v66H300z" data-np-block="green" />
      </>
    ),
  },
  actions: {
    wide: "on desktop",
    shapes: (
      <>
        <path d="M0 0h820v200H0z" data-np-block="teal" />
        <circle cx="600" cy="90" r="62" className="paper" />
        <circle cx="600" cy="90" r="62" className="outline" />
        <path d="M640 141l11-11 60 60v10h-22z" />
      </>
    ),
  },
  "many-links": {
    wide: "on desktop",
    shapes: (
      <>
        <path
          d="M0 20h70v120H0zM156 20h50v120h-50zM292 20h70v120h-70zM448 20h40v120h-40zM574 20h70v120h-70zM730 20h50v120h-50z"
          data-np-block="lime"
        />
        <path
          d="M78 20h70v120H78zM214 20h70v120h-70zM370 20h70v120h-70zM496 20h70v120h-70zM652 20h70v120h-70zM788 20h32v120h-32z"
          data-np-block="amber"
        />
        <path d="M0 74h820v12H0z" />
      </>
    ),
  },
  logo: {
    shapes: (
      <>
        <path d="M0 0h200v65H0zM200 65h200v65H200z" data-np-block="orange" />
        <path d="M200 0h200v65H200zM0 65h200v65H0z" data-np-block="sand" />
        <circle cx="200" cy="65" r="45" />
        <path d="M200 20a45 45 0 0 1 0 90z" className="paper" />
      </>
    ),
  },
  "on-a-block": {
    shapes: (
      <>
        <circle cx="200" cy="112" r="92" data-np-block="yellow" />
        <path d="M0 106h400v12H0z" />
      </>
    ),
  },
  dark: {
    shapes: (
      <>
        <path d="M0 0h400v220H0z" data-np-block="stone" />
        <circle cx="200" cy="110" r="78" className="paper" />
        <path d="M200 32a78 78 0 0 1 0 156 104 104 0 0 0 0-156z" />
      </>
    ),
  },
  "skip-link": {
    shapes: (
      <>
        <path d="M60 100a70 70 0 0 1 140 0h-26a44 44 0 0 0-88 0z" data-np-block="blue" />
        <path d="M200 100a70 70 0 0 1 140 0h-26a44 44 0 0 0-88 0z" data-np-block="pink" />
        <path d="M0 100h400v10H0z" />
      </>
    ),
  },
};

function LargeSiteHeader() {
  return (
    <SiteHeader
      style={{ flex: "none", marginBlockEnd: "auto" }}
      name={<a href="#options">Proof</a>}
      label="Example menu"
      actions={
        <>
          <IconButton label="Search" variant="text">
            <SearchIcon />
          </IconButton>
          <Button>Sign in</Button>
        </>
      }
    >
      <a href="#options" aria-current="page">
        Stories
      </a>
      <a href="#options">Works</a>
      <a href="#options">Shows</a>
    </SiteHeader>
  );
}

function Sample() {
  const id = useId();
  return (
    <SiteHeader
      name={<a href="#sample">Proof</a>}
      label={`Example menu ${id}`}
      actions={<Button>Sign in</Button>}
      style={{ alignSelf: "start" }}
    >
      <a href="#sample" aria-current="page">
        Stories
      </a>
      <a href="#sample">Works</a>
      <a href="#sample">Shows</a>
    </SiteHeader>
  );
}

export default function SiteHeaderPage() {
  return <ComponentPage docs={docs} prints={prints} sample={<Sample />} parts={{ LargeSiteHeader }} />;
}
