import type { Meta, StoryObj } from "@storybook/react-vite";
import bouquet from "../../../../mockups/shared/pictures/bouquet.jpg";
import horseFair from "../../../../mockups/shared/pictures/horse-fair.jpg";
import rainBridge from "../../../../mockups/shared/pictures/rain-bridge.jpg";
import wave from "../../../../mockups/shared/pictures/wave.jpg";
import { EveryLook, everyLook } from "../../stories/every-look.tsx";
import CaptionExample from "./examples/caption.tsx";
import LinkExample from "./examples/link.tsx";
import MissingPictureExample from "./examples/missing-picture.tsx";
import OnABlockExample from "./examples/on-a-block.tsx";
import { Figure } from "./index.ts";

const met = "The Metropolitan Museum of Art";

const wavePicture = (
  <img
    src={wave}
    width={1600}
    height={1075}
    alt="A towering blue wave with claws of foam curls over three long boats. Mount Fuji is small in the distance."
  />
);
const waveCredit = `Katsushika Hokusai, ${met}`;

const meta = {
  title: "Components/Figure",
  component: Figure,
  args: {
    caption: "Under the Wave off Kanagawa, about 1830 to 1832.",
    credit: waveCredit,
    children: wavePicture,
  },
} satisfies Meta<typeof Figure>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {};

export const NoCredit: Story = { args: { credit: undefined } };

export const Full: Story = { args: { width: "full" }, parameters: { layout: "fullscreen" } };

export const FullAndTall: Story = {
  args: {
    width: "full",
    caption: "Sudden Shower over Shin-Ōhashi Bridge and Atake, 1857.",
    credit: `Utagawa Hiroshige, ${met}`,
    children: (
      <img
        src={rainBridge}
        width={1098}
        height={1600}
        alt="People under hats and umbrellas hurry across a wooden bridge in heavy rain."
      />
    ),
  },
  parameters: { layout: "fullscreen" },
};

export const MissingPicture: Story = { render: () => <MissingPictureExample /> };

export const SmallPicture: Story = {
  args: {
    caption: "Bouquet of Flowers, about 1900 to 1905.",
    credit: `Odilon Redon, ${met}`,
    children: (
      <img
        src={bouquet}
        width={198}
        height={250}
        alt="Loose, bright flowers in a tall blue vase against a soft brown background."
      />
    ),
  },
};

export const Drawing: Story = { render: () => <CaptionExample /> };

export const Linked: Story = { render: () => <LinkExample /> };

export const LongWords: Story = {
  args: {
    caption: (
      <>
        <i>Donaudampfschifffahrtsgesellschaftskapitänswitwe</i>, a photograph that was found folded into the last page
        of a ship’s log, <a href="#log">now in the reading room</a>.
      </>
    ),
    credit: "Unknown photographer, Österreichisches Donauschifffahrtsmuseumsarchiv",
  },
  render: (args) => (
    <div style={{ width: 288 }}>
      <Figure {...args} />
    </div>
  ),
};

export const OnABlock: Story = { render: () => <OnABlockExample /> };

const horses = (
  <img
    src={horseFair}
    width={1490}
    height={715}
    alt="Men lead and ride powerful horses in a circle at a busy market."
  />
);

export const EveryState: Story = {
  parameters: everyLook,
  render: () => (
    <EveryLook>
      {(place) => (
        <div style={{ display: "grid", gap: "var(--np-space-8)" }}>
          <Figure
            caption={
              <>
                {place}. <i>The Horse Fair</i>, 1852 to 1855.
              </>
            }
            credit={`Rosa Bonheur, ${met}`}
          >
            {horses}
          </Figure>
          <Figure
            caption={
              <>
                Links: <a href="#plain">plain</a>,{" "}
                <a href="#hover" className="is-hover">
                  hover
                </a>
                ,{" "}
                <a href="#focus" className="is-focus">
                  focus
                </a>
                .
              </>
            }
          >
            <a href="#horses" className="is-focus">
              {horses}
            </a>
          </Figure>
          <Figure width="full" credit={`Rosa Bonheur, ${met}`}>
            <a href="#horses-full" className="is-focus">
              {horses}
            </a>
          </Figure>
          <Figure caption="This does not show, because the picture is missing.">
            <img src="data:," alt="Nothing" />
          </Figure>
        </div>
      )}
    </EveryLook>
  ),
};
