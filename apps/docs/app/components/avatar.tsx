import docs from "docs-of:avatar";
import { Avatar, Byline } from "newsprint-ui";
import { marc } from "../../../../packages/react/src/avatar/examples/people.ts";
import { ComponentPage } from "../component-page.tsx";
import type { Prints } from "../print.tsx";

const prints: Prints = {
  poster: {
    stacked: true,
    shapes: (
      <>
        <rect x="620" width="580" height="310" data-np-block="teal" />
        <rect x="690" y="30" width="200" height="240" className="paper" />
        <rect x="710" y="50" width="160" height="200" data-np-block="pink" />
        <circle cx="790" cy="125" r="42" />
        <path d="M720 250a70 68 0 0 1 140 0z" />
        <rect x="940" y="30" width="200" height="240" className="paper" />
        <rect x="960" y="50" width="160" height="200" data-np-block="blue" />
        <circle cx="1040" cy="125" r="42" data-np-block="orange" />
        <path d="M970 250a70 68 0 0 1 140 0z" />
      </>
    ),
  },
  picture: {
    shapes: (
      <>
        <rect width="400" height="250" data-np-block="blue" />
        <circle cx="200" cy="105" r="62" data-np-block="orange" />
        <path d="M70 250a130 90 0 0 1 260 0z" className="paper" />
        <path d="M138 105a62 62 0 0 1 124 0z" />
      </>
    ),
  },
  initials: {
    shapes: (
      <>
        <rect width="400" height="220" data-np-block="pink" />
        <path d="M70 45h50v130H70z" />
        <circle cx="146" cy="162" r="13" />
        <path d="M325 85a65 65 0 1 0 0 50h-46a24 24 0 1 1 0-50z" className="paper" />
        <circle cx="346" cy="162" r="13" />
      </>
    ),
  },
  "in-a-byline": {
    stacked: true,
    shapes: (
      <>
        <rect width="400" height="220" data-np-block="green" />
        <rect x="40" y="40" width="130" height="140" className="paper" />
        <circle cx="105" cy="92" r="28" />
        <path d="M55 180a50 48 0 0 1 100 0z" />
        <path d="M200 50h160v20H200zM200 90h160v20H200zM200 130h100v20H200z" />
      </>
    ),
  },
  comment: {
    stacked: true,
    shapes: (
      <>
        <path d="M30 30h230v130H140l-50 45v-45H30z" data-np-block="yellow" />
        <path d="M275 80h95v120h-15v35l-35-35h-45z" />
      </>
    ),
  },
  about: {
    stacked: true,
    wide: "on desktop",
    shapes: (
      <>
        <rect x="420" width="400" height="215" data-np-block="sand" />
        <circle cx="620" cy="95" r="56" />
        <path d="M500 215a120 72 0 0 1 240 0z" data-np-block="orange" />
        <rect x="760" y="25" width="20" height="150" data-np-block="blue" />
        <path d="M760 175h20l-10 28z" />
      </>
    ),
  },
  alone: {
    shapes: (
      <>
        <rect x="30" y="30" width="105" height="130" />
        <rect x="150" y="30" width="105" height="130" data-np-block="amber" />
        <rect x="270" y="30" width="105" height="130" data-np-block="teal" />
        <circle cx="82" cy="82" r="26" className="paper" />
        <path d="M42 160a40 42 0 0 1 80 0z" className="paper" />
        <circle cx="202" cy="82" r="26" />
        <path d="M162 160a40 42 0 0 1 80 0z" />
        <circle cx="322" cy="82" r="26" className="paper" />
        <path d="M282 160a40 42 0 0 1 80 0z" />
      </>
    ),
  },
  "on-a-block": {
    stacked: true,
    wide: "on desktop",
    edge: true,
    shapes: (
      <>
        <path d="M540 0h280v90H640l-40 40V90h-60z" data-np-block="blue" />
        <circle cx="620" cy="45" r="14" />
        <circle cx="680" cy="45" r="14" />
        <circle cx="740" cy="45" r="14" />
      </>
    ),
  },
};

const LargeAvatar = () => (
  <Byline
    avatars={[
      <Avatar key="marc" name="Marc Oyelaran" picture={<img {...marc} alt="" />} />,
      <Avatar key="ines" name="Ines Calloway" />,
    ]}
    authors={["Marc Oyelaran", "Ines Calloway"]}
    date="18 December 2026"
    style={{ maxWidth: 300 }}
  />
);

const sample = (
  <span style={{ display: "flex", alignItems: "center", gap: "var(--np-space-3)" }}>
    <Avatar name="Marc Oyelaran" picture={<img {...marc} alt="" />} size="large" />
    <Avatar name="Ines Calloway" size="large" />
  </span>
);

export default function AvatarPage() {
  return <ComponentPage docs={docs} prints={prints} sample={sample} parts={{ LargeAvatar }} />;
}
