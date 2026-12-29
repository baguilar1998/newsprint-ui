import type { ComponentProps } from "react";

interface ArtProps {
  block?: string;
}

const Sheet = ({ children, ...props }: ComponentProps<"svg">) => (
  <svg aria-hidden="true" viewBox="0 0 100 100" {...props}>
    {children}
  </svg>
);

/** A print starts at the edge of its sheet, and leaves room for the bar at the other side. */
const paper = "6 4 92 92";

/** The right half is the left half in a mirror. */
export function Shapes({ block }: ArtProps) {
  const top = "M0 0h50a50 50 0 0 1-50 50z";
  const bottom = "M0 50h50a50 50 0 0 1-50 50z";
  return (
    <Sheet>
      <path className="np-spinner-top np-spinner-ink" d={top} />
      <path className="np-spinner-bottom np-spinner-line" d={bottom} />
      <g transform="matrix(-1 0 0 1 100 0)">
        <path className="np-spinner-top np-spinner-block" data-np-block={block} d={top} />
        <path className="np-spinner-bottom np-spinner-ink" d={bottom} />
      </g>
    </Sheet>
  );
}

interface Plates {
  block: string;
  line: string;
  ink: string;
}

const mountain: Plates = {
  block: "M8 8h84v84H8zM64 20a18 18 0 1 0 0 36 18 18 0 1 0 0-36z",
  line: "M6 92V62l26-28 58 58z",
  ink: "M10 92V76q14-13 28 0t28 0 28 0v16z",
};

const boat: Plates = {
  block: "M52 8a33 33 0 1 0 0 66 33 33 0 1 0 0-66z",
  line: "M6 66h84v26H6z",
  ink: "M46 24v34H22zM52 14v44h26zM18 64h66L72 80H30z",
};

function Print({ block, plates }: ArtProps & { plates: Plates }) {
  return (
    <span className="np-spinner-print">
      <Sheet className="np-spinner-first" viewBox={paper}>
        <path className="np-spinner-block" data-np-block={block} fillRule="evenodd" d={plates.block} />
      </Sheet>
      <Sheet className="np-spinner-second" viewBox={paper}>
        <path className="np-spinner-line" d={plates.line} />
      </Sheet>
      <Sheet className="np-spinner-third" viewBox={paper}>
        <path className="np-spinner-ink" d={plates.ink} />
      </Sheet>
    </span>
  );
}

export function Press({ block }: ArtProps) {
  return (
    <>
      <Print block={block} plates={mountain} />
      <Print block={block} plates={boat} />
      <Sheet className="np-spinner-bar">
        <path className="np-spinner-ink" d="M0 0h5v100H0z" />
      </Sheet>
    </>
  );
}
