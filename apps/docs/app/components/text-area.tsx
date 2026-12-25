import docs from "docs-of:text-area";
import { TextArea } from "newsprint-ui";
import { ComponentPage } from "../component-page.tsx";
import type { Prints } from "../print.tsx";

const prints: Prints = {
  poster: {
    stacked: true,
    shapes: (
      <>
        <rect width="1200" height="600" data-np-block="amber" />
        <path d="M640 40l420-40 40 400H680z" className="paper" />
        <path d="M720 90h260v16H720zM722 136h200v16H722z" data-np-block="stone" />
        <path d="M1150 60l40 40-230 230-60 20 20-60z" />
        <circle cx="240" cy="150" r="90" data-np-block="blue" />
      </>
    ),
  },
  basic: {
    wide: "on desktop",
    stacked: true,
    shapes: (
      <>
        <rect x="690" y="12" width="100" height="62" data-np-block="blue" />
        <circle cx="740" cy="43" r="20" data-np-block="orange" />
        <path d="M470 18h200v8H470zM470 39h200v8H470zM470 60h200v8H470z" />
      </>
    ),
  },
  "word-count": {
    stacked: true,
    shapes: (
      <>
        <path
          d="M20 60h26v50H20zM52 60h26v50H52zM84 60h26v50H84zM116 60h26v50h-26zM148 60h26v50h-26z"
          data-np-block="green"
        />
        <path d="M180 60h26v50h-26zM212 60h26v50h-26zM244 60h26v50h-26zM276 60h26v50h-26z" data-np-block="green" />
        <rect y="110" width="306" height="10" />
        <path d="M322 72l24-10 20 46-24 10z" data-np-block="pink" />
      </>
    ),
  },
};

function LargeTextArea() {
  return <TextArea rows={2} aria-label="Your first line" placeholder="It was a wet Tuesday in Berlin" />;
}

const sample = (
  <div style={{ paddingInline: "var(--np-space-3)" }}>
    <TextArea rows={3} aria-label="Letter" defaultValue="Dear editor, I liked the blue." />
  </div>
);

export default function TextAreaPage() {
  return <ComponentPage docs={docs} prints={prints} sample={sample} parts={{ LargeTextArea }} />;
}
