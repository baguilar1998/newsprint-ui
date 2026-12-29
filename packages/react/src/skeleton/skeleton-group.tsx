"use client";

import type { ComponentProps } from "react";
import { useWordsAreThere } from "../loading/use-words-are-there.ts";

export interface SkeletonGroupProps extends ComponentProps<"div"> {
  /** The words read out while loading. */
  loadingText?: string;
}

export function SkeletonGroup({ loadingText = "Loading…", className, children, ...props }: SkeletonGroupProps) {
  const wordsAreThere = useWordsAreThere();
  return (
    <div {...props} className={["np-skeleton-group", className].filter(Boolean).join(" ")}>
      <span className="np-visually-hidden" role="status">
        {wordsAreThere ? loadingText : ""}
      </span>
      <div aria-hidden="true" inert>
        {children}
      </div>
    </div>
  );
}
