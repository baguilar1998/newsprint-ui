import {
  Figure,
  ImageViewer,
  ImageViewerPicture,
  Text,
} from "newsprint-ui";
import { hills, quilt } from "./art.ts";

export default function InAStory() {
  return (
    <ImageViewer label="Pictures in this story">
      <Figure caption="The valley." credit="Ruth Abara">
        <ImageViewerPicture>
          <img {...hills} alt="Two hills, a low sun." />
        </ImageViewerPicture>
      </Figure>
      <Text>She sewed what she saw from the door.</Text>
      <Figure caption="A quilt." credit="Maker unknown">
        <ImageViewerPicture>
          <img {...quilt} alt="Squares and triangles." />
        </ImageViewerPicture>
      </Figure>
    </ImageViewer>
  );
}
