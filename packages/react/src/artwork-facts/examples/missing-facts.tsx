import { ArtworkFacts, Fact } from "newsprint-ui";

const work = {
  date: "1852",
  size: null,
  place: "",
  copies: 0,
};

export default function MissingFacts() {
  return (
    <ArtworkFacts>
      <Fact name="Date">{work.date}</Fact>
      <Fact name="Size">{work.size}</Fact>
      <Fact name="Place">{work.place}</Fact>
      <Fact name="Copies">{work.copies}</Fact>
    </ArtworkFacts>
  );
}
