import docs from "docs-of:checkbox";
import { Checkbox } from "newsprint-ui";
import { ComponentPage } from "../component-page.tsx";
import type { Prints } from "../print.tsx";

const prints: Prints = {
  poster: {
    shapes: (
      <>
        <rect x="680" y="50" width="310" height="310" data-np-block="orange" />
        <path d="M722 210l45-45 45 45 110-110 45 45-155 155z" className="paper" />
        <rect x="1010" y="50" width="145" height="145" data-np-block="green" />
        <rect x="1010" y="215" width="145" height="145" />
      </>
    ),
  },
  one: {
    shapes: (
      <>
        <rect x="150" width="250" height="200" data-np-block="blue" />
        <rect x="40" y="60" width="110" height="110" />
        <circle cx="320" cy="75" r="40" className="paper" />
      </>
    ),
  },
  hint: {
    shapes: (
      <>
        <circle cx="290" cy="60" r="38" data-np-block="sand" />
        <path d="M205 200a85 85 0 0 1 170 0z" data-np-block="orange" />
        <path d="M35 160h110v40H35z" />
      </>
    ),
  },
  required: {
    shapes: (
      <>
        <rect width="400" height="210" data-np-block="pink" />
        <circle cx="200" cy="75" r="36" />
        <path d="M200 80l38 90h-76z" />
      </>
    ),
  },
  error: {
    shapes: (
      <>
        <path d="M195 12a52 52 0 0 0 0 104z" data-np-block="yellow" />
        <path d="M205 32a52 52 0 0 1 0 104z" data-np-block="lime" />
      </>
    ),
  },
  group: {
    wide: "on desktop",
    shapes: (
      <>
        <rect x="420" width="400" height="400" data-np-block="lime" />
        <rect x="384" width="36" height="400" />
        <path d="M445 14h56v56h-56zM637 14h56v56h-56z" />
        <path d="M541 14h56v56h-56zM733 14h56v56h-56z" className="paper" />
      </>
    ),
  },
};

const sample = (
  <div>
    <Checkbox defaultChecked>Prints</Checkbox>
    <Checkbox>Books</Checkbox>
  </div>
);

function LargeCheckbox() {
  return <Checkbox defaultChecked>Yes, please</Checkbox>;
}

export default function CheckboxPage() {
  return <ComponentPage docs={docs} prints={prints} sample={sample} parts={{ LargeCheckbox }} />;
}
