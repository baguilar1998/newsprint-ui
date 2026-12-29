import type { Meta, StoryObj } from "@storybook/react-vite";
import { EveryLook, everyLook } from "../../stories/every-look.tsx";
import { ArticleText } from "../article-text/index.ts";
import { Button } from "../button/index.ts";
import { Heading } from "../heading/index.ts";
import { Text } from "../text/index.ts";
import ActionsExample from "./examples/actions.tsx";
import DetailsExample from "./examples/details.tsx";
import DoubleExample from "./examples/double.tsx";
import LineExample from "./examples/line.tsx";
import OnABlockExample from "./examples/on-a-block.tsx";
import SquaresExample from "./examples/squares.tsx";
import { Separator } from "./index.ts";

const meta = {
  title: "Components/Separator",
  component: Separator,
  argTypes: {
    variant: { control: "inline-radio", options: ["line", "squares", "double"] },
    orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
  },
} satisfies Meta<typeof Separator>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Plain: Story = {};
export const Line: Story = { render: () => <LineExample /> };
export const Squares: Story = { render: () => <SquaresExample /> };
export const Double: Story = { render: () => <DoubleExample /> };
export const Details: Story = { render: () => <DetailsExample /> };
export const Actions: Story = { render: () => <ActionsExample /> };
export const OnABlock: Story = { render: () => <OnABlockExample /> };

export const InAnArticle: Story = {
  parameters: { layout: "fullscreen" },
  render: () => (
    <ArticleText>
      <p>The last ferry left without her. This break is a plain hr.</p>
      <hr />
      <p>In spring, a letter came. This break is a Separator.</p>
      <Separator variant="squares" />
      <p>It said nothing about the money. Below is a thin line.</p>
      <Separator />
      <p>Notes on the text. Below is a double rule.</p>
      <Separator variant="double" />
      <p>First printed in 1931.</p>
    </ArticleText>
  ),
};

export const RightToLeft: Story = {
  render: () => (
    <div dir="rtl" lang="ar" style={{ display: "grid", gap: "var(--np-space-6)" }}>
      <Text>غادرت العبارة الأخيرة بدونها.</Text>
      <Separator variant="squares" />
      <Text size="base" style={{ display: "flex", gap: "var(--np-space-3)" }}>
        <span>١٨ ديسمبر</span>
        <Separator orientation="vertical" />
        <span>٦ دقائق</span>
      </Text>
    </div>
  ),
};

export const EveryState: Story = {
  parameters: everyLook,
  render: () => (
    <EveryLook>
      {(place) => (
        <div style={{ display: "grid", gap: "var(--np-space-6)" }}>
          <Text size="base">{place}</Text>
          <div style={{ display: "grid", gap: "var(--np-space-3)" }}>
            <Text size="base">Shows</Text>
            <Text size="base">Collection</Text>
            <Separator />
            <Text size="base">Shop</Text>
          </div>
          <Text>The last ferry left without her.</Text>
          <Separator variant="squares" />
          <Text>In spring, a letter came.</Text>
          <div style={{ display: "grid", gap: "var(--np-space-3)", paddingBlockStart: "var(--np-space-8)" }}>
            <Separator variant="double" />
            <Heading>Letters</Heading>
            <Text>Our readers answer the critics.</Text>
          </div>
          {(["base", "small"] as const).map((size) => (
            <Text key={size} size={size} tone="soft" style={{ display: "flex", gap: "var(--np-space-3)" }}>
              <span>18 December</span>
              <Separator orientation="vertical" />
              <span>6 min read</span>
            </Text>
          ))}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--np-space-3)" }}>
            <Button>Save</Button>
            <Button>Share</Button>
            <Separator orientation="vertical" />
            <Button variant="text">Remove</Button>
          </div>
        </div>
      )}
    </EveryLook>
  ),
};
