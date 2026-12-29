import type { Meta, StoryObj } from "@storybook/react-vite";
import algae from "../../../../mockups/shared/pictures/algae.jpg";
import apples from "../../../../mockups/shared/pictures/apples.jpg";
import horseFair from "../../../../mockups/shared/pictures/horse-fair.jpg";
import quilt from "../../../../mockups/shared/pictures/quilt.jpg";
import staircase from "../../../../mockups/shared/pictures/staircase.jpg";
import { EveryLook, everyLook } from "../../stories/every-look.tsx";
import { ArticleText } from "../article-text/index.ts";
import { Figure } from "../figure/index.ts";
import { StoryLabel } from "../story-label/index.ts";
import { StoryTeaser } from "../story-teaser/index.ts";
import OneExample from "./examples/one.tsx";
import QuotesExample from "./examples/quotes.tsx";
import ViewsExample from "./examples/views.tsx";
import WorksExample from "./examples/works.tsx";
import { Carousel } from "./index.ts";

const meta = {
  title: "Components/Carousel",
  component: Carousel,
  parameters: { layout: "fullscreen" },
  args: { label: "Works in the show" },
  decorators: [
    (Story) => (
      <div style={{ paddingBlock: "var(--np-space-8)" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Carousel>;

export default meta;
type Story = StoryObj<typeof meta>;

const pictures = {
  horses: { src: horseFair, width: 1490, height: 715, alt: "Horses led around a market square." },
  stair: { src: staircase, width: 1084, height: 1600, alt: "A stone stair that turns out of sight." },
  quilt: { src: quilt, width: 1390, height: 1535, alt: "A quilt of small triangles." },
  apples: { src: apples, width: 1555, height: 1075, alt: "Apples on a cloth." },
  algae: { src: algae, width: 1090, height: 1420, alt: "Seaweed, white on blue." },
};

const figures = [
  <Figure key="horses" caption="The Horse Fair, 1852 to 1855." credit="Rosa Bonheur">
    <img {...pictures.horses} alt={pictures.horses.alt} />
  </Figure>,
  <Figure key="stair" caption="A stair in Chartres, 1852." credit="Henri Le Secq">
    <img {...pictures.stair} alt={pictures.stair.alt} />
  </Figure>,
  <Figure key="quilt" caption="A quilt, made around 1830 from scraps of printed cotton." credit="Maker not known">
    <img {...pictures.quilt} alt={pictures.quilt.alt} />
  </Figure>,
  <Figure key="apples" caption="Still life with apples, 1878." credit="Paul Cézanne">
    <img {...pictures.apples} alt={pictures.apples.alt} />
  </Figure>,
  <Figure key="algae" caption="A page of British Algae, 1843." credit="Anna Atkins">
    <img {...pictures.algae} alt={pictures.algae.alt} />
  </Figure>,
];

const teasers = [
  ["Rosa Bonheur goes to market", "orange", "Painting", pictures.horses],
  ["A crooked stair in Chartres", "stone", "Photography", pictures.stair],
  ["Cut, fold, stitch, repeat", "pink", "Textiles", pictures.quilt],
  ["Apples, and nothing else", "orange", "Painting", pictures.apples],
  ["The first photobook was about seaweed", "green", "Books", pictures.algae],
] as const;

const stories = teasers.map(([title, block, category, picture]) => (
  <StoryTeaser
    key={title}
    picture={<img {...picture} alt="" />}
    title={<a href="#story">{title}</a>}
    details={<StoryLabel block={block}>{category}</StoryLabel>}
  />
));

export const Row: Story = { args: { children: figures } };
export const One: Story = {
  args: { layout: "one", children: figures },
  render: (args) => (
    <div style={{ maxWidth: "54rem", marginInline: "auto", paddingInline: "var(--np-layout-margin)" }}>
      <Carousel {...args} />
    </div>
  ),
};
export const Drawings: Story = {
  render: () => (
    <div style={{ maxWidth: "40rem", marginInline: "auto", paddingInline: "var(--np-layout-margin)" }}>
      <OneExample />
    </div>
  ),
};
export const Stories: Story = { args: { children: stories } };
export const Views: Story = { render: () => <ViewsExample /> };
export const Works: Story = { render: () => <WorksExample /> };
export const OtherWords: Story = {
  render: () => (
    <div style={{ paddingInline: "var(--np-layout-margin)" }}>
      <QuotesExample />
    </div>
  ),
};

export const OnAPhone: Story = {
  render: () => (
    <div className="np-layout" style={{ maxWidth: 390 }}>
      <Carousel label="Works in the show">{figures}</Carousel>
      <Carousel label="Stories" style={{ marginBlock: "var(--np-space-16)" }}>
        {stories}
      </Carousel>
      <div style={{ paddingInline: "var(--np-space-4)" }}>
        <Carousel label="One at a time" layout="one">
          {figures}
        </Carousel>
      </div>
    </div>
  ),
};

export const InAnArticle: Story = {
  render: () => (
    <ArticleText>
      <p>She walked up the same hill every evening for a month, and always sat on the same stone.</p>
      <Carousel label="A month on the hill" layout="one">
        {figures}
      </Carousel>
      <p>By the end of it she knew the hour from the colour of the road.</p>
      <Carousel label="Other works from that year">{stories}</Carousel>
      <p>The paintings stayed in the house until 1931.</p>
    </ArticleText>
  ),
};

export const EverythingFits: Story = { args: { children: figures.slice(1, 3) } };

export const MissingPicture: Story = {
  args: {
    children: [
      ...figures.slice(0, 2),
      <Figure key="lost" caption="This picture did not load.">
        <img src="/not-there.jpg" width={1600} height={900} alt="" />
      </Figure>,
      ...figures.slice(2),
    ],
  },
};

export const OwnContent: Story = {
  args: {
    children: ["Bristol", "Chicago", "Norrköping", "Oaxaca", "Kanazawa", "Turku"].map((place) => (
      <div key={place} data-np-block="" style={{ padding: "var(--np-space-6)", minHeight: "12rem" }}>
        {place}
      </div>
    )),
  },
};

export const LongWords: Story = {
  render: () => (
    <div className="np-layout" style={{ maxWidth: 320 }}>
      <Carousel
        label="Stories"
        previousText="Vorheriges Bild"
        nextText="Nächstes Bild"
        countText={({ first, total }) => `Donaudampfschifffahrtsgesellschaftskapitän ${first} von ${total}`}
      >
        <StoryTeaser
          picture={<img {...pictures.stair} alt="" />}
          title={<a href="#long">Donaudampfschifffahrtsgesellschaftskapitän</a>}
        />
        {stories}
      </Carousel>
    </div>
  ),
};

export const RightToLeft: Story = {
  render: () => (
    <div dir="rtl">
      <Carousel label="Works in the show">{figures}</Carousel>
    </div>
  ),
};

export const EveryState: Story = {
  parameters: everyLook,
  decorators: [],
  render: () => (
    <EveryLook>
      {(place) => (
        <Carousel label={`Works in the show. ${place}`} layout="one">
          {figures}
        </Carousel>
      )}
    </EveryLook>
  ),
};
