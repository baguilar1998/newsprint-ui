import { HangingPages } from "../hanging-pages.tsx";
import { foundationPages, foundationsPage, pathOf } from "../pages.ts";
import type { Prints } from "../print.tsx";

const iconsPage = {
  path: pathOf("icons"),
  name: "Icons",
  summary: "Six small pictures that stand beside words. Their page is with the components.",
};

const columns = Array.from({ length: 12 }, (_, index) => index);

const prints: Prints = {
  Colour: {
    shapes: (
      <>
        <rect width="270" height="500" data-np-block="yellow" />
        <rect x="270" width="270" height="310" data-np-block="blue" />
        <rect x="270" y="310" width="270" height="190" />
        <rect x="540" width="260" height="170" data-np-block="pink" />
        <rect x="540" y="170" width="260" height="330" data-np-block="green" />
      </>
    ),
  },
  Type: {
    shapes: (
      <>
        <rect x="400" width="400" height="500" data-np-block="orange" />
        <text
          x="50"
          y="400"
          fontSize="430"
          style={{ font: "var(--np-weight-site-name) 430px var(--np-font-headline)" }}
        >
          a
        </text>
        <text x="480" y="400" style={{ font: "var(--np-weight-text) 430px var(--np-font-reading)" }}>
          a
        </text>
      </>
    ),
  },
  "Spacing and grid": {
    shapes: (
      <>
        {columns.map((column) => (
          <rect key={column} x={34 + column * 62} width="50" height="500" data-np-block="stone" />
        ))}
        <rect x="34" y="120" width="174" height="50" />
        <rect x="282" y="120" width="484" height="260" data-np-block="teal" />
      </>
    ),
  },
  Icons: {
    shapes: (
      <>
        <rect width="400" height="500" data-np-block="green" />
        <circle cx="185" cy="215" r="100" className="outline" style={{ strokeWidth: 34 }} />
        <path d="M250 290l24-24 90 90-24 24z" />
        <path d="M470 270l28-28 72 72 150-150 28 28-178 178z" />
      </>
    ),
  },
  Themes: {
    shapes: (
      <>
        <rect x="400" width="400" height="500" />
        <path d="M400 90a160 160 0 0 0 0 320z" />
        <path d="M400 90a160 160 0 0 1 0 320z" data-np-block="lime" />
        <rect x="60" y="60" width="90" height="90" data-np-block="pink" />
        <rect x="650" y="350" width="90" height="90" rx="26" data-np-block="blue" />
      </>
    ),
  },
};

export default function FoundationsPage() {
  return <HangingPages page={foundationsPage} pages={[...foundationPages, iconsPage]} prints={prints} />;
}
