import type { Meta, StoryObj } from "@storybook/react-vite";
import type { CSSProperties } from "react";
import cake from "../../../../mockups/shared/pictures/cake.jpg";
import horseFair from "../../../../mockups/shared/pictures/horse-fair.jpg";
import poster from "../../../../mockups/shared/pictures/poster.jpg";
import quilt from "../../../../mockups/shared/pictures/quilt.jpg";
import wave from "../../../../mockups/shared/pictures/wave.jpg";
import { EveryLook, everyLook } from "../../stories/every-look.tsx";
import { StoryLabel } from "../story-label/index.ts";
import ArtworkOrShowExample from "./examples/artwork-or-show.tsx";
import MissingPictureExample from "./examples/missing-picture.tsx";
import WithAButtonExample from "./examples/with-a-button.tsx";
import { StoryTeaser, type StoryTeaserVariant } from "./index.ts";

const variants: StoryTeaserVariant[] = ["picture", "list", "lead", "opinion"];

const meta = {
  title: "Components/Story teaser",
  component: StoryTeaser,
  args: {
    title: <a href="#quilt">Cut, fold, stitch, repeat</a>,
    details: (
      <>
        <StoryLabel block="pink">Textiles</StoryLabel>, by Tomas Adeyemi
      </>
    ),
  },
  argTypes: {
    variant: { control: "inline-radio", options: variants },
    level: { control: "inline-radio", options: [1, 2, 3, 4, 5, 6] },
  },
} satisfies Meta<typeof StoryTeaser>;

export default meta;
type Story = StoryObj<typeof meta>;

const quiltPicture = <img src={quilt} width={1390} height={1535} alt="" />;
const wavePicture = <img src={wave} width={1600} height={1075} alt="" />;
const cakePicture = <img src={cake} width={1570} height={1090} alt="" />;
const lostPicture = <img src="data:," width={1390} height={1535} alt="" />;

const narrow = (Story: () => React.ReactNode) => (
  <div style={{ maxWidth: 420 }}>
    <Story />
  </div>
);

export const Picture: Story = { args: { picture: quiltPicture }, decorators: [narrow] };

export const List: Story = {
  args: {
    variant: "list",
    summary: "Elizabeth Van Horne Clarkson pieced hundreds of cotton hexagons into one quilt.",
  },
  decorators: [narrow],
};

export const ListWithAPicture: Story = { args: { variant: "list", picture: quiltPicture }, decorators: [narrow] };

const lead = {
  variant: "lead",
  block: "blue",
  title: <a href="#blue">The blue that came from Berlin</a>,
  picture: wavePicture,
  summary:
    "Hokusai’s most famous wave is Japanese in every line. Its colour began as an accident in a German workshop, more than a century before.",
  details: (
    <>
      Printmaking, by <a href="#ines">Ines Calloway</a>
    </>
  ),
} as const;

export const Lead: Story = { args: lead, parameters: { layout: "fullscreen" } };

export const LeadWithATallPicture: Story = {
  args: { ...lead, picture: <img src={poster} width={1085} height={1490} alt="" /> },
  parameters: { layout: "fullscreen" },
};

const opinion = {
  variant: "opinion",
  block: "yellow",
  title: <a href="#small">Stop apologising for the small painting</a>,
  picture: cakePicture,
  summary: "A picture you can hold in two hands asks for more of your time, not less.",
  details: "Opinion, by Ruth Abara",
} as const;

export const Opinion: Story = { args: opinion, parameters: { layout: "fullscreen" } };

export const ArtworkOrShow: Story = { render: () => <ArtworkOrShowExample />, decorators: [narrow] };

export const WithAButton: Story = { render: () => <WithAButtonExample />, decorators: [narrow] };

const stack: CSSProperties = { display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: "var(--np-space-12)" };

export const NoPicture: Story = {
  parameters: { layout: "fullscreen" },
  render: () => (
    <div style={stack}>
      <StoryTeaser {...lead} picture={undefined} />
      <StoryTeaser {...opinion} picture={undefined} />
    </div>
  ),
};

export const MissingPicture: Story = {
  parameters: { layout: "fullscreen" },
  render: ({ title, details }) => (
    <div style={stack}>
      <StoryTeaser {...lead} picture={lostPicture} />
      <StoryTeaser {...opinion} picture={lostPicture} />
      <div style={{ ...stack, padding: "var(--np-layout-margin)" }}>
        <StoryTeaser title={title} details={details} picture={lostPicture} />
        <StoryTeaser title={title} details={details} picture={lostPicture} variant="list" />
        <div>
          <MissingPictureExample />
        </div>
      </div>
    </div>
  ),
};

export const LongWords: Story = {
  parameters: { layout: "fullscreen" },
  render: () => (
    <div style={{ ...stack, width: 288 }}>
      {variants.map((variant) => (
        <StoryTeaser
          key={variant}
          variant={variant}
          title={<a href="#long">Donaudampfschifffahrtsgesellschaft and other very long names</a>}
          picture={<img src={horseFair} width={1490} height={715} alt="" />}
          summary="Rindfleischetikettierungsüberwachungsaufgabenübertragungsgesetz is one word."
          details="Printmaking, by Hubert Blaine Wolfeschlegelsteinhausenbergerdorff"
        />
      ))}
    </div>
  ),
};

export const EveryState: Story = {
  parameters: everyLook,
  render: () => (
    <EveryLook>
      {(place) => (
        <div style={{ ...stack, gap: "var(--np-space-8)" }}>
          <StoryTeaser
            picture={<img src={horseFair} width={1490} height={715} alt="" />}
            title={
              <a className="is-hover" href="#horses">
                {place}, with the mouse on it
              </a>
            }
            details="Painting, by Hanna Lindqvist"
          />
          {["is-focus", "is-pressed"].map((state) => (
            <StoryTeaser
              key={state}
              variant="list"
              title={
                <a className={state} href="#quilt">
                  Cut, fold, stitch, repeat, {state.replace("is-", "")}
                </a>
              }
              picture={quiltPicture}
              summary="Up close, it is hundreds of small decisions."
              details={
                <>
                  By <a href="#tomas">Tomas Adeyemi</a>
                </>
              }
            />
          ))}
          {place === "On the page" && (
            <>
              <StoryTeaser
                {...lead}
                block={undefined}
                title={
                  <a className="is-focus" href="#blue">
                    The blue from Berlin
                  </a>
                }
              />
              <StoryTeaser {...opinion} block={undefined} />
            </>
          )}
        </div>
      )}
    </EveryLook>
  ),
};
