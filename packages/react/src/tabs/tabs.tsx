"use client";

import { type ComponentProps, useId, useState } from "react";
import { type TabPart, TabsContext } from "./tabs-context.ts";

export interface TabsProps extends Omit<ComponentProps<"div">, "defaultValue"> {
  /** The chosen tab, when your own state holds it. */
  value?: string;
  /** The tab chosen at the start. */
  defaultValue?: string;
  /** Gets the new value. */
  onValueChange?: (value: string) => void;
}

export function Tabs({ value, defaultValue, onValueChange, className, ...props }: TabsProps) {
  const baseId = useId();
  const [ownValue, setOwnValue] = useState(defaultValue);
  const [parts, setParts] = useState<Record<string, TabPart>>({});
  const chosen = value === undefined ? ownValue : value;

  const choose = (next: string) => {
    if (next === chosen) return;
    setOwnValue(next);
    onValueChange?.(next);
  };

  const [setPart] = useState(() => (key: string, part?: TabPart) => {
    setParts(({ [key]: _, ...others }) => (part ? { ...others, [key]: part } : others));
  });

  return (
    <TabsContext value={{ baseId, value: chosen, choose, parts, setPart }}>
      <div {...props} className={["np-tabs", className].filter(Boolean).join(" ")} />
    </TabsContext>
  );
}
