import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ReactNode } from "react";
import { EveryLook, everyLook } from "../../stories/every-look.tsx";
import { Button } from "../button/index.ts";
import { Field } from "../field/index.ts";
import { Text } from "../text/index.ts";
import { TextInput } from "../text-input/index.ts";
import BasicExample from "./examples/basic.tsx";
import CloseTextExample from "./examples/close-text.tsx";
import LongContentExample from "./examples/long-content.tsx";
import NotByClickOutsideExample from "./examples/not-by-click-outside.tsx";
import OnABlockExample from "./examples/on-a-block.tsx";
import OwnRefExample from "./examples/own-ref.tsx";
import QuestionExample from "./examples/question.tsx";
import WithFormExample from "./examples/with-form.tsx";
import { Dialog, DialogActions, type DialogProps } from "./index.ts";

const meta = {
  title: "Components/Dialog",
  component: Dialog,
  args: { title: "The Great Wave" },
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = { render: () => <BasicExample /> };
export const WithForm: Story = { render: () => <WithFormExample /> };
export const Question: Story = { render: () => <QuestionExample /> };
export const LongContent: Story = { render: () => <LongContentExample /> };
export const OwnRef: Story = { render: () => <OwnRefExample /> };
export const NotByClickOutside: Story = { render: () => <NotByClickOutsideExample /> };
export const CloseText: Story = { render: () => <CloseTextExample /> };
export const OnABlock: Story = { render: () => <OnABlockExample /> };

export const OpenFromTheStart: Story = {
  args: {
    open: true,
    children: <Text>Thousands of copies were printed, and no two blues are quite the same.</Text>,
  },
};

const showInPlace = (dialog: HTMLDialogElement | null) => dialog?.setAttribute("open", "");

function InPlace(props: DialogProps) {
  return (
    <Dialog
      {...props}
      ref={showInPlace}
      style={{ position: "static", margin: 0, maxWidth: "100%", maxHeight: "none" }}
    />
  );
}

export const LongWords: Story = {
  render: () => (
    <div style={{ width: 288 }}>
      <InPlace title="Donaudampfschifffahrtsgesellschaft and other very long names" data-np-block="sand">
        <p>Rindfleischetikettierungsüberwachungsaufgabenübertragungsgesetz</p>
        <DialogActions>
          <Button variant="text">Read the whole interview with the printmakers</Button>
          <Button variant="main">Donaudampfschifffahrtskapitän</Button>
        </DialogActions>
      </InPlace>
    </div>
  ),
};

const Backdrop = ({ children }: { children: ReactNode }) => (
  <div
    data-np-scheme=""
    style={{
      display: "grid",
      gridTemplateColumns: "minmax(0, 1fr)",
      gap: "var(--np-space-4)",
      padding: "var(--np-space-4)",
      backgroundColor: "color-mix(in srgb, var(--np-color-field) 85%, var(--np-color-page))",
    }}
  >
    {children}
  </div>
);

export const EveryState: Story = {
  parameters: everyLook,
  render: () => (
    <EveryLook>
      {(place) =>
        place === "On the page" ? (
          <Backdrop>
            <InPlace title="Delete this draft?" role="alertdialog">
              <Text>It has 1,200 words. You cannot get them back.</Text>
              <DialogActions>
                <Button variant="text">Keep it</Button>
                <Button>Save a copy</Button>
                <Button variant="main">Delete the draft</Button>
              </DialogActions>
            </InPlace>
            <InPlace title="Share this story, and tell a friend what you liked">
              <form>
                <Field label="Your email" error="Write an email, such as ines@example.com.">
                  <TextInput defaultValue="ines" />
                </Field>
                <DialogActions>
                  <Button variant="main">Share</Button>
                </DialogActions>
              </form>
            </InPlace>
            <InPlace title="Opening hours">Tuesday to Sunday, 10.00 to 17.00.</InPlace>
          </Backdrop>
        ) : (
          <InPlace title="Written on a block">
            <Text>It keeps the colours of a light page.</Text>
            <DialogActions>
              <Button>Another day</Button>
              <Button variant="main">Book</Button>
            </DialogActions>
          </InPlace>
        )
      }
    </EveryLook>
  ),
};
