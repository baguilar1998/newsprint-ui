import type { Meta, StoryObj } from "@storybook/react-vite";
import { EveryLook, everyLook } from "../../stories/every-look.tsx";
import ARecipeExample from "./examples/a-recipe.tsx";
import BasicExample from "./examples/basic.tsx";
import MissingFactsExample from "./examples/missing-facts.tsx";
import OnABlockExample from "./examples/on-a-block.tsx";
import SeveralValuesExample from "./examples/several-values.tsx";
import WithLinksExample from "./examples/with-links.tsx";
import { ArtworkFacts, Fact } from "./index.ts";

const meta = {
  title: "Components/Artwork facts",
  component: ArtworkFacts,
  decorators: (Story, { parameters }) =>
    parameters.layout === "fullscreen" ? (
      <Story />
    ) : (
      <div style={{ width: "min(40rem, 100vw - 2rem)" }}>
        <Story />
      </div>
    ),
} satisfies Meta<typeof ArtworkFacts>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = { render: () => <BasicExample /> };
export const WithLinks: Story = { render: () => <WithLinksExample /> };
export const MissingFacts: Story = { render: () => <MissingFactsExample /> };
export const SeveralValues: Story = { render: () => <SeveralValuesExample /> };
export const ARecipe: Story = { render: () => <ARecipeExample /> };
export const OnABlock: Story = { render: () => <OnABlockExample /> };

export const LongWords: Story = {
  render: () => (
    <div style={{ display: "grid", gap: "var(--np-space-12)" }}>
      {[288, 240].map((width) => (
        <ArtworkFacts key={width} style={{ width }}>
          <Fact name="Collection">The Metropolitan Museum of Art</Fact>
          <Fact name="Donaudampfschifffahrtsgesellschaft">Lent by the Rijksmuseum</Fact>
          <Fact name="Where it was shown before this exhibition">
            <a href="#archive">https://example.com/archive/1893/aristide-bruant-dans-son-cabaret</a>
          </Fact>
        </ArtworkFacts>
      ))}
    </div>
  ),
};

export const EveryState: Story = {
  parameters: everyLook,
  render: () => (
    <EveryLook>
      {(place) => (
        <ArtworkFacts>
          <Fact name="Place">{place}</Fact>
          <Fact name="Medium">
            Lithograph printed in four colours, on <a href="#paper">machine wove paper</a>, and pasted on linen
          </Fact>
          <Fact name="Size">
            138 × 99 cm
            <br />
            54 × 39 in
          </Fact>
          <Fact name="Collection">
            <a href="#museum">The Metropolitan Museum of Art</a>
          </Fact>
          <Fact name="Nothing">{null}</Fact>
          <Fact name="Printers">
            <ul>
              <li>
                <a href="#hover" className="is-hover">
                  Hover
                </a>
              </li>
              <li>
                <a href="#focus" className="is-focus">
                  Focus
                </a>
              </li>
              <li>
                <a href="#pressed" className="is-pressed">
                  Pressed
                </a>
              </li>
            </ul>
          </Fact>
          <Fact name="Notes">
            <p>He was known for insulting the customers between songs.</p>
            <p>From across a street you would know him at once.</p>
          </Fact>
        </ArtworkFacts>
      )}
    </EveryLook>
  ),
};
