import type { Meta, StoryObj } from "@storybook/react-vite";
import { EveryLook, everyLook } from "../../stories/every-look.tsx";
import { Button } from "../button/index.ts";
import { Text } from "../text/index.ts";
import AloneExample from "./examples/alone.tsx";
import InAButtonExample from "./examples/in-a-button.tsx";
import SizeExample from "./examples/size.tsx";
import {
  AlertIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  CalendarIcon,
  CheckIcon,
  ChevronDownIcon,
  CloseIcon,
  SearchIcon,
  ShareIcon,
  ZoomInIcon,
  ZoomOutIcon,
} from "./index.ts";

const icons = [
  { name: "CloseIcon", Icon: CloseIcon },
  { name: "SearchIcon", Icon: SearchIcon },
  { name: "ZoomInIcon", Icon: ZoomInIcon },
  { name: "ZoomOutIcon", Icon: ZoomOutIcon },
  { name: "ShareIcon", Icon: ShareIcon },
  { name: "ChevronDownIcon", Icon: ChevronDownIcon },
  { name: "ArrowLeftIcon", Icon: ArrowLeftIcon },
  { name: "ArrowRightIcon", Icon: ArrowRightIcon },
  { name: "CalendarIcon", Icon: CalendarIcon },
  { name: "CheckIcon", Icon: CheckIcon },
  { name: "AlertIcon", Icon: AlertIcon },
];

const meta = { title: "Components/Icons" } satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const row = { display: "flex", flexWrap: "wrap", gap: "var(--np-space-4)", alignItems: "center" } as const;

export const EveryIcon: Story = {
  render: () => (
    <ul
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(10rem, 1fr))",
        gap: "var(--np-space-8) var(--np-space-4)",
        margin: 0,
        padding: 0,
        listStyle: "none",
      }}
    >
      {icons.map(({ name, Icon }) => (
        <li key={name}>
          <Icon width="6rem" height="6rem" />
          <Text size="small">{name}</Text>
        </li>
      ))}
    </ul>
  ),
};

export const InAButton: Story = { render: () => <InAButtonExample /> };
export const Size: Story = { render: () => <SizeExample /> };
export const Alone: Story = { render: () => <AloneExample /> };

export const EveryState: Story = {
  parameters: everyLook,
  render: () => (
    <EveryLook>
      {(place) => (
        <div style={{ display: "grid", gap: "var(--np-space-4)" }}>
          <Text size="base">{place}</Text>
          {(["1.25em", "1.5rem", "3rem"] as const).map((size) => (
            <div key={size} style={row}>
              {icons.map(({ name, Icon }) => (
                <Icon key={name} width={size} height={size} />
              ))}
            </div>
          ))}
          <div style={row}>
            <Button variant="main">
              <SearchIcon />
              Search
            </Button>
            <Button>
              <ShareIcon />
              Share
            </Button>
            <Button>
              Sort by
              <ChevronDownIcon />
            </Button>
          </div>
          {(["small", "base", "reading", "large"] as const).map((size) => (
            <Text key={size} size={size}>
              <AlertIcon /> Closed on Mondays
            </Text>
          ))}
        </div>
      )}
    </EveryLook>
  ),
};
