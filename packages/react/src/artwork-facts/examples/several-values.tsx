import { ArtworkFacts, Fact } from "newsprint-ui";

export default function SeveralValues() {
  return (
    <ArtworkFacts>
      <Fact name="Colours">
        <ul>
          <li>Black</li>
          <li>Red</li>
          <li>Olive</li>
        </ul>
      </Fact>
      <Fact name="Size">
        138 × 99 cm
        <br />
        54 × 39 in
      </Fact>
    </ArtworkFacts>
  );
}
