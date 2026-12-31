import docs from "docs-of:image-viewer";
import { Figure, ImageViewer, ImageViewerPicture } from "newsprint-ui";
import { ComponentPage } from "../component-page.tsx";
import type { Prints } from "../print.tsx";

const prints: Prints = {
  poster: {
    stacked: true,
    shapes: (
      <>
        <rect width="1200" height="600" data-np-block="orange" />
        <circle cx="820" cy="250" r="230" />
        <circle cx="820" cy="250" r="190" data-np-block="yellow" />
        <path d="M630 250a190 190 0 0 0 380 0z" data-np-block="green" />
        <path d="M960 418l32-32 200 200-32 32z" />
      </>
    ),
  },
  "one-artwork": {
    wide: "on desktop",
    stacked: true,
    shapes: (
      <>
        <rect x="560" y="0" width="190" height="80" data-np-block="blue" />
        <path d="M655 0v80h-95z" />
      </>
    ),
  },
  "in-a-story": {
    stacked: true,
    shapes: (
      <>
        <rect width="190" height="70" data-np-block="teal" />
        <path d="M210 0h190v18H210zM210 26h150v18H210zM210 52h170v18H210z" />
      </>
    ),
  },
  "in-a-carousel": {
    stacked: true,
    shapes: (
      <>
        <circle cx="60" cy="40" r="34" data-np-block="sand" />
        <circle cx="200" cy="40" r="34" />
        <circle cx="340" cy="40" r="34" data-np-block="sand" />
      </>
    ),
  },
  "larger-file": {
    stacked: true,
    shapes: (
      <>
        <rect x="30" y="50" width="40" height="30" />
        <rect x="110" y="0" width="260" height="80" data-np-block="yellow" />
      </>
    ),
  },
  "own-button": {
    stacked: true,
    shapes: (
      <>
        <path d="M0 0h200v80H0z" data-np-block="pink" />
        <path d="M200 0h200v80z" />
      </>
    ),
  },
  "other-language": {
    stacked: true,
    shapes: (
      <>
        <rect width="400" height="50" data-np-block="green" />
        <path d="M200 0v80l-60-40z" />
      </>
    ),
  },
};

const LargeImageViewer = () => (
  <ImageViewer label="The great wave">
    <ImageViewerPicture
      caption={
        <>
          <i>Under the Wave off Kanagawa</i>, about 1831.
        </>
      }
      credit="Katsushika Hokusai"
      style={{ width: "min(100%, 28rem)" }}
    >
      <img src="/pictures/wave.jpg" width={1600} height={1075} alt="A tall blue wave over three boats." />
    </ImageViewerPicture>
  </ImageViewer>
);

const showInPlace = (viewer: HTMLDialogElement | null) => viewer?.setAttribute("open", "");

const sample = (
  <ImageViewer ref={showInPlace} label="Horses" style={{ position: "static", height: "21rem" }}>
    <Figure caption="The Horse Fair, 1852 to 1855." style={{ marginBlockEnd: "var(--np-space-4)" }}>
      <ImageViewerPicture>
        <img src="/pictures/horse-fair.jpg" width={1490} height={715} alt="Horses on their way to market." />
      </ImageViewerPicture>
    </Figure>
  </ImageViewer>
);

export default function ImageViewerPage() {
  return <ComponentPage docs={docs} prints={prints} sample={sample} parts={{ LargeImageViewer }} />;
}
