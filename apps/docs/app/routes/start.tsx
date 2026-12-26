import { DocPage } from "../doc-page.tsx";
import { Code } from "../mdx.tsx";
import { PageFrame } from "../page-frame.tsx";
import type { Prints } from "../print.tsx";
import source from "../start/first-article.tsx?raw";
import Start from "../start.mdx";

const colours = ["yellow", "pink", "blue", "orange", "green", "stone", "teal", "lime", "amber", "sand"];

const tiles = [
  <path key="quarter" d="M0 0h200a200 200 0 0 1-200 200z" />,
  <circle key="circle" cx="100" cy="100" r="70" />,
  <path key="half" d="M0 100a100 100 0 0 1 200 0z" />,
  <path key="lines" d="M0 20h200v24H0zM0 88h200v24H0zM0 156h200v24H0z" />,
  <path key="corner" d="M0 0l200 200H0z" />,
  <path key="arch" d="M30 200v-100a70 70 0 0 1 140 0v100z" />,
  <path key="square" d="M60 60h80v80H60z" />,
];

const prints: Prints = {
  palette: {
    shapes: Array.from({ length: 18 }, (_, index) => {
      const x = (index % 6) * 200;
      const y = Math.floor(index / 6) * 200;
      return (
        <g key={`${x} ${y}`} transform={`translate(${x} ${y})`}>
          <rect width="200" height="200" data-np-block={colours[(index * 3) % colours.length]} />
          {tiles[(index * 2) % tiles.length]}
        </g>
      );
    }),
  },
};

const FirstArticle = () => (
  <Code>
    <code>{source.trim()}</code>
  </Code>
);

const FirstArticleFrame = () => <PageFrame path="/start" name="Your first article" />;

export default function StartPage() {
  return <DocPage text={Start} prints={prints} parts={{ FirstArticle, FirstArticleFrame }} />;
}
