import docs from "docs-of:notice";
import { Button, Notice } from "newsprint-ui";
import { useState } from "react";
import { ComponentPage } from "../component-page.tsx";
import type { Prints } from "../print.tsx";

const prints: Prints = {
  poster: {
    stacked: true,
    shapes: (
      <>
        <rect width="1200" height="600" data-np-block="blue" />
        <path d="M780 0h420v300H780z" className="paper" />
        <path d="M780 0l210 170L1200 0z" data-np-block="pink" />
        <circle cx="990" cy="185" r="44" />
        <path d="M0 0h340L0 340z" data-np-block="yellow" />
      </>
    ),
  },
  note: {
    wide: "on desktop",
    shapes: (
      <>
        <rect width="820" height="400" data-np-block="sand" />
        <path d="M460 40h320v26H460zM460 92h180v26H460z" />
        <path d="M660 92h120v26H660z" data-np-block="yellow" />
        <circle cx="190" cy="110" r="80" data-np-block="orange" />
      </>
    ),
  },
  success: {
    shapes: (
      <>
        <rect width="400" height="185" data-np-block="green" />
        <path d="M110 92l60 60L300 22v56L170 208l-60-60z" />
      </>
    ),
  },
  error: {
    shapes: (
      <>
        <rect width="400" height="400" data-np-block="stone" />
        <path d="M40 0h70v150H40zM165 0h70v150h-70z" />
        <path d="M282 22l66-22 48 142-66 22z" data-np-block="orange" />
      </>
    ),
  },
  small: {
    shapes: (
      <>
        <circle cx="140" cy="110" r="90" data-np-block="lime" />
        <circle cx="258" cy="172" r="22" />
      </>
    ),
  },
  "icon-text": {
    shapes: (
      <>
        <path d="M0 0h134v210H0z" data-np-block="teal" />
        <path d="M266 0h134v210H266z" data-np-block="pink" />
        <path d="M134 82a66 66 0 0 1 132 0v62a66 66 0 0 1-132 0z" />
      </>
    ),
  },
};

function LargeNotice() {
  const [failed, setFailed] = useState(false);
  return (
    <div style={{ display: "grid", gap: "var(--np-space-3)", justifyItems: "start" }}>
      <Notice variant="error">{failed && "Your letter came back. Try again."}</Notice>
      <Button variant="main" onClick={() => setFailed(!failed)}>
        {failed ? "Send again" : "Send the letter"}
      </Button>
    </div>
  );
}

const sample = (
  <div style={{ display: "grid", gap: "var(--np-space-3)" }}>
    <Notice variant="success">Saved</Notice>
    <Notice variant="error" role="group" aria-label="Example of an error">
      Not sent
    </Notice>
  </div>
);

export default function NoticePage() {
  return <ComponentPage docs={docs} prints={prints} sample={sample} parts={{ LargeNotice }} />;
}
