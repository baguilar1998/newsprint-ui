import { useSyncExternalStore } from "react";

/** One choice that every page and tab remembers. */
export function savedChoice<const Value extends string>(key: string, values: readonly Value[]) {
  const listeners = new Set<() => void>();
  let chosen: Value | undefined;

  const read = () => {
    try {
      return values.find((value) => value === localStorage.getItem(key));
    } catch {
      return chosen;
    }
  };

  /** Other tabs, and the pattern pages shown inside a page, hear the same choice. */
  const subscribe = (listener: () => void) => {
    listeners.add(listener);
    window.addEventListener("storage", listener);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", listener);
    };
  };

  const choose = (value: Value) => {
    chosen = value;
    try {
      localStorage.setItem(key, value);
    } catch {}
    for (const listener of listeners) listener();
  };

  return { choose, useChoice: () => useSyncExternalStore(subscribe, read, () => undefined) };
}
