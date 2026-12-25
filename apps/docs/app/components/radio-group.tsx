import docs from "docs-of:radio-group";
import { Radio, RadioGroup } from "newsprint-ui";
import { ComponentPage } from "../component-page.tsx";
import type { Prints } from "../print.tsx";

const prints: Prints = {
  poster: {
    shapes: (
      <>
        <rect width="1200" height="600" data-np-block="teal" />
        <rect x="690" y="40" width="450" height="150" />
        <circle cx="775" cy="115" r="48" data-np-block="stone" />
        <circle cx="915" cy="115" r="48" data-np-block="yellow" />
        <circle cx="1055" cy="115" r="48" data-np-block="stone" />
      </>
    ),
  },
  start: {
    shapes: (
      <>
        <path d="M70 75V30a45 45 0 0 1 45 45z" data-np-block="blue" />
        <path d="M155 75a45 45 0 0 1 90 0z" data-np-block="blue" />
        <circle cx="325" cy="75" r="45" data-np-block="orange" />
      </>
    ),
  },
  "your-own-state": {
    shapes: (
      <>
        <rect x="50" y="15" width="300" height="105" data-np-block="green" />
        <circle cx="50" cy="67" r="20" className="paper" />
        <circle cx="350" cy="67" r="20" className="paper" />
        <circle cx="270" cy="67" r="30" data-np-block="pink" />
      </>
    ),
  },
  error: {
    shapes: (
      <>
        <path d="M40 125L120 15l80 110z" data-np-block="lime" />
        <circle cx="310" cy="70" r="55" data-np-block="yellow" />
      </>
    ),
  },
  hints: {
    wide: "on desktop",
    shapes: (
      <>
        <rect x="330" width="490" height="84" data-np-block="yellow" />
        <path d="M330 84h490v24H330z" data-np-block="lime" />
        <path d="M480 34L620 4l140 30zM500 40h24v36h-24zM564 40h24v36h-24zM652 40h24v36h-24zM716 40h24v36h-24z" />
        <path d="M480 76h280v8H480z" />
      </>
    ),
  },
  "on-a-block": {
    shapes: (
      <>
        <rect width="400" height="400" data-np-block="amber" />
        <circle cx="200" cy="190" r="150" />
      </>
    ),
  },
};

const sample = (
  <RadioGroup label="Paper" defaultValue="rice">
    <Radio value="rice">Rice</Radio>
    <Radio value="cotton">Cotton</Radio>
  </RadioGroup>
);

function LargeRadioGroup() {
  return (
    <RadioGroup label="What comes first?" defaultValue="words">
      <Radio value="words">The words</Radio>
      <Radio value="pictures">The pictures</Radio>
    </RadioGroup>
  );
}

export default function RadioGroupPage() {
  return <ComponentPage docs={docs} prints={prints} sample={sample} parts={{ LargeRadioGroup }} />;
}
