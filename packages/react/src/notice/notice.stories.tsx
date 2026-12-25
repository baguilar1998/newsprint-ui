import type { Meta, StoryObj } from "@storybook/react-vite";
import type { CSSProperties } from "react";
import { EveryLook, everyLook } from "../../stories/every-look.tsx";
import { Text } from "../text/index.ts";
import { TextLink } from "../text-link/index.ts";
import ErrorExample from "./examples/error.tsx";
import IconTextExample from "./examples/icon-text.tsx";
import NoteExample from "./examples/note.tsx";
import SmallExample from "./examples/small.tsx";
import SuccessExample from "./examples/success.tsx";
import { Notice } from "./index.ts";

const meta = {
  title: "Components/Notice",
  component: Notice,
  args: { children: "This show is sold out." },
  argTypes: {
    variant: { control: "inline-radio", options: ["note", "success", "error"] },
    size: { control: "inline-radio", options: ["base", "small"] },
  },
} satisfies Meta<typeof Notice>;

export default meta;
type Story = StoryObj<typeof meta>;

const stack: CSSProperties = { display: "grid", gap: "var(--np-space-4)", justifyItems: "start" };
const full: CSSProperties = { justifySelf: "stretch" };

export const Plain: Story = {};
export const Note: Story = { render: () => <NoteExample /> };
export const ErrorMessage: Story = { render: () => <ErrorExample /> };
export const SuccessAfterAClick: Story = {
  render: () => (
    <div style={stack}>
      <SuccessExample />
    </div>
  ),
};
export const SmallAfterAClick: Story = {
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--np-space-3)", alignItems: "center" }}>
      <SmallExample />
    </div>
  ),
};

export const InAnotherLanguage: Story = { render: () => <IconTextExample /> };

export const LongWords: Story = {
  render: () => (
    <div style={{ width: 288 }}>
      <Notice variant="error">
        <p>Two things need another look before this story can be published:</p>
        <ul>
          <li>
            <TextLink href="#title">The title is missing</TextLink>
          </li>
          <li>Donaudampfschifffahrtsgesellschaftskapitän is not a topic we know</li>
        </ul>
      </Notice>
    </div>
  ),
};

export const EveryState: Story = {
  parameters: everyLook,
  render: () => (
    <EveryLook>
      {(place) => (
        <div style={stack}>
          <Text size="base">{place}</Text>
          <Notice style={full}>
            <strong>Correction:</strong> an earlier version gave the wrong year. See{" "}
            <TextLink href="#notes">the notes</TextLink>.
          </Notice>
          <Notice variant="success" style={full}>
            Your story is saved.
          </Notice>
          <Notice variant="error" style={full}>
            We could not send your letter. Try again in a moment.
          </Notice>
          <Notice size="small">Opens again on 16 January.</Notice>
          <Notice variant="success" size="small">
            Saved
          </Notice>
          <Notice variant="error" size="small">
            That did not work. Try again.
          </Notice>
        </div>
      )}
    </EveryLook>
  ),
};
