"use client";

import { type ComponentProps, useLayoutEffect } from "react";
import { useTabs } from "./tabs-context.ts";

export interface TabProps extends Omit<ComponentProps<"button">, "value"> {
  /** Ties the tab to the panel with the same value. */
  value: string;
}

export function Tab({ value, id, disabled, className, onClick, ...props }: TabProps) {
  const { baseId, value: chosenValue, choose, parts, setPart } = useTabs("Tab");
  const ownId = id ?? `${baseId}-tab-${encodeURIComponent(value)}`;
  const chosen = value === chosenValue;
  const chosenTab = parts[`tab ${chosenValue}`];
  const nothingToEnter = Object.keys(parts).length > 0 && (!chosenTab || chosenTab.disabled);

  useLayoutEffect(() => {
    setPart(`tab ${value}`, { id: ownId, disabled });
    return () => setPart(`tab ${value}`);
  }, [setPart, value, ownId, disabled]);

  return (
    <button
      type="button"
      role="tab"
      {...props}
      id={ownId}
      disabled={disabled}
      aria-selected={chosen}
      aria-controls={parts[`panel ${value}`]?.id}
      tabIndex={chosen || nothingToEnter ? 0 : -1}
      className={["np-tab", className].filter(Boolean).join(" ")}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        // Safari does not focus a button on click, and the arrow keys need it.
        event.currentTarget.focus({ preventScroll: true });
        choose(value);
      }}
    />
  );
}
