import { useEffect, useState } from "react";

/** True when it has been wanted for a while, so that a fast answer does not flash words before it. */
export function useIsLate(isWanted: boolean, wait = 300) {
  const [isLate, setIsLate] = useState(false);
  useEffect(() => {
    if (!isWanted) return;
    const timer = setTimeout(() => setIsLate(true), wait);
    return () => {
      clearTimeout(timer);
      setIsLate(false);
    };
  }, [isWanted, wait]);
  return isWanted && isLate;
}

/** Gives the words when nothing was typed for a second. Screen readers would otherwise hear a new number for each letter. */
export function useWhenQuiet(words: string, typed: string, wait = 1000) {
  const [said, setSaid] = useState("");
  // biome-ignore lint/correctness/useExhaustiveDependencies: each letter starts the wait again
  useEffect(() => {
    const timer = setTimeout(() => setSaid(words), wait);
    return () => clearTimeout(timer);
  }, [words, typed, wait]);
  return said;
}
