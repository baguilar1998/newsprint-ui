import { useEffect, useRef } from "react";

const isTyping = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (target.isContentEditable || target.closest("input, textarea, select, [role='textbox']") !== null);

/** "/" opens the search, unless someone is typing. Control or Command with K always does. */
export function useSearchKeys(open: () => void) {
  const latest = useRef(open);
  useEffect(() => {
    latest.current = open;
  });

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      const { key, ctrlKey, metaKey, altKey, shiftKey } = event;
      const slash = key === "/" && !ctrlKey && !metaKey && !altKey && !isTyping(event.target);
      const letter = key.toLowerCase() === "k" && (ctrlKey || metaKey) && !altKey && !shiftKey;
      if (event.defaultPrevented || event.isComposing || !(slash || letter)) return;
      event.preventDefault();
      const other = document.querySelector("dialog:modal:not(.search)");
      if (!other) latest.current();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);
}
