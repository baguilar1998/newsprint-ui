import { DocPage } from "../doc-page.tsx";
import { PageGallery } from "../hanging-pages.tsx";
import { guidePages } from "../pages.ts";
import type { Prints } from "../print.tsx";
import { guideParts } from "../start/parts.tsx";
import Start from "../start.mdx";

const prints: Prints = {
  "Next.js": {
    shapes: (
      <>
        <rect width="800" height="500" data-np-block="stone" />
        <path d="M80 500V90h110l230 300V90h110v410H420L190 200v300z" />
        <circle cx="670" cy="140" r="70" data-np-block="orange" />
      </>
    ),
  },
  "React Router": {
    shapes: (
      <>
        <rect width="800" height="500" data-np-block="teal" />
        <path d="M130 500V330a130 130 0 0 1 130-130h170a80 80 0 0 0 80-80V0h50v120a130 130 0 0 1-130 130H260a80 80 0 0 0-80 80v170z" />
        <path d="M430 250h50a130 130 0 0 1 130 130v120h-50V380a80 80 0 0 0-80-80h-50z" />
        <circle cx="155" cy="400" r="56" data-np-block="pink" />
        <circle cx="535" cy="80" r="56" data-np-block="yellow" />
        <circle cx="585" cy="420" r="56" className="paper" />
      </>
    ),
  },
  Vite: {
    shapes: (
      <>
        <rect width="800" height="500" data-np-block="yellow" />
        <path d="M470 0L230 280h140L290 500 590 190H440L560 0z" />
        <path d="M0 330h170v40H0zM0 410h110v40H0zM690 70h110v40H690zM740 150h60v40h-60z" data-np-block="pink" />
      </>
    ),
  },
  Astro: {
    shapes: (
      <>
        <rect width="800" height="500" />
        <path d="M93 500a330 330 0 0 1 614 0z" data-np-block="blue" />
        <circle cx="610" cy="130" r="64" data-np-block="orange" />
        <path d="M530 122h160v16H530z" className="paper" />
        <path
          d="M160 60l14 36 36 14-36 14-14 36-14-36-36-14 36-14zM360 130l9 23 23 9-23 9-9 23-9-23-23-9 23-9z"
          className="paper"
        />
      </>
    ),
  },
};

const Guides = () => <PageGallery pages={guidePages} prints={prints} />;

export default function StartPage() {
  return <DocPage text={Start} parts={{ ...guideParts, Guides }} />;
}
