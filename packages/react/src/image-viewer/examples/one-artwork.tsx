import {
  ArtworkLabel,
  ImageViewer,
  ImageViewerPicture,
} from "newsprint-ui";
import { fruit } from "./art.ts";

export default function OneArtwork() {
  return (
    <ImageViewer label="Three apples">
      <ArtworkLabel
        level={3}
        title="Three apples"
        artist="Ruth Abara"
        picture={
          <ImageViewerPicture
            caption={<i>Three apples</i>}
            credit="Ruth Abara"
          >
            <img {...fruit} alt="Three pieces of fruit." />
          </ImageViewerPicture>
        }
      />
    </ImageViewer>
  );
}
