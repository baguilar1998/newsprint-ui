import { Children, isValidElement, type ReactNode } from "react";

interface Size {
  width?: number | string;
  height?: number | string;
}

interface PictureProps extends Size {
  src?: string | Size;
  children?: ReactNode;
}

/** Width divided by height, from an image, from the image in a picture element, or from a file that Next.js imported. */
export function pictureRatio(picture: ReactNode): number | undefined {
  if (!isValidElement<PictureProps>(picture)) return undefined;
  const { src, children, ...size } = picture.props;
  const { width, height } = src && typeof src === "object" && !size.width ? src : size;
  const ratio = Number(width) / Number(height);
  if (ratio > 0 && ratio < Number.POSITIVE_INFINITY) return ratio;
  return Children.toArray(children).map(pictureRatio).filter(Boolean).at(-1);
}
