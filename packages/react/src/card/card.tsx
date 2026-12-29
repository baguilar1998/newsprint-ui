import type { ComponentProps, ReactNode } from "react";
import { Heading, type HeadingLevel } from "../heading/index.ts";
import { CardPicture } from "./card-picture.tsx";

export interface CardProps extends Omit<ComponentProps<"div">, "title"> {
  /** What the card is about. If it is a link, pressing the picture or an empty part of the card opens it too. */
  title: ReactNode;
  /** A soft line under the title, such as a date, a place or a price. */
  details?: ReactNode;
  /** An image. It reaches the edges of the card, above the words or, in a wide card, beside them. */
  picture?: ReactNode;
  /** Buttons at the bottom. In a row of cards they stand at one height. */
  actions?: ReactNode;
  /** The name of a block colour, such as blue. Without it, the card is wall grey. */
  block?: string;
  /** The level of the title in the outline of the page. It never changes the size. */
  level?: HeadingLevel;
}

export function Card({ title, details, picture, actions, block, level = 3, className, children, ...props }: CardProps) {
  return (
    <div {...props} data-np-block={block} className={["np-card np-layout", className].filter(Boolean).join(" ")}>
      <div className="np-card-columns">
        {picture && <CardPicture>{picture}</CardPicture>}
        <div className="np-card-words">
          <Heading level={level} size="large">
            {title}
          </Heading>
          {details && <div className="np-card-details">{details}</div>}
          {children && <div className="np-card-text">{children}</div>}
          {actions && <div className="np-card-actions">{actions}</div>}
        </div>
      </div>
    </div>
  );
}
