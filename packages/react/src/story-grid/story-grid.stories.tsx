import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ReactNode } from "react";
import algae from "../../../../mockups/shared/pictures/algae.jpg";
import apples from "../../../../mockups/shared/pictures/apples.jpg";
import horseFair from "../../../../mockups/shared/pictures/horse-fair.jpg";
import quilt from "../../../../mockups/shared/pictures/quilt.jpg";
import staircase from "../../../../mockups/shared/pictures/staircase.jpg";
import { EveryLook, everyLook } from "../../stories/every-look.tsx";
import { StoryLabel } from "../story-label/index.ts";
import { StoryTeaser } from "../story-teaser/index.ts";
import ListExample from "./examples/list.tsx";
import ManyExample from "./examples/many.tsx";
import PicturesExample from "./examples/pictures.tsx";
import ThreeInAListExample from "./examples/three-in-a-list.tsx";
import WithoutPicturesExample from "./examples/without-pictures.tsx";
import { StoryGrid } from "./index.ts";

const meta = {
  title: "Components/Story grid",
  component: StoryGrid,
  parameters: { layout: "fullscreen" },
  decorators: [
    (Story) => (
      <div style={{ paddingBlock: "var(--np-space-8)" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof StoryGrid>;

export default meta;
type Story = StoryObj<typeof meta>;

const Column = ({ children }: { children: ReactNode }) => (
  <div style={{ paddingInline: "var(--np-layout-margin)" }}>{children}</div>
);

const stories = {
  quilt: (
    <StoryTeaser
      key="quilt"
      picture={<img src={quilt} width={1390} height={1535} alt="" />}
      title={<a href="#quilt">Cut, fold, stitch, repeat</a>}
      details={
        <>
          <StoryLabel block="pink">Textiles</StoryLabel>, by Tomas Adeyemi
        </>
      }
    />
  ),
  horses: (
    <StoryTeaser
      key="horses"
      picture={<img src={horseFair} width={1490} height={715} alt="" />}
      title={<a href="#horses">Rosa Bonheur goes to market</a>}
      details={
        <>
          <StoryLabel block="orange">Painting</StoryLabel>, by Hanna Lindqvist
        </>
      }
    />
  ),
  stair: (
    <StoryTeaser
      key="stair"
      picture={<img src={staircase} width={1084} height={1600} alt="" />}
      title={<a href="#stair">A crooked stair in Chartres</a>}
      details={
        <>
          <StoryLabel block="stone">Photography</StoryLabel>, by Marc Oyelaran
        </>
      }
    />
  ),
  algae: (
    <StoryTeaser
      key="algae"
      picture={<img src={algae} width={1090} height={1420} alt="" />}
      title={<a href="#algae">The first photobook was about seaweed</a>}
      details={
        <>
          <StoryLabel block="green">Books</StoryLabel>, by Ines Calloway
        </>
      }
    />
  ),
  apples: (
    <StoryTeaser
      key="apples"
      picture={<img src={apples} width={1555} height={1075} alt="" />}
      title={<a href="#apples">Apples, and nothing else</a>}
      details={
        <>
          <StoryLabel block="orange">Painting</StoryLabel>, by Ruth Abara
        </>
      }
    />
  ),
};

export const Pictures: Story = { args: { children: [stories.quilt, stories.horses, stories.stair] } };
export const FourPictures: Story = {
  args: { children: [stories.quilt, stories.horses, stories.stair, stories.algae] },
};
export const InASection: Story = { render: () => <PicturesExample /> };
export const List: Story = {
  render: () => (
    <Column>
      <ListExample />
    </Column>
  ),
};
export const ThreeInAList: Story = {
  render: () => (
    <Column>
      <ThreeInAListExample />
    </Column>
  ),
};

export const OnAPhone: Story = {
  render: () => (
    <div className="np-layout" style={{ maxWidth: 390 }}>
      <StoryGrid style={{ marginBottom: "var(--np-space-16)" }}>
        {stories.quilt}
        {stories.horses}
        {stories.stair}
      </StoryGrid>
      <div style={{ paddingInline: "var(--np-space-4)" }}>
        <ListExample />
      </div>
    </div>
  ),
};

export const WithoutPictures: Story = {
  render: () => (
    <>
      <WithoutPicturesExample />
      <StoryGrid style={{ marginTop: "var(--np-space-16)" }}>
        {stories.stair}
        <StoryTeaser
          picture={<img src="/not-there.jpg" width={1600} height={900} alt="" />}
          title={<a href="#lost">This picture did not load</a>}
          details="By Ruth Abara"
        />
        {stories.apples}
      </StoryGrid>
      <StoryGrid style={{ marginTop: "var(--np-space-16)" }}>
        <StoryTeaser title={<a href="#footnote">In defence of the footnote</a>} details="By our readers" />
        <StoryTeaser title={<a href="#mill">The mill that weaves by the inch</a>} details="By Tomas Adeyemi" />
      </StoryGrid>
    </>
  ),
};

export const OneOrTwo: Story = {
  render: () => (
    <>
      <StoryGrid>{stories.horses}</StoryGrid>
      <StoryGrid style={{ marginTop: "var(--np-space-16)" }}>
        {stories.stair}
        {stories.quilt}
      </StoryGrid>
    </>
  ),
};

export const Many: Story = { args: { children: Object.values(stories) } };
export const ManyInASection: Story = { render: () => <ManyExample /> };

const longWords = (variant: "picture" | "list") =>
  ["Donaudampfschifffahrtsgesellschaftskapitän", "Ink", "Photographs of British Algae: Cyanotype Impressions"].map(
    (title) => (
      <StoryTeaser
        key={title}
        variant={variant}
        picture={variant === "picture" && <img src={staircase} width={1084} height={1600} alt="" />}
        title={<a href="#long">{title}</a>}
        details="Printmaking, by Wilhelmina Featherstonehaugh-Cholmondeley"
      />
    ),
  );

export const LongWords: Story = {
  render: () => (
    <>
      <StoryGrid>{longWords("picture")}</StoryGrid>
      <Column>
        <StoryGrid layout="list" style={{ marginTop: "var(--np-space-16)" }}>
          {longWords("list")}
        </StoryGrid>
      </Column>
    </>
  ),
};

const Look = () => (
  <>
    <StoryGrid style={{ paddingInline: 0 }}>
      {stories.quilt}
      <StoryTeaser
        picture={<img src={staircase} width={1084} height={1600} alt="" />}
        title={
          <a href="#focus" className="is-focus">
            Focus
          </a>
        }
        details="By Marc Oyelaran"
      />
    </StoryGrid>
    <StoryGrid layout="list" style={{ marginTop: "var(--np-space-12)" }}>
      <StoryTeaser
        variant="list"
        title={
          <a href="#hover" className="is-hover">
            Hover
          </a>
        }
        details="By our readers"
      />
      <StoryTeaser
        variant="list"
        title={
          <a href="#pressed" className="is-pressed">
            Pressed
          </a>
        }
        details="By Ines Calloway"
      />
    </StoryGrid>
  </>
);

export const EveryState: Story = {
  parameters: everyLook,
  decorators: [],
  render: () => <EveryLook>{() => <Look />}</EveryLook>,
};
