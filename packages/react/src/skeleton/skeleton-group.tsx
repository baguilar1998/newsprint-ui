"use client";

import { type ComponentProps, useEffect, useState, useSyncExternalStore } from "react";

export interface SkeletonGroupProps extends ComponentProps<"div"> {
  /** The words read out while loading. */
  loadingText?: string;
}

/** The same wait as in skeleton.css. */
const delay = 300;

const neverChanges = () => () => {};

/** Screen readers often miss words that appear together with their element, so in the browser they come a little later. */
function useWordsAreThere() {
  const isFromServer = useSyncExternalStore(
    neverChanges,
    () => false,
    () => true,
  );
  const [isLate, setIsLate] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLate(true), delay);
    return () => clearTimeout(timer);
  }, []);

  return isFromServer || isLate;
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
