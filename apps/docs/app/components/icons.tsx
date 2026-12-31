import docs from "docs-of:icons";
import {
  AlertIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  Button,
  CalendarIcon,
  CheckIcon,
  ChevronDownIcon,
  CloseIcon,
  SearchIcon,
  ShareIcon,
  ZoomInIcon,
  ZoomOutIcon,
} from "newsprint-ui";
import { ComponentPage } from "../component-page.tsx";
import type { Prints } from "../print.tsx";

const prints: Prints = {
  poster: {
    shapes: (
      <>
        <rect width="1200" height="600" data-np-block="yellow" />
        <rect x="900" width="300" height="300" className="paper" />
        <rect x="600" y="300" width="300" height="300" data-np-block="pink" />
        <circle cx="750" cy="150" r="110" />
        <path d="M900 600V300h300z" data-np-block="blue" />
        <path d="M940 40h220v220z" data-np-block="orange" />
      </>
    ),
  },
  "in-a-button": {
    shapes: (
      <>
        <circle cx="85" cy="125" r="60" data-np-block="orange" />
        <rect x="170" y="65" width="230" height="120" data-np-block="blue" />
      </>
    ),
  },
  size: {
    stacked: true,
    shapes: (
      <>
        <path d="M400 0v230H170z" data-np-block="green" />
        <path d="M150 170v60H90z" />
      </>
    ),
  },
  alone: {
    shapes: (
      <>
        <rect width="400" height="400" data-np-block="sand" />
        <circle cx="285" cy="110" r="38" />
      </>
    ),
  },
};

const LargeIcon = () => <ShareIcon width="4rem" height="4rem" />;

const sample = (
  <>
    <Button>
      <SearchIcon />
      Search
    </Button>
    <div>
      <CloseIcon /> <CheckIcon /> <AlertIcon />
    </div>
  </>
);

const icons = [
  { name: "CloseIcon", Icon: CloseIcon, use: "Closing or removing something" },
  { name: "SearchIcon", Icon: SearchIcon, use: "Opening a search, or sending one" },
  { name: "ZoomInIcon", Icon: ZoomInIcon, use: "Looking closer at a picture" },
  { name: "ZoomOutIcon", Icon: ZoomOutIcon, use: "Seeing more of a picture at once" },
  { name: "ShareIcon", Icon: ShareIcon, use: "Sharing a page or a picture" },
  { name: "ChevronDownIcon", Icon: ChevronDownIcon, use: "Something that opens below" },
  { name: "ArrowLeftIcon", Icon: ArrowLeftIcon, use: "Going to the page or month before" },
  { name: "ArrowRightIcon", Icon: ArrowRightIcon, use: "Going to the next page or month" },
  { name: "CalendarIcon", Icon: CalendarIcon, use: "Choosing a date" },
  { name: "CheckIcon", Icon: CheckIcon, use: "Something that is done, chosen or included" },
  { name: "AlertIcon", Icon: AlertIcon, use: "A mistake or a warning" },
];

function EveryIcon() {
  return (
    <table>
      <thead>
        <tr>
          <th>Icon</th>
          <th>Use it for</th>
        </tr>
      </thead>
      <tbody>
        {icons.map(({ name, Icon, use }) => (
          <tr key={name}>
            <th scope="row">
              <Icon width="2rem" height="2rem" style={{ marginRight: "var(--np-space-4)", verticalAlign: "middle" }} />{" "}
              <code>{name}</code>
            </th>
            <td>{use}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function IconsPage() {
  return <ComponentPage docs={docs} prints={prints} sample={sample} parts={{ EveryIcon, LargeIcon }} />;
}
