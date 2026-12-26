import type { Meta, StoryObj } from "@storybook/react-vite";
import { useId } from "react";
import { EveryLook, everyLook } from "../../stories/every-look.tsx";
import CurrentPageExample from "./examples/current-page.tsx";
import LinksExample from "./examples/links.tsx";
import ManyLinksExample from "./examples/many-links.tsx";
import NoteExample from "./examples/note.tsx";
import OnABlockExample from "./examples/on-a-block.tsx";
import OnlyLinksExample from "./examples/only-links.tsx";
import { SiteFooter } from "./index.ts";

const link = (name: string) => (
  <a key={name} href={`#${name}`}>
    {name}
  </a>
);

const meta = {
  title: "Components/Site footer",
  component: SiteFooter,
  parameters: { layout: "fullscreen" },
  args: { name: <a href="#front">Proof</a>, children: ["About", "Terms", "Privacy"].map(link) },
} satisfies Meta<typeof SiteFooter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = { render: () => <LinksExample /> };
export const WithNote: Story = { render: () => <NoteExample /> };
export const ManyLinks: Story = { render: () => <ManyLinksExample /> };
export const OnlyLinks: Story = { render: () => <OnlyLinksExample /> };
export const CurrentPage: Story = { render: () => <CurrentPageExample /> };
export const OnABlock: Story = { render: () => <OnABlockExample /> };
export const Dark: Story = { globals: { scheme: "dark" }, args: { note: "Printed in Leeds since 1998." } };

export const WithoutLinks: Story = { args: { children: null, note: "Printed in Leeds since 1998." } };

const groups = {
  Museum: ["Visit", "What’s on", "Works", "Shop"],
  "Work with us": ["Press", "Jobs", "Venue hire"],
  "Small print": ["Terms", "Privacy", "Accessibility", "Cookies"],
};

export const GroupsOfLinks: Story = {
  args: {
    note: "14 Canal Street, Leeds. Open Tuesday to Sunday, 10 to 6.",
    children: Object.entries(groups).map(([group, names]) => (
      <ul key={group} aria-label={group}>
        {names.map((name) => (
          <li key={name}>{link(name)}</li>
        ))}
      </ul>
    )),
  },
};

export const Logo: Story = {
  args: {
    name: (
      <a href="#front">
        <svg role="img" aria-label="Proof" width="96" height="96" viewBox="0 0 96 96" fill="currentColor">
          <path d="M0 0h96v96H0zM24 24v48h48z" fillRule="evenodd" />
        </svg>
      </a>
    ),
    note: "Printed in Leeds since 1998.",
  },
};

export const LongWords: Story = {
  args: {
    name: "Kunstdruckereiwerkstättenverein",
    note: "Friedrich-Wilhelm-Lübke-Straße 114, Donaudampfschifffahrtsgesellschaftshaus",
    children: ["Datenschutzgrundverordnungserklärung", "Barrierefreiheit", "Nutzungsbedingungen"].map(link),
  },
};

function States() {
  const id = useId();
  return (
    <SiteFooter name="Proof" label={`Links ${id}`} note="Printed in Leeds since 1998.">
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
      <a href="#current" aria-current="page">
        Current
      </a>
      <a href="#both" aria-current="page" className="is-hover is-focus">
        Current, hover and focus
      </a>
    </SiteFooter>
  );
}

export const EveryState: Story = {
  parameters: everyLook,
  render: () => <EveryLook>{() => <States />}</EveryLook>,
};
