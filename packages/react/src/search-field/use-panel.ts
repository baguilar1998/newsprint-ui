import { type RefObject, useLayoutEffect } from "react";

const lowest = 96;
const enough = 180;

/**
 * Shows the panel above everything, so that a dialog cannot cut it off. The room is measured above the keyboard of a phone,
 * which CSS does not know. The place is for browsers that cannot tie the panel to the box in CSS.
 */
export function usePanel(box: RefObject<HTMLElement | null>, panel: RefObject<HTMLElement | null>, isShown: boolean) {
  useLayoutEffect(() => {
    const element = panel.current;
    if (!isShown || !element) return;
    const isAboveAll = "showPopover" in element;
    if (isAboveAll) {
      element.popover = "manual";
      element.showPopover();
    }

    const gaps = 2 * Number.parseFloat(getComputedStyle(element).marginBlockEnd);
    const place = () => {
      const { top, bottom, left, width } = box.current!.getBoundingClientRect();
      const start = visualViewport?.offsetTop ?? 0;
      const end = start + (visualViewport?.height ?? innerHeight);
      const below = end - bottom - gaps;
      const above = top - start - gaps;
      const goesAbove = isAboveAll && below < enough && above > below;
      const sizes = {
        room: Math.max(goesAbove ? above : below, isAboveAll ? lowest : enough),
        block: goesAbove ? document.documentElement.clientHeight - top : bottom,
        left,
        width,
      };
      element.toggleAttribute("data-above", goesAbove);
      for (const [name, size] of Object.entries(sizes)) {
        element.style.setProperty(`--np-search-field-${name}`, `${size}px`);
      }
    };
    place();
    visualViewport?.addEventListener("resize", place);
    visualViewport?.addEventListener("scroll", place);
    document.addEventListener("scroll", place, { capture: true, passive: true });
    return () => {
      visualViewport?.removeEventListener("resize", place);
      visualViewport?.removeEventListener("scroll", place);
      document.removeEventListener("scroll", place, { capture: true });
    };
  }, [box, panel, isShown]);
}
