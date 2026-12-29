import { Carousel, Figure } from "newsprint-ui";
import { fruit, hills, stair } from "./art.ts";

export default function One() {
  return (
    <Carousel label="A day in the studio" layout="one">
      <Figure
        caption="Six in the morning."
        credit="Ruth Abara"
      >
        <img {...hills} alt="Two hills and a low sun." />
      </Figure>
      <Figure
        caption="Up to the studio."
        credit="Ruth Abara"
      >
        <img {...stair} alt="A crooked stair." />
      </Figure>
      <Figure caption="Lunch." credit="Ruth Abara">
        <img {...fruit} alt="Three pieces of fruit." />
      </Figure>
    </Carousel>
  );
}
