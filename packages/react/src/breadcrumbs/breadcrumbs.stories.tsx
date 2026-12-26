import type { Meta, StoryObj } from "@storybook/react-vite";
import { useId } from "react";
import { EveryLook, everyLook } from "../../stories/every-look.tsx";
import BasicExample from "./examples/basic.tsx";
import LongPathExample from "./examples/long-path.tsx";
import OnABlockExample from "./examples/on-a-block.tsx";
import OtherLanguageExample from "./examples/other-language.tsx";
import WithoutCurrentExample from "./examples/without-current.tsx";
import { Breadcrumbs } from "./index.ts";

const meta = {
  title: "Components/Breadcrumbs",
  component: Breadcrumbs,
} satisfies Meta<typeof Breadcrumbs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = { render: () => <BasicExample /> };
export const WithoutCurrent: Story = { render: () => <WithoutCurrentExample /> };
export const LongPath: Story = { render: () => <LongPathExample /> };
export const OnABlock: Story = { render: () => <OnABlockExample /> };
export const OtherLanguage: Story = { render: () => <OtherLanguageExample /> };

export const RightToLeft: Story = {
  render: () => (
    <div dir="rtl" lang="ar">
      <Breadcrumbs label="مسار التنقل" current="تحت الموجة قبالة كاناغاوا">
        <a href="#works">أعمال</a>
        <a href="#prints">مطبوعات</a>
        <a href="#ukiyo-e" lang="en" dir="ltr">
          Ukiyo-e
        </a>
        <a href="#hokusai" lang="en" dir="ltr">
          Hokusai (1760–1849)
        </a>
      </Breadcrumbs>
    </div>
  ),
};

export const LongWords: Story = {
  render: () => (
    <div style={{ width: 240 }}>
      <Breadcrumbs current="Donaudampfschifffahrtsgesellschaftskapitän">
        <a href="#art">Art</a>
        <a href="#long">Rindfleischetikettierungsüberwachung</a>
        <a href="#century">Printing in the nineteenth century, in Japan and Europe</a>
      </Breadcrumbs>
    </div>
  ),
};

function EveryLink({ place }: { place: string }) {
  return (
    <Breadcrumbs label={`${place} ${useId()}`} current="This page">
      <a href="#rest">At rest</a>
      <a href="#hover" className="is-hover">
        Hover
      </a>
      <a href="#focus" className="is-focus">
        Focus
      </a>
      <a href="#pressed" className="is-pressed">
        Pressed
      </a>
      <a href="#both" className="is-hover is-focus">
        Hover and focus together
      </a>
      <span>Not a link</span>
    </Breadcrumbs>
  );
}

export const EveryState: Story = {
  parameters: everyLook,
  render: () => <EveryLook>{(place) => <EveryLink place={place} />}</EveryLook>,
};
