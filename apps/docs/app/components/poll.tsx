import docs from "docs-of:poll";
import { Poll } from "newsprint-ui";
import { ComponentPage } from "../component-page.tsx";
import type { Prints } from "../print.tsx";

const prints: Prints = {
  poster: {
    shapes: (
      <>
        <rect width="1200" height="600" data-np-block="blue" />
        <rect x="690" y="0" width="70" height="120" />
        <rect x="790" y="0" width="70" height="400" data-np-block="orange" />
        <rect x="890" y="0" width="70" height="80" />
        <rect x="990" y="0" width="70" height="520" data-np-block="yellow" />
        <rect x="1090" y="0" width="70" height="260" data-np-block="pink" />
      </>
    ),
  },
  start: {
    stacked: true,
    shapes: (
      <>
        <path d="M80 76h110V16H80z" data-np-block="green" />
        <path d="M210 76h110V16H210z" data-np-block="pink" />
        <path d="M80 76h240v12H80z" />
        <path d="M110 46l16 14 32-30" fill="none" stroke="#171717" strokeWidth="8" />
        <path d="M250 32l30 30m0-30l-30 30" fill="none" stroke="#171717" strokeWidth="8" />
      </>
    ),
  },
  voted: {
    stacked: true,
    shapes: (
      <>
        <rect x="290" width="26" height="74" data-np-block="orange" />
        <rect x="322" width="26" height="46" data-np-block="yellow" />
        <rect x="354" width="26" height="20" data-np-block="blue" />
      </>
    ),
  },
  closed: {
    stacked: true,
    shapes: (
      <>
        <path d="M300 0h36v54a18 18 0 0 1-36 0z" data-np-block="yellow" />
        <path d="M346 0h36v54a18 18 0 0 1-36 0z" data-np-block="yellow" />
      </>
    ),
  },
  sending: {
    stacked: true,
    shapes: (
      <>
        <path d="M110 10h180v70H110z" data-np-block="lime" />
        <path d="M110 10h180l-90 46z" />
      </>
    ),
  },
  "results-first": {
    stacked: true,
    shapes: (
      <>
        <path d="M80 50a130 90 0 0 1 240 0 130 90 0 0 1-240 0z" data-np-block="teal" />
        <circle cx="200" cy="50" r="30" />
        <circle cx="200" cy="50" r="10" className="paper" />
      </>
    ),
  },
  "on-a-block": {
    stacked: true,
    edge: true,
    shapes: (
      <>
        <rect width="400" height="400" data-np-block="sand" />
        <circle cx="200" cy="40" r="60" data-np-block="orange" />
      </>
    ),
  },
  "other-words": {
    stacked: true,
    shapes: (
      <>
        <rect x="90" y="0" width="70" height="90" data-np-block="blue" />
        <rect x="165" y="0" width="70" height="90" />
        <rect x="240" y="0" width="70" height="90" data-np-block="pink" />
      </>
    ),
  },
};

const options = [
  { value: "words", label: "Words", votes: 1204 },
  { value: "art", label: "Art", votes: 1893 },
];

function LargePoll() {
  return <Poll question="Words or art?" options={options} onVote={() => {}} />;
}

const sample = <Poll question="Words or art?" options={options} voted="words" />;

export default function PollPage() {
  return <ComponentPage docs={docs} prints={prints} sample={sample} parts={{ LargePoll }} />;
}
