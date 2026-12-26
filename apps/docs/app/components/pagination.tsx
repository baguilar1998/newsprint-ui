import docs from "docs-of:pagination";
import { Pagination } from "newsprint-ui";
import { useId } from "react";
import { ComponentPage } from "../component-page.tsx";
import type { Prints } from "../print.tsx";

const prints: Prints = {
  poster: {
    shapes: (
      <>
        <path d="M540 420V110l200-70v310z" data-np-block="sand" />
        <path d="M740 350V40l200 70v310z" data-np-block="yellow" />
        <path d="M940 420V110l200-70v310z" data-np-block="orange" />
        <circle cx="840" cy="230" r="62" />
      </>
    ),
  },
  basic: {
    wide: "on desktop",
    shapes: (
      <>
        <rect x="200" y="110" width="100" height="110" data-np-block="blue" />
        <rect x="320" y="70" width="100" height="150" data-np-block="teal" />
        <rect x="440" y="30" width="100" height="190" />
        <rect x="560" y="70" width="100" height="150" data-np-block="green" />
        <rect x="680" y="110" width="100" height="110" data-np-block="lime" />
        <circle cx="490" cy="90" r="28" data-np-block="yellow" />
      </>
    ),
  },
  "few-pages": {
    shapes: (
      <>
        <path d="M75 200V50h120v150z" />
        <path d="M205 200V50h120v150z" data-np-block="orange" />
      </>
    ),
  },
  "in-place": {
    stacked: true,
    wide: "on desktop",
    shapes: (
      <>
        <rect x="230" y="30" width="170" height="130" data-np-block="pink" />
        <rect x="430" y="30" width="170" height="130" data-np-block="amber" />
        <rect x="630" y="30" width="170" height="130" data-np-block="blue" />
        <path d="M230 160l85-90 85 90z" />
        <circle cx="515" cy="95" r="38" className="paper" />
        <path d="M630 160V95h170v65z" data-np-block="green" />
      </>
    ),
  },
  "other-language": {
    shapes: (
      <>
        <path d="M200 60v130C160 160 100 160 50 180V50c50-20 110-20 150 10z" data-np-block="pink" />
        <path d="M200 60v130c40-30 100-30 150-10V50c-50-20-110-20-150 10z" data-np-block="lime" />
        <circle cx="275" cy="110" r="24" />
      </>
    ),
  },
  "in-the-middle": {
    stacked: true,
    wide: "full",
    shapes: (
      <>
        <path d="M-110 90v130h-130z" data-np-block="sand" />
        <path d="M-110 90v130H20z" data-np-block="amber" />
        <path d="M200 40v180H20z" data-np-block="green" />
        <path d="M200 40v180h180z" data-np-block="teal" />
        <path d="M510 90v130H380z" data-np-block="amber" />
        <path d="M510 90v130h130z" data-np-block="sand" />
        <circle cx="200" cy="160" r="34" />
      </>
    ),
  },
  "on-a-block": {
    stacked: true,
    wide: "on desktop",
    shapes: (
      <>
        <rect width="820" height="110" data-np-block="yellow" />
        <path d="M480 210V50h140v160z" data-np-block="orange" />
        <path d="M620 210V50l90 36v124z" />
      </>
    ),
  },
};

function LargePagination() {
  return <Pagination label="Example pages" current={2} total={3} linkTo={() => "#options"} />;
}

function Sample() {
  return <Pagination label={`Pages in this theme ${useId()}`} current={2} total={8} linkTo={() => "#sample"} />;
}

export default function PaginationPage() {
  return <ComponentPage docs={docs} prints={prints} sample={<Sample />} parts={{ LargePagination }} />;
}
