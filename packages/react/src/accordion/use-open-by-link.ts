import { type RefObject, useEffect } from "react";
import { openInPlace } from "./open-in-place.ts";

function targetOf(hash: string) {
  const id = hash.slice(1);
  try {
    return document.getElementById(id) ?? document.getElementById(decodeURIComponent(id));
  } catch {
    return null;
  }
}

const withoutHash = (address: string) => address.split("#")[0];

/** Browsers open a closed part for a link to something inside it, but not for a link to the part itself. */
export function useOpenByLink(summary: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const details = summary.current?.parentElement as HTMLDetailsElement;
    let lastHash = "";

    const openFromAddress = () => {
      if (location.hash === lastHash) return;
      lastHash = location.hash;
      if (details.contains(targetOf(lastHash))) openInPlace(details);
    };

    // Pressing the same link again does not change the address, so the press itself opens the part.
    const openFromLink = (event: MouseEvent) => {
      const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>("a[href]");
      if (!link || link.target || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (withoutHash(link.href) !== withoutHash(location.href)) return;
      if (details.contains(targetOf(link.hash))) details.open = true;
    };

    openFromAddress();
    document.addEventListener("click", openFromLink);
    window.addEventListener("hashchange", openFromAddress);
    window.navigation?.addEventListener("navigatesuccess", openFromAddress);
    return () => {
      document.removeEventListener("click", openFromLink);
      window.removeEventListener("hashchange", openFromAddress);
      window.navigation?.removeEventListener("navigatesuccess", openFromAddress);
    };
  }, [summary]);
}
