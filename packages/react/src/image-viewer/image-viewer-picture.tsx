"use client";

import {
  type ComponentProps,
  type MouseEvent,
  type ReactNode,
  useContext,
  useId,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useSyncExternalStore,
} from "react";
import { FigureWords } from "../figure/figure-words.ts";
import { IconButton } from "../icon-button/index.ts";
import { ZoomInIcon } from "../icons/index.ts";
import { useMissingPicture } from "../picture/use-missing-picture.ts";
import { type PagePicture, useViewer } from "./viewer-context.ts";

export interface ImageViewerPictureProps extends ComponentProps<"span"> {
  /** A larger file for the viewer, as its own image. It is loaded when a reader opens it. */
  large?: ReactNode;
  /** What the picture shows. In a Figure, the viewer takes the caption of the Figure. */
  caption?: ReactNode;
  /** Who made the picture, or who owns it. In a Figure, the viewer takes the credit of the Figure. */
  credit?: ReactNode;
}

const neverChanges = () => () => {};

export function ImageViewerPicture({
  large,
  caption,
  credit,
  className,
  hidden,
  ref,
  onClick,
  children,
  ...props
}: ImageViewerPictureProps) {
  const { openText, add, open } = useViewer();
  const words = useContext(FigureWords);
  const place = useRef<HTMLSpanElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const picture = useRef<PagePicture>(null);
  const missing = useMissingPicture(place);
  const id = useId();
  const isReady = useSyncExternalStore(
    neverChanges,
    () => true,
    () => false,
  );
  useImperativeHandle(ref, () => place.current!, []);

  useLayoutEffect(() => {
    picture.current = {
      place: place.current!,
      picture: children,
      large,
      caption: caption ?? words.caption,
      credit: credit ?? words.credit,
    };
  });
  useLayoutEffect(() => add(picture), [add]);

  const handleClick = (event: MouseEvent<HTMLSpanElement>) => {
    onClick?.(event);
    const isLink = event.target instanceof Element && event.target.closest("a[href]");
    if (event.defaultPrevented || isLink || !picture.current) return;
    // So that focus comes back here, also after a press on the picture.
    button.current?.focus({ preventScroll: true });
    open(picture.current);
  };

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: the button does the same
    // biome-ignore lint/a11y/useKeyWithClickEvents: the button does the same
    <span
      {...props}
      ref={place}
      hidden={hidden || missing}
      className={["np-image-viewer-picture", className].filter(Boolean).join(" ")}
      data-ready={isReady ? "" : undefined}
      onClick={handleClick}
    >
      <span id={`${id}picture`} className="np-image-viewer-page-picture">
        {children}
      </span>
      {isReady && (
        <IconButton
          ref={button}
          id={`${id}button`}
          label={openText}
          aria-labelledby={`${id}button ${id}picture`}
          aria-haspopup="dialog"
          className="np-image-viewer-open"
        >
          <ZoomInIcon />
        </IconButton>
      )}
    </span>
  );
}
