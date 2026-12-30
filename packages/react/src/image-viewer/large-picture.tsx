"use client";

import { type CSSProperties, type ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useMissingPicture } from "../picture/use-missing-picture.ts";
import { Spinner } from "../spinner/index.ts";

interface Words {
  loadingText: string;
  missingText: string;
}

interface FileProps extends Words {
  zoom: number;
  /** The picture that the page already shows. It fills the place while a larger file loads. */
  behind?: ReactNode;
  onMissing?: () => void;
  children: ReactNode;
}

function shapeOf(place: HTMLElement) {
  const picture = place.querySelector("img");
  const width = picture?.naturalWidth || Number(picture?.getAttribute("width"));
  const height = picture?.naturalHeight || Number(picture?.getAttribute("height"));
  return width && height ? width / height : undefined;
}

const isLoaded = (place: HTMLElement) => [...place.querySelectorAll("img")].every((picture) => picture.complete);

function PictureFile({ zoom, behind, onMissing, loadingText, missingText, children }: FileProps) {
  const place = useRef<HTMLDivElement>(null);
  const missing = useMissingPicture(place);
  const [shape, setShape] = useState<number>();
  const [loaded, setLoaded] = useState(false);

  useLayoutEffect(() => {
    const element = place.current!;
    const update = () => {
      setShape(shapeOf(element));
      setLoaded(isLoaded(element));
    };
    update();
    element.addEventListener("load", update, true);
    return () => element.removeEventListener("load", update, true);
  }, []);

  useEffect(() => {
    if (missing) onMissing?.();
  }, [missing, onMissing]);

  const isLoading = !loaded && !missing;
  return (
    <>
      {isLoading && (
        <div className="np-image-viewer-message">
          <Spinner loadingText={loadingText} />
        </div>
      )}
      {missing && !onMissing && <p className="np-image-viewer-message">{missingText}</p>}
      <div className="np-image-viewer-room" hidden={missing}>
        <div
          className="np-image-viewer-sheet"
          data-fitted={shape ? "" : undefined}
          style={{ "--np-image-viewer-zoom": zoom, "--np-image-viewer-shape": shape } as CSSProperties}
        >
          {isLoading && behind && <div aria-hidden="true">{behind}</div>}
          <div ref={place}>{children}</div>
        </div>
      </div>
    </>
  );
}

interface LargePictureProps extends Words {
  zoom: number;
  picture: ReactNode;
  large?: ReactNode;
}

export function LargePicture({ picture, large, ...props }: LargePictureProps) {
  const [isLargeMissing, setIsLargeMissing] = useState(false);
  if (!large || isLargeMissing) return <PictureFile {...props}>{picture}</PictureFile>;
  return (
    <PictureFile key="large" {...props} behind={picture} onMissing={() => setIsLargeMissing(true)}>
      {large}
    </PictureFile>
  );
}
