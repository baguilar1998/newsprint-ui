import {
  Carousel,
  PageSection,
  StoryTeaser,
} from "newsprint-ui";
import { fruit, hills, quilt, stair } from "./art.ts";

const works = [
  { title: "Patchwork", date: "1830", art: quilt },
  { title: "Dusk", date: "1851", art: hills },
  { title: "Stair", date: "1852", art: stair },
  { title: "Three apples", date: "1878", art: fruit },
  { title: "Patchwork again", date: "1880", art: quilt },
  { title: "Tower stair", date: "1893", art: stair },
];

export default function Works() {
  return (
    <PageSection title="Hanging nearby" layout="above">
      <Carousel label="Works hanging nearby">
        {works.map(({ title, date, art }) => (
          <StoryTeaser
            key={title}
            picture={<img {...art} alt="" />}
            title={<a href="#work">{title}</a>}
            details={date}
          />
        ))}
      </Carousel>
    </PageSection>
  );
}
