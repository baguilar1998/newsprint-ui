import {
  Carousel,
  Figure,
  ImageViewer,
  ImageViewerPicture,
} from "newsprint-ui";
import { fruit, hills, stair } from "./art.ts";

const photos = [
  {
    art: hills,
    caption: "Six in the morning.",
    alt: "A low sun.",
  },
  {
    art: stair,
    caption: "Up to the studio.",
    alt: "A stair.",
  },
  { art: fruit, caption: "Lunch.", alt: "Three fruits." },
];

export default function InACarousel() {
  return (
    <ImageViewer label="A day in the studio">
      <Carousel label="A day in the studio" layout="one">
        {photos.map(({ art, caption, alt }) => (
          <Figure key={caption} caption={caption}>
            <ImageViewerPicture>
              <img {...art} alt={alt} />
            </ImageViewerPicture>
          </Figure>
        ))}
      </Carousel>
    </ImageViewer>
  );
}
