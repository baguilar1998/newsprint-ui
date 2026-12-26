import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ReactNode } from "react";
import apples from "../../../../mockups/shared/pictures/apples.jpg";
import horseFair from "../../../../mockups/shared/pictures/horse-fair.jpg";
import poster from "../../../../mockups/shared/pictures/poster.jpg";
import rainBridge from "../../../../mockups/shared/pictures/rain-bridge.jpg";
import { EveryLook, everyLook } from "../../stories/every-look.tsx";
import { Button } from "../button/index.ts";
import { Text } from "../text/index.ts";
import ActionsExample from "./examples/actions.tsx";
import AnotherLanguageExample from "./examples/another-language.tsx";
import NoPictureExample from "./examples/no-picture.tsx";
import PictureExample from "./examples/picture.tsx";
import PictureLinkExample from "./examples/picture-link.tsx";
import UnknownArtistExample from "./examples/unknown-artist.tsx";
import { ArtworkLabel } from "./index.ts";

const posterPicture = (
  <img
    src={poster}
    width={1085}
    height={1490}
    alt="A man in a black hat, black cape and red scarf, seen from behind, looking left."
  />
);

const applesPicture = (
  <img src={apples} width={1555} height={1075} alt="Red and yellow apples on a rough grey-blue surface." />
);

const smallPicture = (
  <img src={apples} width={311} height={215} alt="Red and yellow apples on a rough grey-blue surface." />
);

const words = (
  <>
    <Text>
      Aristide Bruant sang in his own cabaret in Montmartre, and was known for insulting the customers between songs.
      For the posters he went to his friend Toulouse-Lautrec.
    </Text>
    <Text>
      Lautrec reduced him to a hat, a cape and a red scarf. The cape is one flat shape that fills almost half the sheet,
      and the face is a few quick lines. From across a street you would know him at once.
    </Text>
  </>
);

const buttons = (
  <>
    <Button variant="main">View larger</Button>
    <Button>Save</Button>
  </>
);

const meta = {
  title: "Components/ArtworkLabel",
  component: ArtworkLabel,
  parameters: { layout: "fullscreen" },
  args: {
    title: "Aristide Bruant, at His Cabaret",
    artist: <a href="#lautrec">Henri de Toulouse-Lautrec</a>,
    artistDetails: "French, 1864–1901",
  },
  argTypes: { level: { control: "inline-radio", options: [1, 2, 3, 4, 5, 6] } },
} satisfies Meta<typeof ArtworkLabel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = { args: { picture: posterPicture, children: words, actions: buttons } };
export const WithPicture: Story = { render: () => <PictureExample /> };
export const PictureAsALink: Story = { render: () => <PictureLinkExample /> };

export const PictureAsAButton: Story = {
  args: {
    title: "Apples",
    artist: "Paul Cézanne",
    artistDetails: "French, 1839–1906",
    picture: (
      <button type="button" aria-label="View Apples larger">
        {applesPicture}
      </button>
    ),
  },
};

export const WidePicture: Story = {
  args: {
    title: "The Horse Fair",
    artist: "Rosa Bonheur",
    artistDetails: "French, 1822–1899",
    picture: (
      <img
        src={horseFair}
        width={1490}
        height={715}
        alt="Men lead and ride powerful horses in a circle at a busy market."
      />
    ),
    children: <p>For a year and a half she drew the horses of Paris twice a week, dressed as a man.</p>,
  },
};

export const TallPicture: Story = {
  args: {
    title: "Sudden Shower over Shin-Ōhashi Bridge",
    artist: "Utagawa Hiroshige",
    artistDetails: "Japanese, 1797–1858",
    picture: (
      <img
        src={rainBridge}
        width={1098}
        height={1600}
        alt="People under hats and umbrellas hurry across a wooden bridge in heavy rain."
      />
    ),
  },
};

export const SmallPicture: Story = {
  args: { title: "Apples", artist: "Paul Cézanne", artistDetails: undefined, picture: smallPicture },
};

export const NoPicture: Story = { render: () => <NoPictureExample /> };

export const MissingPicture: Story = {
  args: {
    picture: <img src="/not-there.jpg" width={1085} height={1490} alt="A man in a red scarf." />,
    children: words,
  },
};

export const UnknownArtist: Story = { render: () => <UnknownArtistExample /> };
export const TitleInAnotherLanguage: Story = { render: () => <AnotherLanguageExample /> };
export const WithActions: Story = { render: () => <ActionsExample /> };

export const RightToLeft: Story = {
  args: {
    dir: "rtl",
    lang: "ar",
    title: "تفاح",
    artist: "بول سيزان",
    artistDetails: "فرنسي",
    picture: applesPicture,
  },
};

const longWord = "Donaudampfschifffahrtsgesellschaftskapitänsmütze";

export const LongWords: Story = {
  args: {
    title: longWord,
    artist: <a href="#artist">{longWord}</a>,
    artistDetails: longWord,
    picture: applesPicture,
    children: (
      <p>
        {longWord}, <a href="#word">{longWord}</a>
      </p>
    ),
    actions: <Button>{longWord}</Button>,
  },
  decorators: [
    (Story) => (
      <div style={{ width: 288 }}>
        <Story />
      </div>
    ),
  ],
};

function States({ picture, artistState }: { picture: ReactNode; artistState?: string }) {
  return (
    <ArtworkLabel
      level={2}
      title="Apples"
      artist={
        <a href="#cezanne" className={artistState}>
          Paul Cézanne
        </a>
      }
      artistDetails="French, 1839–1906"
      picture={picture}
      actions={buttons}
    >
      <p>
        He left out the table, the room and the <a href="#time">time of day</a>.
      </p>
    </ArtworkLabel>
  );
}

export const EveryState: Story = {
  parameters: everyLook,
  render: () => (
    <EveryLook>
      {() => (
        <div style={{ display: "grid", gap: "var(--np-space-6)" }}>
          <States picture={applesPicture} />
          <States
            artistState="is-hover"
            picture={
              <a href="#larger" className="is-focus">
                {smallPicture}
              </a>
            }
          />
          <States artistState="is-focus" picture={undefined} />
        </div>
      )}
    </EveryLook>
  ),
};
