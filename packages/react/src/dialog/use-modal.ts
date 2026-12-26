import { type RefObject, useLayoutEffect, useRef } from "react";
import { closeOnClickOutside } from "./close.ts";

const focusable = "a[href], button, input, select, textarea, summary, [tabindex]";

function outerBlock(element: Element | null): Element | null {
  const block = element?.closest("[data-np-block]");
  return block ? (outerBlock(block.parentElement) ?? block) : null;
}

/** A block is always light, but a dialog written inside it belongs to the page. */
function matchPage(dialog: HTMLDialogElement) {
  const hasOwnColours = dialog.dataset.npScheme || dialog.dataset.npBlock !== undefined;
  const page = !hasOwnColours && outerBlock(dialog)?.parentElement;
  if (page) dialog.style.colorScheme = getComputedStyle(page).colorScheme;
}

function prepare(dialog: HTMLDialogElement, clicked: HTMLElement | null) {
  // Safari does not focus a button that is clicked, so it would not know where to return.
  clicked?.focus({ preventScroll: true });
  matchPage(dialog);
  dialog.toggleAttribute("data-np-scrollbar", innerWidth > document.documentElement.clientWidth);
}

interface ModalOptions {
  open?: boolean;
  closedby: "any" | "closerequest" | "none";
}

export function useModal(ref: RefObject<HTMLDialogElement | null>, { open, closedby }: ModalOptions) {
  const clicked = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    const dialog = ref.current!;
    const remember = (event?: Event) => {
      const target = event?.type === "click" && event.target instanceof Element ? event.target : null;
      clicked.current = target?.closest<HTMLElement>(focusable) ?? null;
    };
    const beforeToggle = (event: Event) => {
      if ((event as ToggleEvent).newState === "open") prepare(dialog, clicked.current);
    };
    // The click that made this dialog appear has already passed.
    remember(window.event);
    document.addEventListener("click", remember, true);
    document.addEventListener("focusin", remember, true);
    dialog.addEventListener("beforetoggle", beforeToggle);
    return () => {
      document.removeEventListener("click", remember, true);
      document.removeEventListener("focusin", remember, true);
      dialog.removeEventListener("beforetoggle", beforeToggle);
    };
  }, [ref]);

  useLayoutEffect(() => {
    const dialog = ref.current!;
    if (open && !dialog.open) {
      // Safari before 26 has no beforetoggle for dialogs.
      prepare(dialog, clicked.current);
      dialog.showModal();
    }
    return () => dialog.close();
  }, [ref, open]);

  useLayoutEffect(() => {
    if (closedby === "any" && !("closedBy" in HTMLDialogElement.prototype)) return closeOnClickOutside(ref.current!);
  }, [ref, closedby]);
}
