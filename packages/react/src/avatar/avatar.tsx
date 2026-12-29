"use client";

import { type ComponentProps, type ReactNode, useImperativeHandle, useRef } from "react";
import { useMissingPicture } from "../picture/use-missing-picture.ts";
import { initialsOf } from "./initials.ts";

export type AvatarSize = "small" | "medium" | "large";

export interface AvatarProps extends Omit<ComponentProps<"span">, "children"> {
  /** The name of the person or the publication. Its initials show when there is no picture. */
  name: string;
  /** An image, with an empty alt. It fills a square and may be cropped. */
  picture?: ReactNode;
  /** Small stands beside one line, medium beside two, and large in a text about the person. */
  size?: AvatarSize;
  /** Other letters than the ones taken from the name. One or two fit. */
  initials?: string;
  /** Use it when the name is not printed beside the picture. Screen readers then say the name. */
  alone?: boolean;
}

export function Avatar({
  name,
  picture,
  size = "medium",
  initials = initialsOf(name),
  alone = false,
  className,
  hidden,
  ref,
  ...props
}: AvatarProps) {
  const place = useRef<HTMLSpanElement>(null);
  const missing = useMissingPicture(place);
  useImperativeHandle(ref, () => place.current as HTMLSpanElement, []);

  const access = alone ? { role: "img", "aria-label": name } : { "aria-hidden": true };
  return (
    <span
      {...access}
      {...props}
      ref={place}
      hidden={hidden || (!initials && (missing || !picture))}
      data-picture={picture && missing !== undefined ? (missing ? "missing" : "shown") : undefined}
      className={["np-avatar", `np-avatar-${size}`, className].filter(Boolean).join(" ")}
    >
      <span className="np-avatar-initials">
        <span>{initials}</span>
      </span>
      {picture}
    </span>
  );
}
