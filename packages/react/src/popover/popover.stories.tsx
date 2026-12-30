import type { Meta, StoryObj } from "@storybook/react-vite";
import { useId, useRef } from "react";
import { EveryLook, everyLook } from "../../stories/every-look.tsx";
import { ArticleText } from "../article-text/index.ts";
import { Button } from "../button/index.ts";
import { Dialog } from "../dialog/index.ts";
import { Text } from "../text/index.ts";
import AccountExample from "./examples/account.tsx";
import ExplainExample from "./examples/explain.tsx";
import FootnoteExample from "./examples/footnote.tsx";
import OnABlockExample from "./examples/on-a-block.tsx";
import OtherLanguageExample from "./examples/other-language.tsx";
import ShareExample from "./examples/share.tsx";
import WordExample from "./examples/word.tsx";
import { Footnote, Popover, type PopoverProps } from "./index.ts";

const meta = {
  title: "Components/Popover",
  component: Popover,
  args: { id: "popover", label: "Share this story" },
} satisfies Meta<typeof Popover>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Share: Story = { render: () => <ShareExample /> };
export const Account: Story = { parameters: { layout: "fullscreen" }, render: () => <AccountExample /> };
export const Source: Story = { parameters: { layout: "fullscreen" }, render: () => <FootnoteExample /> };
export const Word: Story = { render: () => <WordExample /> };
export const Explain: Story = { render: () => <ExplainExample /> };
export const OnABlock: Story = { render: () => <OnABlockExample /> };
export const OtherLanguage: Story = { render: () => <OtherLanguageExample /> };

const paragraph =
  "The colour was made by accident in 1704, from potash that had already been used once. Painters had waited two hundred years for a blue that was strong, cheap and did not fade.";

export const ManyWords: Story = {
  render: () => (
    <>
      <Button popoverTarget="long">Read all of it</Button>
      <Popover id="long" label="All of it">
        {[1, 2, 3, 4, 5, 6].map((number) => (
          <p key={number}>{paragraph}</p>
        ))}
        <a href="#end">The end</a>
      </Popover>
    </>
  ),
};

export const InAStory: Story = {
  parameters: { layout: "fullscreen" },
  render: () => (
    <ArticleText>
      <p>
        Few people had seen{" "}
        <Footnote word="pictures of the floating world, printed from cherry wood">
          Prints of actors, travel and city life, made from about 1670 to 1900.
        </Footnote>
        , before the ships came. {paragraph}
        <Footnote number={1}>
          Bartoll, <a href="#source">The early use of Prussian blue</a>, 2008.
        </Footnote>
      </p>
      <p>
        {paragraph}
        <Footnote number={2}>Donaudampfschifffahrtsgesellschaftskapitänsmützenabzeichen, 1911.</Footnote>
        <Footnote number={3}>The same, page 12.</Footnote>
      </p>
    </ArticleText>
  ),
};

function DialogExample() {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <Button onClick={() => dialog.current?.showModal()}>Buy a print</Button>
      <Dialog ref={dialog} title="Buy a print">
        <Text>
          Printed on <Footnote word="washi">Japanese paper, made from the bark of the mulberry.</Footnote> in an edition
          of forty.
        </Text>
        <Button popoverTarget="sizes">Sizes</Button>
        <Popover id="sizes" label="Sizes">
          <p>26 by 38cm, without the frame.</p>
        </Popover>
      </Dialog>
    </>
  );
}

export const InADialog: Story = { render: () => <DialogExample /> };

const InPlace = (props: Omit<PopoverProps, "id">) => (
  <Popover {...props} id={useId()} style={{ position: "static", display: "block", margin: 0 }} />
);

export const EveryState: Story = {
  parameters: everyLook,
  render: () => (
    <EveryLook>
      {(place) => (
        <div style={{ display: "grid", gap: "var(--np-space-4)" }}>
          <Text>
            Made in Berlin
            <Footnote number={1} label={`${place}, note`}>
              Bartoll, 2008.
            </Footnote>
            , and loved by the makers of <Footnote word="ukiyo-e">Pictures of the floating world.</Footnote>.
          </Text>
          <InPlace label="Rows">
            <ul>
              <li>
                <a href="#saved" aria-current="page">
                  Saved stories
                </a>
              </li>
              <li>
                <a href="#letters" className="is-hover">
                  Newsletters
                </a>
              </li>
              <li>
                <a href="#settings" className="is-focus">
                  Settings
                </a>
              </li>
              <li>
                <button type="button">Sign out</button>
              </li>
            </ul>
          </InPlace>
          <InPlace label="Words">
            <p>We call you only if a show is cancelled.</p>
            <p>
              Read <a href="#privacy">what we keep</a>.
            </p>
          </InPlace>
        </div>
      )}
    </EveryLook>
  ),
};
