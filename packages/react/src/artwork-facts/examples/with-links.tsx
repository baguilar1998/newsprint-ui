import { ArtworkFacts, Fact } from "newsprint-ui";

export default function WithLinks() {
  return (
    <ArtworkFacts>
      <Fact name="Artist">
        <a href="#artist">Henri de Toulouse-Lautrec</a>
      </Fact>
      <Fact name="Collection">
        <a href="#museum">The Metropolitan Museum of Art</a>
      </Fact>
      <Fact name="Credit">
        Harris Brisbane Dick Fund, 1932
      </Fact>
    </ArtworkFacts>
  );
}
