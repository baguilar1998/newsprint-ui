import type { Meta, StoryObj } from "@storybook/react-vite";
import { EveryLook, everyLook } from "../../stories/every-look.tsx";
import { Avatar } from "../avatar/index.ts";
import { Button } from "../button/index.ts";
import { StoryLabel } from "../story-label/index.ts";
import BasicExample from "./examples/basic.tsx";
import OnABlockExample from "./examples/on-a-block.tsx";
import OtherLanguageExample from "./examples/other-language.tsx";
import SeveralAuthorsExample from "./examples/several-authors.tsx";
import WithAvatarsExample from "./examples/with-avatars.tsx";
import WithLinksExample from "./examples/with-links.tsx";
import WithMoreLinesExample from "./examples/with-more-lines.tsx";
import { Byline } from "./index.ts";

const meta = {
  title: "Components/Byline",
  component: Byline,
  args: { authors: "Ines Calloway", date: "18 December 2026" },
  argTypes: { authors: { control: "text" }, date: { control: "text" } },
} satisfies Meta<typeof Byline>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = { render: () => <BasicExample /> };
export const SeveralAuthors: Story = { render: () => <SeveralAuthorsExample /> };
export const WithLinks: Story = { render: () => <WithLinksExample /> };
export const WithMoreLines: Story = { render: () => <WithMoreLinesExample /> };
export const OtherLanguage: Story = { render: () => <OtherLanguageExample /> };
export const WithAvatars: Story = { render: () => <WithAvatarsExample /> };
export const OnABlock: Story = { render: () => <OnABlockExample /> };
export const NoWordForBy: Story = { args: { byText: "" } };
export const OnlyADate: Story = { args: { authors: undefined } };

export const LongWords: Story = {
  render: () => (
    <div style={{ width: 200 }}>
      <Byline
        authors={[
          <a key="long" href="#long">
            Wolfeschlegelsteinhausenbergerdorff-Calloway
          </a>,
          <a key="marc" href="#marc">
            Marc Oyelaran
          </a>,
          <a key="tomas" href="#tomas">
            Tomas Adeyemi
          </a>,
        ]}
        date="Wednesday 18 December 2026, changed on Thursday"
      >
        <p>Donaudampfschifffahrtsgesellschaft</p>
        <div>
          <Button>Save</Button>
          <Button>Share</Button>
          <Button>Listen</Button>
        </div>
      </Byline>
    </div>
  ),
};

export const EveryState: Story = {
  parameters: everyLook,
  render: () => (
    <EveryLook>
      {(place) => (
        <div style={{ display: "grid", gap: "var(--np-space-8)" }}>
          <Byline
            authors={[
              <a key="rest" href="#rest">
                Ines Calloway
              </a>,
              <a key="hover" href="#hover" className="is-hover">
                Hover
              </a>,
              <a key="focus" href="#focus" className="is-focus">
                Focus
              </a>,
              <a key="both" href="#both" className="is-hover is-focus">
                Hover and focus
              </a>,
              <a key="pressed" href="#pressed" className="is-pressed">
                Pressed
              </a>,
            ]}
            date={<time dateTime="2026-12-18">18 December 2026</time>}
          >
            <p>
              <StoryLabel block="pink">Textiles</StoryLabel>, 6 minute read
            </p>
            <div>
              <Button>Save</Button>
              <Button>Share</Button>
            </div>
          </Byline>
          <Byline authors="Marc Oyelaran" date={place} />
          <Byline avatars={<Avatar name="Marc Oyelaran" />} authors="Marc Oyelaran" date={place} />
        </div>
      )}
    </EveryLook>
  ),
};
