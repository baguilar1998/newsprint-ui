import type { Meta, StoryObj } from "@storybook/react-vite";
import { type CSSProperties, useId } from "react";
import { EveryLook, everyLook } from "../../stories/every-look.tsx";
import { Button } from "../button/index.ts";
import { Heading } from "../heading/index.ts";
import { IconButton } from "../icon-button/index.ts";
import { SearchIcon } from "../icons/index.ts";
import ActionsExample from "./examples/actions.tsx";
import BasicExample from "./examples/basic.tsx";
import DarkExample from "./examples/dark.tsx";
import LogoExample from "./examples/logo.tsx";
import ManyLinksExample from "./examples/many-links.tsx";
import OnABlockExample from "./examples/on-a-block.tsx";
import SkipLinkExample from "./examples/skip-link.tsx";
import { SiteHeader } from "./index.ts";

const meta = {
  title: "Components/Site header",
  component: SiteHeader,
  args: { name: <a href="#front">Proof</a> },
  argTypes: { name: { control: false }, actions: { control: false } },
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof SiteHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = { render: () => <BasicExample /> };
export const WithActions: Story = { render: () => <ActionsExample /> };
export const WithALogo: Story = { render: () => <LogoExample /> };
export const ManyLinks: Story = { render: () => <ManyLinksExample /> };
export const OnABlock: Story = { render: () => <OnABlockExample /> };
export const Dark: Story = { render: () => <DarkExample /> };
export const WithSkipLink: Story = {
  render: () => (
    <>
      <SkipLinkExample />
      <main id="content" tabIndex={-1} style={{ padding: "var(--np-space-6) var(--np-layout-margin)" }}>
        <Heading level={1}>The blue that came from Berlin</Heading>
      </main>
    </>
  ),
};

export const WithSignOut: Story = {
  args: {
    children: (
      <>
        <a href="#stories">Stories</a>
        <a href="#saved" aria-current="page">
          Saved
        </a>
        <form action="#signed-out">
          <Button type="submit" variant="text">
            Sign out
          </Button>
        </form>
      </>
    ),
  },
};

export const OnlyAName: Story = {};

export const LongWords: Story = {
  args: {
    name: <a href="#front">The Quarterly Review of Druckgrafikwissenschaft</a>,
    lang: "de",
    label: "Hauptmenü",
    actions: (
      <>
        <IconButton label="Suche" variant="text">
          <SearchIcon />
        </IconButton>
        <Button>Anmelden</Button>
      </>
    ),
    children: (
      <>
        <a href="#exhibitions">Sonderausstellungen und Veranstaltungen</a>
        <a href="#ship" aria-current="page">
          Donaudampfschifffahrtsgesellschaft
        </a>
        <a href="#shop">Laden</a>
      </>
    ),
  },
};

const fullWidth: CSSProperties = { marginInline: "calc(-1 * var(--np-layout-margin))" };

function States({ place }: { place: string }) {
  const id = useId();
  return (
    <SiteHeader
      style={fullWidth}
      name={<a href="#front">Proof</a>}
      label={`${place} ${id}`}
      actions={
        <>
          <a href="#sign-in">Sign in</a>
          <Button>Subscribe</Button>
        </>
      }
    >
      <a href="#rest">At rest</a>
      <a href="#hover" className="is-hover">
        Hover
      </a>
      <a href="#focus" className="is-focus">
        Focus
      </a>
      <a href="#current" aria-current="page">
        Current page
      </a>
      <a href="#section" aria-current="true">
        Current section
      </a>
      <a href="#current-hover" aria-current="page" className="is-hover">
        Current and hover
      </a>
      <a href="#current-focus" aria-current="page" className="is-focus is-hover">
        All three
      </a>
    </SiteHeader>
  );
}

export const EveryState: Story = {
  parameters: everyLook,
  render: () => <EveryLook>{(place) => <States place={place} />}</EveryLook>,
};
