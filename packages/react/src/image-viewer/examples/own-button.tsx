import {
  Button,
  Figure,
  ImageViewer,
  ImageViewerPicture,
} from "newsprint-ui";
import { useRef } from "react";
import { hills, quilt } from "./art.ts";

export default function OwnButton() {
  const viewer = useRef<HTMLDialogElement>(null);
  return (
    <ImageViewer ref={viewer} label="Both sides">
      <Figure>
        <ImageViewerPicture caption="The front.">
          <img {...quilt} alt="Squares and triangles." />
        </ImageViewerPicture>
      </Figure>
      <Figure>
        <ImageViewerPicture caption="The back.">
          <img {...hills} alt="Two hills, a low sun." />
        </ImageViewerPicture>
      </Figure>
      <Button onClick={() => viewer.current?.showModal()}>
        See both sides
      </Button>
    </ImageViewer>
  );
}
