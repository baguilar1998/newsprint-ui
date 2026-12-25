import docs from "docs-of:field";
import { Field, TextInput } from "newsprint-ui";
import { ComponentPage } from "../component-page.tsx";
import type { Prints } from "../print.tsx";

const prints: Prints = {
  poster: {
    stacked: true,
    shapes: (
      <>
        <path d="M720 330a180 180 0 0 1 360 0z" data-np-block="orange" />
        <rect y="330" width="1200" height="270" data-np-block="green" />
        <path d="M900 330h40l260 180v90h-40zM900 330h-30L740 600h90z" data-np-block="lime" />
        <rect x="1110" y="70" width="50" height="50" />
      </>
    ),
  },
  "label-and-hint": {
    stacked: true,
    shapes: (
      <>
        <path d="M60 85l55-50h225v100H115z" data-np-block="sand" />
        <circle cx="122" cy="85" r="13" className="paper" />
        <path d="M0 80h122v10H0z" />
      </>
    ),
  },
  error: {
    stacked: true,
    wide: "on desktop",
    shapes: (
      <>
        <path
          d="M40 30h76v76H40zM140 30h76v76h-76zM240 30h76v76h-76zM440 30h76v76h-76zM540 30h76v76h-76z"
          data-np-block="teal"
        />
        <path d="M340 30h76v76h-76z" data-np-block="teal" />
        <path d="M668 42l72 24-24 72-72-24z" data-np-block="pink" />
      </>
    ),
  },
  "hide-label": {
    stacked: true,
    wide: "on desktop",
    shapes: (
      <>
        <rect x="560" y="205" width="260" height="195" data-np-block="blue" />
        <circle cx="660" cy="36" r="24" data-np-block="yellow" />
        <circle cx="716" cy="36" r="24" data-np-block="orange" />
        <circle cx="772" cy="36" r="24" />
      </>
    ),
  },
  required: {
    stacked: true,
    shapes: (
      <>
        <path d="M30 30h105v80H30zM265 30h105v80H265zM30 122h165v80H30zM207 122h163v80H207z" data-np-block="amber" />
        <rect x="152" y="35" width="96" height="70" className="outline" />
      </>
    ),
  },
  "your-own-control": {
    stacked: true,
    shapes: (
      <>
        <rect x="215" y="0" width="185" height="150" data-np-block="pink" />
        <rect x="55" y="75" width="50" height="75" data-np-block="green" />
        <rect x="125" y="35" width="75" height="115" />
        <rect x="245" y="45" width="125" height="75" className="paper" />
      </>
    ),
  },
  "on-a-block": {
    stacked: true,
    wide: "on desktop",
    shapes: (
      <>
        <path d="M0 0h820v400H0z" data-np-block="blue" />
        <path d="M560 0h260v260z" className="paper" />
        <circle cx="500" cy="60" r="34" />
      </>
    ),
  },
};

function LargeField() {
  return (
    <Field label="Your name" style={{ maxWidth: 260 }}>
      <TextInput autoComplete="off" />
    </Field>
  );
}

const sample = (
  <Field label="Email" error="Add an @." style={{ width: "min(85%, 11rem)", marginInline: "auto" }}>
    <TextInput autoComplete="off" defaultValue="ines" />
  </Field>
);

export default function FieldPage() {
  return <ComponentPage docs={docs} prints={prints} sample={sample} parts={{ LargeField }} />;
}
