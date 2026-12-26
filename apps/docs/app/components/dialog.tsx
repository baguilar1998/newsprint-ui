import docs from "docs-of:dialog";
import { Button, Dialog, DialogActions, Text } from "newsprint-ui";
import { useRef } from "react";
import { ComponentPage } from "../component-page.tsx";
import type { Prints } from "../print.tsx";

const prints: Prints = {
  poster: {
    shapes: (
      <>
        <rect width="1200" height="600" data-np-block="blue" />
        <rect x="640" y="60" width="380" height="380" data-np-block="orange" />
        <rect x="740" y="150" width="380" height="380" className="paper" />
        <circle cx="930" cy="340" r="110" data-np-block="yellow" />
        <path d="M820 340a110 110 0 0 0 220 0z" />
      </>
    ),
  },
  basic: {
    shapes: (
      <>
        <rect x="40" y="30" width="210" height="170" data-np-block="sand" />
        <rect x="150" y="80" width="210" height="170" />
      </>
    ),
  },
  "own-ref": {
    shapes: (
      <>
        <circle cx="200" cy="150" r="120" data-np-block="teal" />
        <path d="M192 60h16v90h-16z" />
        <path d="M200 142h70v16h-70z" />
      </>
    ),
  },
  "with-form": {
    shapes: (
      <>
        <rect x="50" y="50" width="300" height="190" data-np-block="pink" />
        <path d="M50 50h300L200 170z" />
      </>
    ),
  },
  question: {
    shapes: (
      <>
        <path d="M0 0h200v400H0z" data-np-block="orange" />
        <circle cx="200" cy="140" r="90" />
        <path d="M200 50a90 90 0 0 1 0 180z" data-np-block="orange" />
      </>
    ),
  },
  "long-content": {
    shapes: (
      <>
        <path d="M110 0h180v300H110z" data-np-block="lime" />
        <path d="M110 40h180v14H110zM110 80h180v14H110zM110 120h180v14H110zM110 160h180v14H110zM110 200h110v14H110z" />
      </>
    ),
  },
  "not-by-click-outside": {
    shapes: (
      <>
        <rect x="80" y="40" width="240" height="220" data-np-block="green" />
        <rect x="125" y="85" width="150" height="130" className="paper" />
        <circle cx="200" cy="150" r="34" />
        <circle cx="360" cy="70" r="20" data-np-block="orange" />
      </>
    ),
  },
  "close-text": {
    shapes: (
      <>
        <path d="M60 40h140v200H60z" data-np-block="blue" />
        <path d="M200 40h140v200H200z" data-np-block="pink" />
        <path d="M200 40l70 100-70 100-70-100z" className="paper" />
      </>
    ),
  },
  "on-a-block": {
    wide: "on desktop",
    shapes: (
      <>
        <rect x="470" y="0" width="350" height="400" data-np-block="yellow" />
        <rect x="560" y="70" width="170" height="210" className="paper" />
        <circle cx="645" cy="175" r="55" />
      </>
    ),
  },
};

function LargeDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();
  return (
    <>
      <Button variant="main" onClick={() => dialog.current?.showModal()}>
        Look closer
      </Button>
      <Dialog ref={dialog} title="Two squares and a sun">
        <Text>The orange square is under the white one, and the sun is on top. A dialog works the same way.</Text>
        <DialogActions>
          <Button variant="main" onClick={close}>
            Step back
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

const showInPlace = (dialog: HTMLDialogElement | null) => dialog?.setAttribute("open", "");

const sample = (
  <div
    style={{
      padding: "var(--np-space-3)",
      backgroundColor: "color-mix(in srgb, var(--np-color-field) 85%, var(--np-color-page))",
    }}
  >
    <Dialog
      ref={showInPlace}
      title="Share"
      style={{ position: "static", width: "auto", maxWidth: "none", maxHeight: "none" }}
    >
      <DialogActions>
        <Button variant="main">Copy link</Button>
      </DialogActions>
    </Dialog>
  </div>
);

export default function DialogPage() {
  return <ComponentPage docs={docs} prints={prints} sample={sample} parts={{ LargeDialog }} />;
}
