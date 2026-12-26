import { useEffect, useRef } from "react";
import { useLocation } from "react-router";

/** A new page does not load a new document, so the focus has to be moved by hand. */
export function useFocusOnNewPage() {
  const { pathname, hash } = useLocation();
  const last = useRef(pathname + hash);

  useEffect(() => {
    if (last.current === pathname + hash) return;
    last.current = pathname + hash;
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    if (target && !target.hasAttribute("tabindex")) target.tabIndex = -1;
    (target ?? document.getElementById("content"))?.focus({ preventScroll: true });
  }, [pathname, hash]);
}
