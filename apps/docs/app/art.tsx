import type { ReactNode } from "react";

const square = "0 0 400 400";
const wide = "0 0 820 400";

const colours = ["yellow", "pink", "blue", "orange", "green", "stone", "teal", "lime", "amber", "sand"];

const tiles = [
  <path key="quarter" d="M0 0h200a200 200 0 0 1-200 200z" />,
  <circle key="circle" cx="100" cy="100" r="70" />,
  <path key="half" d="M0 100a100 100 0 0 1 200 0z" />,
  <path key="lines" d="M0 20h200v24H0zM0 88h200v24H0zM0 156h200v24H0z" />,
  <path key="corner" d="M0 0l200 200H0z" />,
  <path key="arch" d="M30 200v-100a70 70 0 0 1 140 0v100z" />,
  <path key="square" d="M60 60h80v80H60z" />,
];

const pieces: Record<string, { viewBox: string; shapes: ReactNode }> = {
  palette: {
    viewBox: "0 0 1200 600",
    shapes: Array.from({ length: 18 }, (_, index) => {
      const x = (index % 6) * 200;
      const y = Math.floor(index / 6) * 200;
      return (
        <g key={`${x} ${y}`} transform={`translate(${x} ${y})`}>
          <rect width="200" height="200" data-np-block={colours[(index * 3) % colours.length]} />
          {tiles[(index * 2) % tiles.length]}
        </g>
      );
    }),
  },
  poster: {
    viewBox: "0 0 1200 600",
    shapes: (
      <>
        <rect x="700" width="500" height="600" data-np-block="yellow" />
        <circle cx="700" cy="250" r="210" data-np-block="orange" />
        <path d="M700 40a210 210 0 0 1 0 420z" />
        <path d="M1200 600H900a300 300 0 0 1 300-300z" data-np-block="blue" />
        <rect x="1000" y="90" width="110" height="110" data-np-block="pink" />
      </>
    ),
  },
  group: {
    viewBox: wide,
    shapes: (
      <>
        <circle cx="690" cy="235" r="190" data-np-block="orange" />
        <circle cx="472" cy="78" r="46" data-np-block="sand" />
      </>
    ),
  },
  "hover-line": {
    viewBox: square,
    shapes: (
      <>
        <rect width="400" height="190" data-np-block="pink" />
        <rect y="190" width="400" height="26" />
      </>
    ),
  },
  selected: {
    viewBox: square,
    shapes: (
      <>
        <rect x="35" y="45" width="150" height="150" className="outline" />
        <rect x="210" y="40" width="160" height="160" data-np-block="blue" />
      </>
    ),
  },
  loading: {
    viewBox: square,
    shapes: (
      <>
        <rect width="400" height="235" data-np-block="teal" />
        <circle cx="70" cy="118" r="48" className="paper" />
        <path d="M200 70a48 48 0 0 1 0 96z" />
        <path d="M200 70a48 48 0 0 0 0 96z" className="paper" />
        <circle cx="330" cy="118" r="48" />
      </>
    ),
  },
  disabled: {
    viewBox: square,
    shapes: (
      <>
        <rect x="190" width="210" height="400" data-np-block="sand" />
        <circle cx="222" cy="215" r="13" />
      </>
    ),
  },
  link: {
    viewBox: square,
    shapes: (
      <>
        <path d="M0 30l130 95L0 220z" data-np-block="lime" />
        <path d="M135 30l130 95-130 95z" data-np-block="green" />
        <path d="M270 30l130 95-130 95z" />
      </>
    ),
  },
  "on-a-block": {
    viewBox: wide,
    shapes: (
      <>
        <rect x="410" width="410" height="400" data-np-block="yellow" />
        <circle cx="620" cy="200" r="130" data-np-block="pink" />
      </>
    ),
  },
};

/** The paper is always light, so the art looks the same in both schemes. */
export function Canvas({ art, children }: { art: string; children?: ReactNode }) {
  const piece = pieces[art];
  if (!piece) throw new Error(`There is no art called ${art}`);
  return (
    <div className={`canvas canvas-${art}`} data-np-scheme="light">
      <svg aria-hidden="true" viewBox={piece.viewBox} preserveAspectRatio="xMaxYMin slice">
        {piece.shapes}
      </svg>
      {children && <div className="canvas-work">{children}</div>}
    </div>
  );
}
