import type { ComponentProps, ReactNode } from "react";
import { Heading, type HeadingLevel } from "../heading/index.ts";
import { HungPicture } from "./hung-picture.tsx";

export interface ArtworkLabelProps extends Omit<ComponentProps<"section">, "title"> {
  /** The title of the work. */
  title: ReactNode;
  /** Who made it. Can be a link. */
  artist?: ReactNode;
  /** A soft line under the artist, such as where and when they lived. */
  artistDetails?: ReactNode;
  /** An image of the work. It hangs on wall grey beside the label, and is never cropped. */
  picture?: ReactNode;
  /** Buttons under the text. */
  actions?: ReactNode;
  /** The level of the title in the outline of the page. It never changes the size. */
  level?: HeadingLevel;
}

export function ArtworkLabel({
  title,
  artist,
  artistDetails,
  picture,
  actions,
  level = 1,
  className,
  children,
  ...props
}: ArtworkLabelProps) {
  return (
    <section {...props} className={["np-artwork-label np-layout", className].filter(Boolean).join(" ")}>
      {/* An empty scheme brings back the page's own colours inside a block. */}
      <div data-np-scheme="" className="np-artwork-label-wall np-grid">
        {picture && <HungPicture>{picture}</HungPicture>}
        <div className="np-artwork-label-card">
          <Heading level={level} size="heading">
            {title}
          </Heading>
          {artist && <p className="np-artwork-label-artist">{artist}</p>}
          {artistDetails && <p className="np-artwork-label-artist-details">{artistDetails}</p>}
          {children && <div className="np-artwork-label-text">{children}</div>}
          {actions && <div className="np-artwork-label-actions">{actions}</div>}
        </div>
      </div>
    </section>
  );
}
