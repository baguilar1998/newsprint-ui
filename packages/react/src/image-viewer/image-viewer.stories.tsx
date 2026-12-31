import type { Meta, StoryObj } from "@storybook/react-vite";
import algae from "../../../../mockups/shared/pictures/algae.jpg";
import apples from "../../../../mockups/shared/pictures/apples.jpg";
import horseFair from "../../../../mockups/shared/pictures/horse-fair.jpg";
import staircase from "../../../../mockups/shared/pictures/staircase.jpg";
import wave from "../../../../mockups/shared/pictures/wave.jpg";
import { EveryLook, everyLook } from "../../stories/every-look.tsx";
import { ArticleText } from "../article-text/index.ts";
import { ArtworkLabel } from "../artwork-label/index.ts";
import { Carousel } from "../carousel/index.ts";
import { Figure } from "../figure/index.ts";
import InACarouselExample from "./examples/in-a-carousel.tsx";
import InAStoryExample from "./examples/in-a-story.tsx";
import LargerFileExample from "./examples/larger-file.tsx";
import OneArtworkExample from "./examples/one-artwork.tsx";
import OtherLanguageExample from "./examples/other-language.tsx";
import OwnButtonExample from "./examples/own-button.tsx";
import { ImageViewer, ImageViewerPicture } from "./index.ts";

const meta = {
  title: "Components/ImageViewer",
  component: ImageViewer,
} satisfies Meta<typeof ImageViewer>;

export default meta;
type Story = StoryObj<typeof meta>;

const pictures = {
  horses: {
    caption: "The Horse Fair, 1852 to 1855.",
    credit: "Rosa Bonheur",
    picture: <img src={horseFair} width={1490} height={715} alt="Horses led around a market square." />,
  },
  stair: {
    caption: "A stair in Chartres, 1852.",
    credit: "Henri Le Secq",
    picture: <img src={staircase} width={1084} height={1600} alt="A stone stair that turns out of sight." />,
  },
  wave: {
    caption: "Under the Wave off Kanagawa, about 1830 to 1832.",
    credit: "Katsushika Hokusai",
    picture: <img src={wave} width={1600} height={1075} alt="A tall blue wave over three boats." />,
  },
  algae: {
    caption: "A page of British Algae, 1843.",
    credit: "Anna Atkins",
    picture: <img src={algae} width={1090} height={1420} alt="Seaweed, white on blue." />,
  },
};

const figures = Object.entries(pictures).map(([name, { picture, ...words }]) => (
  <Figure key={name} {...words}>
    <ImageViewerPicture>{picture}</ImageViewerPicture>
  </Figure>
));

export const Artwork: Story = {
  args: { label: "Still life with apples" },
  parameters: { layout: "fullscreen" },
  render: (args) => (
    <ImageViewer {...args}>
      <ArtworkLabel
        title="Still life with apples"
        artist="Paul Cézanne"
        artistDetails="Aix-en-Provence, 1839 to 1906"
        picture={
          <ImageViewerPicture caption="Still life with apples, 1878." credit="Paul Cézanne">
            <img src={apples} width={1555} height={1075} alt="Apples on a white cloth." />
          </ImageViewerPicture>
        }
      >
        <p>Look closely at the edge of the cloth. The brush went over it four times.</p>
      </ArtworkLabel>
    </ImageViewer>
  ),
};

export const Article: Story = {
  args: { label: "Pictures in this story" },
  parameters: { layout: "fullscreen" },
  render: (args) => (
    <ArticleText>
      <ImageViewer {...args}>
        <p>She walked up the same hill every evening for a month, and always sat on the same stone.</p>
        {figures[0]}
        <p>By the end of it she knew the hour from the colour of the road.</p>
        {figures[1]}
        <p>The paintings stayed in the house until 1931.</p>
      </ImageViewer>
    </ArticleText>
  ),
};

export const FromACarousel: Story = {
  args: { label: "Works in the show" },
  parameters: { layout: "fullscreen" },
  render: (args) => (
    <ImageViewer {...args}>
      <Carousel label="Works in the show" style={{ paddingBlock: "var(--np-space-8)" }}>
        {figures}
      </Carousel>
    </ImageViewer>
  ),
};

export const InACarousel: Story = { render: () => <InACarouselExample /> };
export const InAStory: Story = { render: () => <InAStoryExample /> };
export const OneArtwork: Story = { render: () => <OneArtworkExample /> };
export const LargerFile: Story = { render: () => <LargerFileExample /> };
export const OwnButton: Story = { render: () => <OwnButtonExample /> };
export const OtherLanguage: Story = { render: () => <OtherLanguageExample /> };

export const EdgeToEdge: Story = {
  parameters: { layout: "fullscreen" },
  render: () => (
    <ImageViewer>
      <Figure width="full" caption={pictures.stair.caption} credit={pictures.stair.credit}>
        <ImageViewerPicture>{pictures.stair.picture}</ImageViewerPicture>
      </Figure>
    </ImageViewer>
  ),
};

export const MissingPictures: Story = {
  render: () => (
    <ImageViewer>
      <Figure caption="The larger file of this one is missing. The viewer shows the picture of the page.">
        <ImageViewerPicture large={<img src="/not-there.jpg" alt="Nothing" />}>
          {pictures.wave.picture}
        </ImageViewerPicture>
      </Figure>
      <Figure caption="This does not show, because the picture is missing.">
        <ImageViewerPicture>
          <img src="/not-there.jpg" alt="Nothing" />
        </ImageViewerPicture>
      </Figure>
    </ImageViewer>
  ),
};

export const LongWords: Story = {
  render: () => (
    <div style={{ maxWidth: 288 }}>
      <ImageViewer
        previousText="Vorheriges Bild"
        nextText="Nächstes Bild"
        countText={({ current, total }) => `Donaudampfschifffahrtsgesellschaft ${current} von ${total}`}
      >
        <Figure
          caption={
            <>
              <i>Donaudampfschifffahrtsgesellschaftskapitänswitwe</i>, a photograph that was found folded into the last
              page of a ship’s log, <a href="#log">now in the reading room</a>, where it can be seen on the first Sunday
              of each month by anyone who asks at the desk.
            </>
          }
          credit="Österreichisches Donauschifffahrtsmuseumsarchiv"
        >
          <ImageViewerPicture>{pictures.horses.picture}</ImageViewerPicture>
        </Figure>
        {figures[1]}
      </ImageViewer>
    </div>
  ),
};

const showInPlace = (viewer: HTMLDialogElement | null) => viewer?.setAttribute("open", "");

export const EveryState: Story = {
  parameters: everyLook,
  render: () => (
    <EveryLook>
      {(place) => (
        <ImageViewer ref={showInPlace} label={`Works. ${place}`} style={{ position: "static", height: "34rem" }}>
          <div style={{ marginBlockEnd: "var(--np-space-6)" }}>{figures[0]}</div>
          <div style={{ marginBlockEnd: "var(--np-space-6)" }}>{figures[1]}</div>
        </ImageViewer>
      )}
    </EveryLook>
  ),
};
