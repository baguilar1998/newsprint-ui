import type { Meta, StoryObj } from "@storybook/react-vite";
import { type CSSProperties, useId } from "react";
import { EveryLook, everyLook } from "../../stories/every-look.tsx";
import { Drawer } from "../drawer/index.ts";
import { Field } from "../field/index.ts";
import BasicExample from "./examples/basic.tsx";
import FromAServerExample from "./examples/from-a-server.tsx";
import InADialogExample from "./examples/in-a-dialog.tsx";
import InAHeaderExample from "./examples/in-a-header.tsx";
import LargeExample from "./examples/large.tsx";
import OnABlockExample from "./examples/on-a-block.tsx";
import OtherLanguageExample from "./examples/other-language.tsx";
import SuggestionsExample from "./examples/suggestions.tsx";
import { SearchField, type SearchFieldSuggestion } from "./index.ts";

const meta = {
  title: "Components/Search field",
  component: SearchField,
  args: { "aria-label": "Search" },
} satisfies Meta<typeof SearchField>;

export default meta;
type Story = StoryObj<typeof meta>;

const room: CSSProperties = { minHeight: "30rem" };

export const Plain: Story = {};
export const Basic: Story = { render: () => <BasicExample /> };
export const Large: Story = { render: () => <LargeExample /> };
export const FromAServer: Story = { render: () => <FromAServerExample /> };
export const OnABlock: Story = { render: () => <OnABlockExample /> };
export const OtherLanguage: Story = { render: () => <OtherLanguageExample /> };

export const Suggestions: Story = {
  render: () => (
    <div style={room}>
      <SuggestionsExample />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole("combobox"), "ho");
    await userEvent.keyboard("{ArrowDown}{ArrowDown}");
  },
};

export const InAHeader: Story = {
  parameters: { layout: "fullscreen" },
  render: () => (
    <div style={room}>
      <InAHeaderExample />
    </div>
  ),
  play: async ({ canvas, userEvent }) => userEvent.click(canvas.getByRole("combobox")),
};

export const InADialog: Story = {
  render: () => <InADialogExample />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Search" }));
    await userEvent.keyboard("wave");
  },
};

const works: SearchFieldSuggestion[] = Array.from({ length: 24 }, (_, index) => ({
  text: "Untitled",
  note: `Woodcut, number ${index + 1}`,
  href: `#untitled-${index + 1}`,
}));

export const ManySuggestions: Story = {
  render: () => (
    <div style={room}>
      <SearchField aria-label="Search the works" defaultValue="untitled" suggestions={works} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("combobox"));
    await userEvent.keyboard("{ArrowUp}");
  },
};

export const NothingFound: Story = {
  render: () => (
    <div style={room}>
      <SearchField aria-label="Search the works" suggestions={[]} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole("combobox"), "zebra");
    await canvas.findByText("No suggestions", { selector: "[aria-hidden]" });
  },
};

export const InADrawerFromRightToLeft: Story = {
  render: () => (
    <div dir="rtl" lang="ar">
      <Drawer open title="القائمة">
        <Field label="ابحث في المتحف">
          <SearchField
            searchText="بحث"
            clearText="مسح"
            countText={({ total }) => `الاقتراحات: ${total}`}
            suggestions={[{ text: "كاتسوشيكا هوكوساي", note: "فنان", href: "#hokusai" }, { text: "الموجة العظيمة" }]}
          />
        </Field>
      </Drawer>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole("combobox"), "ا");
    await userEvent.keyboard("{ArrowDown}");
  },
};

export const LongWords: Story = {
  render: () => (
    <div style={{ width: 288, ...room }}>
      <SearchField
        aria-label="Suche"
        defaultValue="Rindfleischetikettierungsüberwachungsaufgabenübertragungsgesetz"
        suggestions={[
          {
            text: "Rindfleischetikettierungsüberwachungsaufgabenübertragungsgesetz",
            note: "Donaudampfschifffahrtsgesellschaftskapitänsmütze, 1897",
          },
          { text: "Talks with printmakers who still cut their own cherry wood" },
        ]}
      />
    </div>
  ),
  play: async ({ canvas, userEvent }) => userEvent.click(canvas.getByRole("combobox")),
};

/** The open list as it looks, without the box that belongs to it. */
const OpenList = () => {
  const id = useId();
  return (
    <div className="np-search-field">
      <div
        role="listbox"
        aria-label={`Suggestions ${id}`}
        className="np-search-field-panel"
        style={{ position: "static", margin: 0 }}
      >
        <a role="option" aria-selected="false" tabIndex={-1} href="#hokusai" className="np-search-field-option">
          <span className="np-search-field-option-text">Katsushika Hokusai</span>
          <span className="np-search-field-option-note"> Artist</span>
        </a>
        <div role="option" aria-selected="false" tabIndex={-1} className="np-search-field-option is-hover">
          <span className="np-search-field-option-text">waves, mouse over</span>
        </div>
        <a role="option" aria-selected="true" tabIndex={-1} href="#wave" className="np-search-field-option">
          <span className="np-search-field-option-text">Under the Wave, active</span>
          <span className="np-search-field-option-note"> Woodcut</span>
        </a>
      </div>
    </div>
  );
};

export const EveryState: Story = {
  parameters: everyLook,
  render: () => (
    <EveryLook>
      {(place) => (
        <div style={{ display: "grid", gap: "var(--np-space-6)" }}>
          <Field label={`${place}, empty`}>
            <SearchField placeholder="A name or a place" />
          </Field>
          <Field label={`${place}, mouse over`}>
            <SearchField className="is-hover" defaultValue="Berlin blue" />
          </Field>
          <Field label={`${place}, keyboard focus`}>
            <SearchField className="is-focus" defaultValue="Berlin blue" />
          </Field>
          <OpenList />
          <Field label={`${place}, large`}>
            <SearchField size="large" defaultValue="Berlin blue" />
          </Field>
          <Field label={`${place}, with an error`} error="Write at least one word.">
            <SearchField />
          </Field>
          <Field label={`${place}, disabled`}>
            <SearchField disabled defaultValue="Berlin blue" />
          </Field>
        </div>
      )}
    </EveryLook>
  ),
};
