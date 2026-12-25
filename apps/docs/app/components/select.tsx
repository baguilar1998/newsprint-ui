import docs from "docs-of:select";
import { Select } from "newsprint-ui";
import { ComponentPage } from "../component-page.tsx";
import type { Prints } from "../print.tsx";

const prints: Prints = {
  poster: {
    shapes: (
      <>
        <rect x="620" width="580" height="600" data-np-block="sand" />
        <path d="M660 40h500v150H660zM660 410h500v150H660z" className="paper" />
        <rect x="560" y="215" width="600" height="170" data-np-block="orange" />
        <circle cx="1080" cy="115" r="16" />
        <circle cx="1000" cy="300" r="26" />
        <circle cx="1080" cy="485" r="16" />
      </>
    ),
  },
  basic: {
    stacked: true,
    shapes: (
      <>
        <path d="M200 215L62 135 122 31l138 80z" data-np-block="teal" />
        <path d="M200 215V55h120v160z" data-np-block="pink" />
        <path d="M200 215l80-138 104 60-80 138z" data-np-block="yellow" />
        <circle cx="200" cy="215" r="14" />
      </>
    ),
  },
  groups: {
    stacked: true,
    shapes: (
      <>
        <circle cx="110" cy="120" r="85" data-np-block="blue" />
        <circle cx="80" cy="120" r="22" className="paper" />
        <circle cx="140" cy="120" r="22" />
        <rect x="215" y="35" width="170" height="170" data-np-block="lime" />
        <path d="M245 98h44v44h-44z" className="paper" />
        <path d="M311 98h44v44h-44z" />
      </>
    ),
  },
  text: {
    shapes: (
      <>
        <path d="M30 40h50v210H30z" />
        <path d="M100 85h50v165h-50zM170 130h50v120h-50zM240 175h50v75h-50zM310 220h50v30h-50z" data-np-block="amber" />
      </>
    ),
  },
};

function LargeSelect() {
  return (
    <Select aria-label="Drawer">
      <option>Prints</option>
      <option>Drawings</option>
      <option>Maps</option>
      <option>Letters</option>
      <option>Stamps</option>
      <option>Seaweed</option>
    </Select>
  );
}

const sample = (
  <div style={{ display: "grid", gap: "var(--np-space-2)", paddingInline: "var(--np-space-3)" }}>
    <Select aria-label="Section">
      <option>Books</option>
      <option>Film</option>
    </Select>
    <Select variant="text" aria-label="Order">
      <option>Newest</option>
      <option>Oldest</option>
    </Select>
  </div>
);

export default function SelectPage() {
  return <ComponentPage docs={docs} prints={prints} sample={sample} parts={{ LargeSelect }} />;
}
