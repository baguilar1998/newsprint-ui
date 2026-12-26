"use client";

import {
  Children,
  type ComponentProps,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { flushSync } from "react-dom";
import { Text } from "../text/index.ts";
import { useTabs } from "./tabs-context.ts";

export interface TabPanelProps extends Omit<ComponentProps<"div">, "hidden"> {
  /** Ties the panel to the tab with the same value. */
  value: string;
}

const focusable =
  "a[href], button, input, select, textarea, summary, iframe, audio[controls], video[controls], [contenteditable], [tabindex]";

function hasFocusable(panel: HTMLElement) {
  return [...panel.querySelectorAll<HTMLElement>(focusable)].some(
    (element) => element.tabIndex >= 0 && !element.matches(":disabled") && element.checkVisibility(),
  );
}

function isWords(children: TabPanelProps["children"]) {
  const parts = Children.toArray(children);
  return parts.length > 0 && parts.every((part) => typeof part === "string" || typeof part === "number");
}

export function TabPanel({ value, id, ref, tabIndex, className, children, ...props }: TabPanelProps) {
  const { baseId, value: chosenValue, choose, parts, setPart } = useTabs("TabPanel");
  const place = useRef<HTMLDivElement>(null);
  const [needsFocus, setNeedsFocus] = useState(false);
  const ownId = id ?? `${baseId}-panel-${encodeURIComponent(value)}`;
  const chosen = value === chosenValue;
  const tab = parts[`tab ${value}`];
  const closed = Boolean(tab?.disabled);

  useImperativeHandle(ref, () => place.current!);

  useLayoutEffect(() => {
    setPart(`panel ${value}`, { id: ownId });
    return () => setPart(`panel ${value}`);
  }, [setPart, value, ownId]);

  // React writes hidden="until-found" as hidden="", which the browser's search skips. Chromium still tells screen readers
  // about a panel that is hidden this way, so it needs aria-hidden too.
  useLayoutEffect(() => {
    const panel = place.current;
    if (chosen || !panel) return;
    panel.setAttribute("hidden", closed ? "" : "until-found");
    panel.setAttribute("aria-hidden", "true");
    return () => panel.removeAttribute("aria-hidden");
  }, [chosen, closed]);

  // React has no onBeforeMatch. The old panel must be gone before the browser scrolls to the words, and the browser stops
  // before the panels around this one unless it can remove the attribute itself.
  useEffect(() => {
    const panel = place.current;
    const open = (event: Event) => {
      if (event.target !== panel) return;
      flushSync(() => choose(value));
      panel?.setAttribute("hidden", "until-found");
    };
    panel?.addEventListener("beforematch", open);
    return () => panel?.removeEventListener("beforematch", open);
  });

  // The browser looks for the target of the address before the panels can open.
  // biome-ignore lint/correctness/useExhaustiveDependencies: only when the page starts
  useEffect(() => {
    const panel = place.current;
    const target = panel?.matches(":target") ? panel : panel?.querySelector(":target");
    if (!target) return;
    const timer = setTimeout(() => {
      if (panel?.getAttribute("hidden") !== "until-found") return;
      flushSync(() => choose(value));
      target.scrollIntoView();
    });
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const panel = place.current;
    if (!panel || !chosen || tabIndex !== undefined) return;
    const check = () => setNeedsFocus(panel === document.activeElement || !hasFocusable(panel));
    check();
    const observer = new MutationObserver(check);
    observer.observe(panel, {
      subtree: true,
      childList: true,
      attributeFilter: ["tabindex", "disabled", "href", "hidden", "open", "controls", "contenteditable"],
    });
    return () => observer.disconnect();
  }, [chosen, tabIndex]);

  return (
    <div
      role="tabpanel"
      aria-labelledby={tab?.id ?? `${baseId}-tab-${encodeURIComponent(value)}`}
      {...props}
      ref={place}
      id={ownId}
      hidden={!chosen}
      tabIndex={chosen ? (tabIndex ?? (needsFocus ? 0 : undefined)) : undefined}
      className={["np-tab-panel", className].filter(Boolean).join(" ")}
    >
      {isWords(children) ? <Text>{children}</Text> : children}
    </div>
  );
}
