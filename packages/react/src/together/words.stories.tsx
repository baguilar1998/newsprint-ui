import type { Meta, StoryObj } from "@storybook/react-vite";
import type { CSSProperties } from "react";
import { Button, Heading, TagList, Text, TextLink } from "../index.ts";

const meta = { title: "Together/Words", parameters: { layout: "fullscreen" } } satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const page: CSSProperties = { display: "grid", gap: "var(--np-space-12)", paddingBottom: "var(--np-space-16)" };
const part: CSSProperties = { display: "grid", gap: "var(--np-space-4)", paddingInline: "var(--np-layout-margin)" };
const row: CSSProperties = {
  display: "flex",
  gap: "var(--np-space-4)",
  alignItems: "center",
  justifyContent: "space-between",
  paddingBlock: "var(--np-space-2)",
  borderTop: "var(--np-line-width) solid var(--np-color-line)",
};

const more = [
  ["Cut, fold, stitch, repeat", "Tomas Adeyemi, 17 December"],
  ["A crooked stair in Chartres", "Marc Oyelaran, 15 December"],
  ["The first photobook was about seaweed", "Ines Calloway, 12 December"],
];

export const AnArticle: Story = {
  render: () => (
    <article style={page}>
      <header data-np-block="blue" style={{ ...part, paddingBlock: "var(--np-space-12) var(--np-space-8)" }}>
        <Heading level={1}>The blue that came from Berlin</Heading>
        <Text size="large">
          Hokusai’s most famous wave is Japanese in every line. Its colour began as an accident in a German workshop.
        </Text>
        <Text size="base">Ines Calloway, 18 December 2026</Text>
      </header>
      <div style={part}>
        <Text>
          The pigment is <TextLink href="#pigment">Prussian blue</TextLink>. It was first made in the early years of the
          eighteenth century, by a colour maker who was trying to produce a red. It was stronger than indigo, and far
          cheaper than the blue ground from lapis lazuli.
        </Text>
        <Heading style={{ marginTop: "var(--np-space-6)" }}>A colour that kept its strength</Heading>
        <Text>
          Japanese printers already had blues. Indigo lasted, but it was hard to print in a deep and even layer. The
          imported pigment held its strength, as you can see in{" "}
          <TextLink href="#wave" target="_blank">
            the Great Wave
          </TextLink>
          .
        </Text>
        <Text size="small" tone="soft">
          Under the Wave off Kanagawa, about 1831. The Metropolitan Museum of Art
        </Text>
        <TagList aria-label="Topics">
          <TextLink href="#hokusai">Hokusai</TextLink>
          <TextLink href="#woodblock">Woodblock prints</TextLink>
          <TextLink href="#pigments">Pigments</TextLink>
          <TextLink href="#japan">Japan</TextLink>
        </TagList>
      </div>
      <section style={part}>
        <Heading>More to read</Heading>
        <div>
          {more.map(([title, by]) => (
            <div key={title} style={{ ...row, display: "block", paddingBlock: "var(--np-space-3)" }}>
              <Heading level={3}>
                <a href="#story">{title}</a>
              </Heading>
              <Text size="base" tone="soft" style={{ marginTop: "var(--np-space-1)" }}>
                {by}
              </Text>
            </div>
          ))}
        </div>
        <TextLink variant="standalone" href="#all" style={{ justifySelf: "start" }}>
          See all stories
        </TextLink>
      </section>
      <section style={part}>
        <Heading>Your reading list</Heading>
        <div>
          {more.map(([title]) => (
            <div key={title} style={row}>
              <Text size="base">{title}</Text>
              <Button variant="text" aria-label={`Remove ${title}`}>
                Remove
              </Button>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: "var(--np-space-4)" }}>
          <Button variant="main">Save list</Button>
          <Button variant="text">Cancel</Button>
        </div>
      </section>
    </article>
  ),
};
