import {
  Carousel,
  Figure,
  PageSection,
} from "newsprint-ui";
import { fruit, hills, quilt, stair } from "./art.ts";

const views = [
  { art: hills, caption: "The first room, at dusk." },
  { art: stair, caption: "The way up." },
  { art: quilt, caption: "One of nine quilts." },
  { art: fruit, caption: "The café, after closing." },
  { art: hills, caption: "The same hills, a year on." },
];

export default function Views() {
  return (
    <PageSection title="Inside the show" layout="above">
      <Carousel label="Views of the show">
        {views.map(({ art, caption }) => (
          <Figure key={caption} caption={caption}>
            <img {...art} alt="" />
          </Figure>
        ))}
      </Carousel>
    </PageSection>
  );
}
