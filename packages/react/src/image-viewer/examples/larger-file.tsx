import {
  Figure,
  ImageViewer,
  ImageViewerPicture,
} from "newsprint-ui";
import { stair } from "./art.ts";

const alt = "A crooked stair with a window.";

export default function LargerFile() {
  return (
    <ImageViewer label="The stair">
      <Figure caption="The stair." credit="Ruth Abara">
        <ImageViewerPicture
          large={
            <img
              {...stair}
              width={2100}
              height={3000}
              alt={alt}
            />
          }
        >
          <img {...stair} alt={alt} />
        </ImageViewerPicture>
      </Figure>
    </ImageViewer>
  );
}
