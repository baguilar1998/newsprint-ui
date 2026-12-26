import { ArtworkFacts, Fact } from "newsprint-ui";

export default function OnABlock() {
  return (
    <div
      data-np-block="blue"
      style={{ padding: "var(--np-space-6)" }}
    >
      <ArtworkFacts>
        <Fact name="Show">Paper Weather</Fact>
        <Fact name="Place">
          <a href="#place">Harbour Print Room, Bristol</a>
        </Fact>
        <Fact name="Dates">Until 28 February</Fact>
      </ArtworkFacts>
    </div>
  );
}
