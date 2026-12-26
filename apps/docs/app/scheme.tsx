import { Button } from "newsprint-ui";
import { useSyncExternalStore } from "react";
import { savedChoice } from "./saved-choice.ts";

export type Scheme = "light" | "dark";

const key = "scheme";
const { choose, useChoice } = savedChoice<Scheme>(key, ["light", "dark"]);

export const useScheme = useChoice;

/** Runs before the first paint, so that a page does not start light and turn dark. */
export const schemeScript = `try{const scheme=localStorage.getItem("${key}");if(scheme==="light"||scheme==="dark")document.documentElement.dataset.npScheme=scheme}catch{}`;

const darkDevice = "(prefers-color-scheme: dark)";

function subscribeToDevice(listener: () => void) {
  const query = matchMedia(darkDevice);
  query.addEventListener("change", listener);
  return () => query.removeEventListener("change", listener);
}

const readDevice = (): Scheme => (matchMedia(darkDevice).matches ? "dark" : "light");

export function SchemeSwitch() {
  const device = useSyncExternalStore(subscribeToDevice, readDevice, () => undefined);
  const scheme = useScheme() ?? device;
  return (
    <>
      <Button aria-pressed={scheme === "light"} onClick={() => choose("light")}>
        Light
      </Button>
      <Button aria-pressed={scheme === "dark"} onClick={() => choose("dark")}>
        Dark
      </Button>
    </>
  );
}
