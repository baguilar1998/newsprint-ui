import docs from "docs-of:skip-link";
import { SkipLink } from "newsprint-ui";
import { ComponentPage } from "../component-page.tsx";
import type { Prints } from "../print.tsx";

const prints: Prints = {
  poster: {
    shapes: (
      <>
        <path d="M0 0h560v90H0z" data-np-block="stone" />
        <path d="M640 600V330a130 130 0 0 1 260 0v270h-70V330a60 60 0 0 0-120 0v270z" data-np-block="pink" />
        <circle cx="1050" cy="150" r="90" data-np-block="yellow" />
        <path d="M900 600h300V440H900z" data-np-block="green" />
        <circle cx="1050" cy="400" r="40" data-np-block="blue" />
      </>
    ),
  },
  plain: {
    shapes: (
      <>
        <path d="M0 40h70v170H0zM96 40h70v170H96zM192 40h70v170h-70z" data-np-block="blue" />
        <circle cx="336" cy="174" r="36" />
      </>
    ),
  },
  words: {
    wide: "on desktop",
    shapes: (
      <>
        <rect width="820" height="400" data-np-block="lime" />
        <path d="M530 190a90 90 0 0 1 180 0z" data-np-block="orange" />
        <path d="M500 190h240v26H500z" />
        <circle cx="620" cy="56" r="28" className="paper" />
      </>
    ),
  },
};

const LargeSkipLink = () => <SkipLink />;

export default function SkipLinkPage() {
  return (
    <ComponentPage docs={docs} prints={prints} sample={<SkipLink>Skip menu</SkipLink>} parts={{ LargeSkipLink }} />
  );
}
