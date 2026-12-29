import type { Meta, StoryObj } from "@storybook/react-vite";
import { type ReactNode, useId } from "react";
import { EveryLook, everyLook } from "../../stories/every-look.tsx";
import { ArticleText } from "../article-text/index.ts";
import { Button } from "../button/index.ts";
import { Checkbox } from "../checkbox/index.ts";
import { DialogActions } from "../dialog/index.ts";
import { FieldGroup } from "../field/index.ts";
import { Text } from "../text/index.ts";
import ContentsExample from "./examples/contents.tsx";
import FiltersExample from "./examples/filters.tsx";
import MenuExample from "./examples/menu.tsx";
import OnABlockExample from "./examples/on-a-block.tsx";
import OtherLanguageExample from "./examples/other-language.tsx";
import SavedStoriesExample from "./examples/saved-stories.tsx";
import { Drawer, type DrawerProps } from "./index.ts";

const meta = {
  title: "Components/Drawer",
  component: Drawer,
  args: { title: "Menu" },
} satisfies Meta<typeof Drawer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Menu: Story = { parameters: { layout: "fullscreen" }, render: () => <MenuExample /> };
export const Filters: Story = { render: () => <FiltersExample /> };
export const SavedStories: Story = { render: () => <SavedStoriesExample /> };
export const OnABlock: Story = { render: () => <OnABlockExample /> };
export const OtherLanguage: Story = { render: () => <OtherLanguageExample /> };

const parts = [
  ["berlin", "A mistake in Berlin"],
  ["ships", "How the colour came to Japan by ship"],
  ["wave", "Under the wave"],
  ["today", "What is left of it today"],
] as const;

export const Contents: Story = {
  render: () => (
    <>
      <ContentsExample />
      <ArticleText>
        {parts.map(([id, title]) => (
          <section key={id}>
            <h2 id={id}>{title}</h2>
            {[1, 2, 3, 4].map((paragraph) => (
              <p key={paragraph}>
                The colour was made by accident in 1704, from potash that had already been used once. Painters had
                waited two hundred years for a blue that was strong, cheap and did not fade, and within ten years they
                had it from Paris to Edo. <a href="#today">Read what is left of it.</a>
              </p>
            ))}
          </section>
        ))}
      </ArticleText>
    </>
  ),
};

export const OpenFromTheStart: Story = {
  args: {
    open: true,
    side: "start",
    children: <Text>It is on the page, open, before anyone presses a button.</Text>,
  },
};

const showInPlace = (drawer: HTMLDialogElement | null) => drawer?.setAttribute("open", "");

function InPlace({ height = "auto", ...props }: DrawerProps & { height?: number | string }) {
  return (
    <Drawer
      {...props}
      ref={showInPlace}
      style={{ position: "static", height, maxWidth: "100%", marginInlineStart: props.side === "start" ? 0 : "auto" }}
    />
  );
}

export const LongWords: Story = {
  render: () => (
    <div style={{ width: 276 }}>
      <InPlace title="Donaudampfschifffahrtsgesellschaft and other very long names" data-np-block="sand">
        <nav aria-label="Long words">
          <ul>
            <li>
              <a href="#law">Rindfleischetikettierungsüberwachungsaufgabenübertragungsgesetz</a>
            </li>
            <li>
              <a href="#talks">Talks with printmakers who still cut their own cherry wood</a>
            </li>
          </ul>
        </nav>
        <DialogActions>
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
      backgroundColor: "color-mix(in srgb, var(--np-color-field) 85%, var(--np-color-page))",
    }}
  >
    {children}
  </div>
);

const MenuLinks = ({ label }: { label: string }) => (
  <nav aria-label={`${label} ${useId()}`}>
    <ul>
      <li>
        <a href="#stories" aria-current="page">
          Stories
        </a>
      </li>
      <li>
        <a href="#works" className="is-hover">
          Works
        </a>
      </li>
      <li>
        <a href="#shows" className="is-focus">
          Shows
        </a>
      </li>
    </ul>
    <ul>
      <li>
        <a href="#newsletter">Newsletter</a>
      </li>
      <li>
        <a href="#about">About Proof</a>
      </li>
    </ul>
  </nav>
);

const StoryParts = () => (
  <nav aria-label={`Parts of this story ${useId()}`}>
    <ol>
      {parts.map(([id, title]) => (
        <li key={id}>
          <a href={`#${id}`}>{title}</a>
        </li>
      ))}
    </ol>
  </nav>
);

export const EveryState: Story = {
  parameters: everyLook,
  render: () => (
    <EveryLook>
      {(place) =>
        place === "On the page" ? (
          <Backdrop>
            <InPlace title="Menu">
              <MenuLinks label="All sections" />
            </InPlace>
            <InPlace title="In this story" side="start">
              <StoryParts />
            </InPlace>
            <InPlace title="Filters" height={480}>
              <form>
                <FieldGroup label="Technique">
                  <Checkbox defaultChecked>Woodcut</Checkbox>
                  <Checkbox>Etching</Checkbox>
                </FieldGroup>
                <DialogActions>
                  <Button variant="text">Clear all</Button>
                  <Button variant="main">Show the works</Button>
                </DialogActions>
              </form>
            </InPlace>
          </Backdrop>
        ) : (
          <InPlace title="Menu" data-np-block="pink">
            <MenuLinks label="All sections, on a block" />
          </InPlace>
        )
      }
    </EveryLook>
  ),
};
