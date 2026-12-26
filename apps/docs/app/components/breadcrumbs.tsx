import docs from "docs-of:breadcrumbs";
import { Breadcrumbs } from "newsprint-ui";
import { useId } from "react";
import { ComponentPage } from "../component-page.tsx";
import type { Prints } from "../print.tsx";

const prints: Prints = {
  poster: {
    shapes: (
      <>
        <rect x="480" y="300" width="180" height="60" data-np-block="sand" />
        <rect x="660" y="210" width="180" height="150" data-np-block="orange" />
        <rect x="840" y="120" width="180" height="240" data-np-block="pink" />
        <rect x="1020" y="30" width="180" height="330" data-np-block="blue" />
        <circle cx="930" cy="65" r="55" />
      </>
    ),
  },
  basic: {
    shapes: (
      <>
        <rect x="35" y="45" width="330" height="170" data-np-block="blue" />
        <rect x="85" y="85" width="230" height="130" data-np-block="yellow" />
        <rect x="140" y="125" width="120" height="90" />
      </>
    ),
  },
  "without-current": {
    shapes: (
      <>
        <path d="M30 220V60h110v160z" data-np-block="green" />
        <path d="M145 220V60h110v160z" data-np-block="teal" />
        <rect x="265" y="65" width="100" height="150" className="outline" />
      </>
    ),
  },
  "long-path": {
    wide: "on desktop",
    shapes: (
      <>
        <path d="M420 0h370v95H640v40h-60V55h150V40H420z" data-np-block="orange" />
        <rect x="420" width="310" height="40" data-np-block="amber" />
        <circle cx="610" cy="105" r="30" />
      </>
    ),
  },
  "other-language": {
    shapes: (
      <>
        <circle cx="130" cy="130" r="85" data-np-block="pink" />
        <circle cx="275" cy="130" r="85" data-np-block="lime" />
        <path d="M202.500 85.600a85 85 0 0 1 0 88.800a85 85 0 0 1 0-88.800z" />
      </>
    ),
  },
  "on-a-block": {
    shapes: (
      <>
        <rect width="400" height="110" data-np-block="yellow" />
        <path d="M40 240a80 80 0 0 1 160 0z" />
        <path d="M200 240a80 80 0 0 1 160 0z" data-np-block="orange" />
      </>
    ),
  },
};

function LargeBreadcrumbs() {
  return (
    <Breadcrumbs label="Example path" current="You are here">
      <a href="#options">Works</a>
      <a href="#options">Prints</a>
    </Breadcrumbs>
  );
}

function Sample() {
  return (
    <Breadcrumbs label={`Path in this theme ${useId()}`} current="Apples">
      <a href="#sample">Art</a>
      <a href="#sample">France</a>
    </Breadcrumbs>
  );
}

export default function BreadcrumbsPage() {
  return <ComponentPage docs={docs} prints={prints} sample={<Sample />} parts={{ LargeBreadcrumbs }} />;
}
