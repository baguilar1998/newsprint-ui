"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

/** The same wait as in skeleton.css and spinner.css. */
const delay = 300;

const neverChanges = () => () => {};

/** Screen readers often miss words that appear together with their element, so in the browser they come a little later. */
export function useWordsAreThere() {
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
