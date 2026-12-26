import docs from "docs-of:text-input";
import { TextInput } from "newsprint-ui";
import { ComponentPage } from "../component-page.tsx";
import type { Prints } from "../print.tsx";

const day = (x: number, y: number) => <rect key={`${x}-${y}`} x={x} y={y} width="44" height="36" />;

const prints: Prints = {
  poster: {
    stacked: true,
    shapes: (
      <>
        <rect width="1200" height="600" data-np-block="amber" />
        <circle cx="720" cy="210" r="130" data-np-block="pink" />
        <path d="M940 60h160v30h-65v330h65v30H940v-30h65V90h-65z" />
      </>
    ),
  },
  basic: {
    stacked: true,
    shapes: (
      <>
        <path d="M30 40h200v50H30zM30 115h120v50H30z" data-np-block="orange" />
        <rect x="165" y="105" width="12" height="70" />
        <rect x="290" width="110" height="215" data-np-block="blue" />
      </>
    ),
  },
  before: {
    stacked: true,
    shapes: (
      <>
        <circle cx="130" cy="95" r="80" data-np-block="green" />
        <circle cx="130" cy="95" r="46" className="paper" />
        <circle cx="130" cy="95" r="22" />
        <path d="M164 95h46a30 30 0 0 0 60 0h34a64 64 0 0 1-128 0z" data-np-block="green" />
      </>
    ),
  },
  type: {
    stacked: true,
    shapes: (
      <>
        <g data-np-block="stone">
          {[40, 95, 150, 205, 260, 315].flatMap((x) => [30, 78, 126, 174].map((y) => day(x, y)))}
        </g>
        <rect x="260" y="126" width="44" height="36" data-np-block="orange" />
        <rect x="40" y="0" width="319" height="18" />
      </>
    ),
  },
  limits: {
    stacked: true,
    shapes: (
      <>
        <path d="M40 0h320v170H40z" data-np-block="pink" />
        <path d="M40 0h100v170H40z" data-np-block="teal" />
        <path d="M134 0h12v190h-12z" />
        <circle cx="290" cy="85" r="44" className="paper" />
        <circle cx="290" cy="85" r="18" />
      </>
    ),
  },
  "other-language": {
    stacked: true,
    shapes: (
      <>
        <path d="M30 20h210v110H130l-40 44v-44H30z" data-np-block="blue" />
        <path d="M200 70h170v100h-30v36l-34-36H200z" data-np-block="yellow" />
        <path d="M62 52h120v12H62zM62 82h84v12H62zM232 106h106v12H232zM232 134h70v12h-70z" />
      </>
    ),
  },
  "read-only": {
    stacked: true,
    wide: "on desktop",
    shapes: (
      <>
        <circle cx="520" cy="90" r="62" data-np-block="yellow" />
        <circle cx="520" cy="90" r="24" className="paper" />
        <path d="M582 78h190v62h-26v-38h-24v26h-26v-26H582z" />
        <rect x="60" width="200" height="150" data-np-block="teal" />
      </>
    ),
  },
  disabled: {
    stacked: true,
    shapes: (
      <>
        <path
          d="M60 0h280v22H60zM60 34h280v22H60zM60 68h280v22H60zM60 102h280v22H60zM60 136h280v22H60z"
          data-np-block="lime"
        />
        <circle cx="200" cy="172" r="9" />
      </>
    ),
  },
};

function LargeInput() {
  return <TextInput aria-label="Your words" defaultValue="Dear editor" autoComplete="off" style={{ maxWidth: 180 }} />;
}

const sample = (
  <div style={{ display: "grid", gap: "var(--np-space-3)", width: "min(85%, 11rem)", marginInline: "auto" }}>
    <TextInput aria-label="Example of a name" defaultValue="Ines" autoComplete="off" />
    <TextInput aria-label="Example of a username" before="@" placeholder="name" autoComplete="off" />
  </div>
);

export default function TextInputPage() {
  return <ComponentPage docs={docs} prints={prints} sample={sample} parts={{ LargeInput }} />;
}
