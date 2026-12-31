"use client";

import { type ComponentProps, type RefObject, useEffect, useImperativeHandle, useMemo, useRef, useState } from "react";
import { Dialog } from "../dialog/index.ts";
import { type PagePicture, ViewerContext, type ViewerInfo } from "./viewer-context.ts";
import { Viewing, type ViewingWords } from "./viewing.tsx";

export interface ImageViewerCount {
  /** The picture that shows. The first one is 1. */
  current: number;
  total: number;
}

export interface ImageViewerProps extends Omit<ComponentProps<"dialog">, "title" | "open" | "closedby"> {
  /** What the pictures are, such as "A day in the studio". It is read out when the viewer opens, and not shown. */
  label?: string;
  /** The name of the button on each picture. The description of the picture is read out after it. */
  openText?: string;
  /** The name of the close button. */
  closeText?: string;
  /** The name of the button that makes the picture larger. */
  zoomInText?: string;
  /** The name of the button that makes it smaller again. */
  zoomOutText?: string;
  /** The name of the arrow that goes back. */
  previousText?: string;
  /** The name of the arrow that goes on. */
  nextText?: string;
  /** The words beside the arrows, such as "2 of 5". */
  countText?: (count: ImageViewerCount) => string;
  /** Shown while a picture loads. */
  loadingText?: string;
  /** Shown in place of a picture that could not load. */
  missingText?: string;
}

const defaultCountText = ({ current, total }: ImageViewerCount) => `${current} of ${total}`;

const inPageOrder = ({ place: a }: PagePicture, { place: b }: PagePicture) =>
  a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;

interface Shown {
  pictures: PagePicture[];
  index: number;
  hasMoved: boolean;
}

export function ImageViewer({
  ref,
  label = "Pictures",
  openText = "Look closer",
  closeText = "Close",
  zoomInText = "Zoom in",
  zoomOutText = "Zoom out",
  previousText = "Previous picture",
  nextText = "Next picture",
  countText = defaultCountText,
  loadingText = "Loading the picture…",
  missingText = "This picture could not load.",
  className,
  children,
  ...props
}: ImageViewerProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [onPage] = useState(() => new Set<RefObject<PagePicture | null>>());
  const [shown, setShown] = useState<Shown>();
  useImperativeHandle(ref, () => dialog.current!, []);

  const [{ add, show, open }] = useState(() => {
    const add: ViewerInfo["add"] = (picture) => {
      onPage.add(picture);
      return () => onPage.delete(picture);
    };
    const show = (first?: PagePicture): Shown => {
      const pictures = [...onPage]
        .flatMap(({ current }) => current ?? [])
        .filter(({ place }) => place.getClientRects().length > 0)
        .sort(inPageOrder);
      return { pictures, index: Math.max(0, first ? pictures.indexOf(first) : 0), hasMoved: false };
    };
    const open: ViewerInfo["open"] = (picture) => {
      setShown(show(picture));
      dialog.current?.showModal();
    };
    return { add, show, open };
  });
  const info = useMemo(() => ({ openText, add, open }), [openText, add, open]);

  // Not the toggle event: Safari before 26 has none for dialogs.
  useEffect(() => {
    const update = () => setShown((current) => (dialog.current?.open ? (current ?? show()) : undefined));
    update();
    const observer = new MutationObserver(update);
    observer.observe(dialog.current!, { attributeFilter: ["open"] });
    return () => observer.disconnect();
  }, [show]);

  const words: ViewingWords = {
    zoomInText,
    zoomOutText,
    previousText,
    nextText,
    countText,
    loadingText,
    missingText,
  };

  return (
    <ViewerContext value={info}>
      {children}
      <Dialog
        {...props}
        ref={dialog}
        title={<span className="np-visually-hidden">{label}</span>}
        closeText={closeText}
        className={["np-image-viewer", className].filter(Boolean).join(" ")}
      >
        {shown && (
          <Viewing
            label={label}
            words={words}
            {...shown}
            onMove={(index) => setShown({ ...shown, index, hasMoved: true })}
          />
        )}
      </Dialog>
    </ViewerContext>
  );
}
