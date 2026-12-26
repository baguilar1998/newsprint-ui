import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ReactNode } from "react";
import { everyLook } from "../../stories/every-look.tsx";
import { Button } from "../button/index.ts";
import { StoryLabel } from "../story-label/index.ts";
import { Text } from "../text/index.ts";
import { TextLink } from "../text-link/index.ts";
import DetailsExample from "./examples/details.tsx";
import LongTitleExample from "./examples/long-title.tsx";
import WorkTitleExample from "./examples/work-title.tsx";
import { ArticleHeader } from "./index.ts";

const summary =
  "Hokusai’s most famous wave is Japanese in every line. Its colour began as an accident in a German workshop, more than a century before.";

const blocks = ["blue", "pink", "orange", "stone", "green", "yellow", "lime", "sand", "amber", "teal"];

const meta = {
  title: "Components/ArticleHeader",
  component: ArticleHeader,
  args: { title: "The blue that came from Berlin", summary },
  argTypes: {
    block: { control: "select", options: [undefined, ...blocks] },
    summary: { control: "text" },
    label: { control: false },
    children: { control: false },
  },
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof ArticleHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {};
export const WithBlock: Story = { args: { block: "blue" } };
export const LongTitle: Story = { render: () => <LongTitleExample /> };
export const TitleOfAWork: Story = { render: () => <WorkTitleExample /> };
export const WithDetails: Story = { render: () => <DetailsExample /> };

export const WithLabelAndDetails: Story = {
  args: {
    label: <StoryLabel block="blue">Printmaking</StoryLabel>,
    children: (
      <>
        <Text size="base">
          By <TextLink href="#ines">Ines Calloway</TextLink>, 18 December 2026
        </Text>
        <Button>Save</Button>
        <Button>Share</Button>
      </>
    ),
  },
};

export const OnlyATitle: Story = { args: { summary: undefined, block: "yellow" } };

export const LongWords: Story = {
  render: () => (
    <div style={{ display: "grid", gap: "var(--np-space-8)" }}>
      <section aria-label="German, in a narrow place" lang="de" style={{ width: 320, maxWidth: "100%" }}>
        <ArticleHeader
          block="green"
          title="Kunstgewerbemuseumsdirektorinnen"
          summary="Eine Ausstellung über Textilrestaurierungswerkstätten und Farbherstellungsverfahren."
        >
          <Text size="base">Von Annegret Leutheusser-Schnarrenberger-Hohenstaufen</Text>
          <Button>Alle Ausstellungsankündigungen abonnieren</Button>
        </ArticleHeader>
      </section>
      <section aria-label="English, in a narrow place" lang="en" style={{ width: 320, maxWidth: "100%" }}>
        <ArticleHeader
          block="sand"
          label={<StoryLabel>Photography</StoryLabel>}
          title="Photographers who misunderstood architecture"
        />
      </section>
      <section aria-label="Finnish, as wide as the page" lang="fi">
        <ArticleHeader
          block="pink"
          title="Elokuvaohjaajakoulutusohjelma ja valokuvataiteen erikoisnäyttelyt Helsingissä"
          summary="Taideteollisuuskorkeakoulun muotoiluhistoriaa."
        />
      </section>
    </div>
  ),
};

const looks = [
  { name: "Newsprint, light", theme: "default", scheme: "light", block: "blue" },
  { name: "Newsprint, dark", theme: "default", scheme: "dark", block: "blue" },
  { name: "Bevy, light", theme: "bevy", scheme: "light", block: "gin" },
  { name: "Bevy, dark", theme: "bevy", scheme: "dark", block: "gin" },
];

const details = (
  <>
    <Text size="base">
      By{" "}
      <TextLink href="#ines" className="is-focus">
        Ines Calloway
      </TextLink>
    </Text>
    <Button className="is-hover">Save</Button>
    <Button className="is-focus">Share</Button>
    <Button aria-pressed className="is-hover">
      Following
    </Button>
  </>
);

function States({ block, label }: { block?: string; label: ReactNode }) {
  return (
    <>
      <ArticleHeader block={block} label={label} title="The blue that came from Berlin" summary={summary}>
        {details}
      </ArticleHeader>
      <ArticleHeader block={block} title="What the number under a print really tells you, and what it never will" />
    </>
  );
}

export const EveryState: Story = {
  parameters: everyLook,
  render: () => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, max(24rem, 40%)), 1fr))",
      }}
    >
      {looks.map(({ name, theme, scheme, block }) => (
        <section key={name} aria-label={name} data-np-theme={theme} data-np-scheme={scheme} style={{ minWidth: 0 }}>
          <States label={<StoryLabel block={block}>{name}</StoryLabel>} />
          <States label={<StoryLabel block={block}>{name}, on a block</StoryLabel>} block={block} />
        </section>
      ))}
    </div>
  ),
};
