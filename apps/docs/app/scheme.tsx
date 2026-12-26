import { Button } from "newsprint-ui";
import { useSyncExternalStore } from "react";

export type Scheme = "light" | "dark";

const key = "scheme";
const listeners = new Set<() => void>();
let chosen: Scheme | undefined;

function readScheme() {
  try {
    const saved = localStorage.getItem(key);
    return saved === "light" || saved === "dark" ? saved : undefined;
  } catch {
    return chosen;
  }
}

function chooseScheme(scheme: Scheme) {
  chosen = scheme;
  try {
    localStorage.setItem(key, scheme);
  } catch {}
  for (const listener of listeners) listener();
}

/** Other tabs, and the pattern pages shown inside a page, hear the same choice. */
function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export const useScheme = () => useSyncExternalStore(subscribe, readScheme, () => undefined);

/** Runs before the first paint, so that a page does not start light and turn dark. */
export const schemeScript = `try{const scheme=localStorage.getItem("${key}");if(scheme==="light"||scheme==="dark")document.documentElement.dataset.npScheme=scheme}catch{}`;

export function SchemeSwitch() {
  const scheme = useScheme();
  return (
    <>
      <Button aria-pressed={scheme === "light"} onClick={() => chooseScheme("light")}>
        Light
      </Button>
      <Button aria-pressed={scheme === "dark"} onClick={() => chooseScheme("dark")}>
        Dark
      </Button>
    </>
  );
}
