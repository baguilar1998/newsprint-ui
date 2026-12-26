"use client";

import { createContext, useContext } from "react";

export interface TabPart {
  id: string;
  disabled?: boolean;
}

export interface TabsInfo {
  baseId: string;
  value?: string;
  choose: (value: string) => void;
  /** The tabs and panels that are on the page now, by kind and value. */
  parts: Record<string, TabPart>;
  setPart: (key: string, part?: TabPart) => void;
}

export const TabsContext = createContext<TabsInfo | null>(null);

export function useTabs(part: string) {
  const tabs = useContext(TabsContext);
  if (!tabs) throw new Error(`${part} only works inside Tabs`);
  return tabs;
}
