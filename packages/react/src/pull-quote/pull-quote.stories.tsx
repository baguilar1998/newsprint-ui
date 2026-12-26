import type { Meta, StoryObj } from "@storybook/react-vite";
import { EveryLook, everyLook } from "../../stories/every-look.tsx";
import BasicExample from "./examples/basic.tsx";
import BlockExample from "./examples/block.tsx";
import LongExample from "./examples/long.tsx";
import RepeatedExample from "./examples/repeated.tsx";
import SourceExample from "./examples/source.tsx";
import { PullQuote } from "./index.ts";

const colours = ["blue", "pink", "orange", "stone", "green", "yellow", "lime", "sand", "amber", "teal"];
const words = "The blue is what made the distance possible.";

const meta = {
  title: "Components/PullQuote",
  component: PullQuote,
  args: { children: words },
  argTypes: { block: { control: "select", options: ["", ...colours] }, source: { control: "text" } },
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof PullQuote>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = { render: () => <BasicExample /> };
export const WithSource: Story = { render: () => <SourceExample /> };
export const Colour: Story = { render: () => <BlockExample /> };
export const LongQuote: Story = { render: () => <LongExample /> };
export const RepeatsTheArticle: Story = {
  render: () => (
    <div style={{ display: "grid", gap: "var(--np-space-6)", padding: "var(--np-layout-margin)" }}>
      <RepeatedExample />
    </div>
  ),
};

export const EveryColour: Story = {
  render: () => (
    <div style={{ display: "grid", gap: "var(--np-space-6)" }}>
      <PullQuote source="The theme's own colour">{words}</PullQuote>
      {colours.map((colour) => (
        <PullQuote key={colour} block={colour} source={colour}>
          {words}
        </PullQuote>
      ))}
    </div>
  ),
};

export const Narrow: Story = {
  render: () => (
    <div style={{ display: "grid", gap: "var(--np-space-6)", width: 288 }}>
      <PullQuote block="teal">{words}</PullQuote>
      <SourceExample />
      <LongExample />
    </div>
  ),
};

export const LongWords: Story = {
  render: () => (
    <div style={{ width: 288 }}>
      <PullQuote block="stone" source="Rindfleischetikettierungsüberwachungsaufgabenübertragungsgesetz">
        Donaudampfschifffahrtsgesellschaft is one word.
      </PullQuote>
    </div>
  ),
};

export const RightToLeft: Story = {
  render: () => (
    <PullQuote block="amber" dir="rtl" lang="ar" source="إيناس كالواي">
      الأزرق هو ما جعل المسافة ممكنة.
    </PullQuote>
  ),
};

export const Wall: Story = {
  render: () => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 20rem), 1fr))",
        gap: "var(--np-layout-gutter)",
      }}
    >
      <PullQuote block="lime" source="Dev, on the Margarita">
        “Made four. Then made four more.”
      </PullQuote>
      <PullQuote block="amber" source="Mira, on the Paper Plane">
        “I came for the salt and stayed for the lime.”
      </PullQuote>
      <PullQuote block="teal" source="Juno, on the Garden Gimlet">
        “Lovely, but I would take the syrup down a touch, and add one more slice of cucumber.”
      </PullQuote>
    </div>
  ),
};

const link = (state?: string) => (
  <>
    Ruth Abara, in{" "}
    <a className={state} href="#letters">
      Letters
    </a>
  </>
);

export const EveryState: Story = {
  parameters: everyLook,
  render: () => (
    <EveryLook>
      {(place) =>
        place === "On a block" ? (
          <PullQuote block="yellow" source="On another block">
            {words}
          </PullQuote>
        ) : (
          <div style={{ display: "grid", gap: "var(--np-space-6)" }}>
            <PullQuote>{words}</PullQuote>
            <PullQuote block="blue" source={link()}>
              {words}
            </PullQuote>
            <PullQuote block="pink" source={link("is-hover")}>
              Link, hover
            </PullQuote>
            <PullQuote block="green" source={link("is-focus")}>
              Link, focus
            </PullQuote>
            <PullQuote block="orange" source={link("is-pressed")}>
              Link, pressed
            </PullQuote>
            <LongExample />
          </div>
        )
      }
    </EveryLook>
  ),
};
