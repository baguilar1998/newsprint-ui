"use client";

import { createContext, type ReactNode, type RefObject, useContext } from "react";

/** A picture on the page, and what the viewer shows for it. */
export interface PagePicture {
  place: HTMLElement;
  picture: ReactNode;
  large?: ReactNode;
  caption?: ReactNode;
  credit?: ReactNode;
}

export interface ViewerInfo {
  openText: string;
  add: (picture: RefObject<PagePicture | null>) => () => void;
  open: (picture: PagePicture) => void;
}

export const ViewerContext = createContext<ViewerInfo | null>(null);

export function useViewer() {
  const viewer = useContext(ViewerContext);
  if (!viewer) throw new Error("ImageViewerPicture only works inside ImageViewer");
  return viewer;
}
