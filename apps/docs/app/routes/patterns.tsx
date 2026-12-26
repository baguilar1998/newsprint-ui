import { HangingPages } from "../hanging-pages.tsx";
import { patternPages, patternsPage } from "../pages.ts";
import type { Prints } from "../print.tsx";

const prints: Prints = {
  Article: {
    shapes: (
      <>
        <rect width="800" height="190" data-np-block="blue" />
        <rect x="40" y="50" width="470" height="34" />
        <rect x="40" y="100" width="330" height="34" />
        <rect y="190" width="800" height="130" />
        <circle cx="600" cy="255" r="42" data-np-block="yellow" />
        <rect x="40" y="355" width="130" height="14" />
        <path d="M270 355h370v14H270zM270 390h350v14H270zM270 425h390v14H270zM270 460h300v14H270z" />
      </>
    ),
  },
  Artwork: {
    shapes: (
      <>
        <rect width="800" height="340" data-np-block="stone" />
        <rect x="190" y="35" width="200" height="270" data-np-block="orange" />
        <path d="M190 305a100 100 0 0 1 200 0z" />
        <circle cx="290" cy="150" r="42" />
        <rect x="560" y="170" width="200" height="135" className="paper" />
        <path d="M580 192h130v16H580zM580 226h90v10h-90zM580 250h150v10H580zM580 274h110v10H580z" />
        <path d="M270 385h430v6H270zM270 425h430v6H270zM270 465h430v6H270z" />
      </>
    ),
  },
  "Front page": {
    shapes: (
      <>
        <rect width="470" height="230" />
        <circle cx="235" cy="230" r="120" data-np-block="orange" />
        <rect x="470" width="330" height="230" data-np-block="pink" />
        <path d="M500 130h230v28H500zM500 172h160v28H500z" />
        <rect y="230" width="470" height="120" className="paper" />
        <rect x="40" y="270" width="150" height="110" data-np-block="teal" />
        <rect x="214" y="270" width="90" height="110" data-np-block="green" />
        <rect x="328" y="270" width="220" height="110" data-np-block="blue" />
        <rect x="572" y="270" width="188" height="110" />
        <path d="M40 410h120v14H40zM214 410h70v14h-70zM328 410h170v14H328zM572 410h110v14H572z" />
      </>
    ),
  },
  Exhibition: {
    shapes: (
      <>
        <rect width="800" height="250" data-np-block="teal" />
        <path d="M430 0h70L390 250h-70zM580 0h70L540 250h-70zM730 0h70v20L700 250h-80z" data-np-block="blue" />
        <rect x="40" y="60" width="240" height="38" />
        <rect x="40" y="170" width="130" height="44" />
        <path d="M270 300h110v44H270z" />
        <path d="M400 318h80v10h-80zM510 318h110v10H510z" />
        <path d="M270 385h430v6H270zM270 425h430v6H270zM270 465h430v6H270z" />
      </>
    ),
  },
};

export default function PatternsPage() {
  return <HangingPages page={patternsPage} pages={patternPages} prints={prints} />;
}
