import { createContext, type ReactNode, useContext, useEffect, useRef } from "react";

export interface Print {
  /** Shapes on a sheet of 400 by 400, or 820 by 400 when it is wide. A poster is 1200 by 600. */
  shapes: ReactNode;
  /** Two columns, always or only above 860px, or the full width. A full sheet is 1240 by 400, and starts at -420. */
  wide?: "always" | "on desktop" | "full";
  /** Puts the parts of the example under each other, at full width. */
  stacked?: boolean;
  /** Lets a part of a page that runs from edge to edge touch the sides and the bottom of the print. */
  edge?: boolean;
}

export type Prints = Record<string, Print>;

export const PrintsContext = createContext<Prints>({});

export function usePrint(name: string) {
  const print = useContext(PrintsContext)[name];
  if (!print) throw new Error(`There is no print called ${name}`);
  return print;
}

/**
 * An example stands at the bottom of its print. This holds its top in place, so that a tab or a part that opens makes it
 * grow downwards and does not move what was pressed.
 */
function useSteadyTop() {
  const work = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = work.current;
    const first = element?.firstElementChild;
    if (!element || !first) return;
    let width = 0;
    let frame = 0;
    const hold = () => {
      element.style.removeProperty("padding-block-start");
      element.removeAttribute("data-steady");
      const { top } = element.getBoundingClientRect();
      const zoom = element.getBoundingClientRect().width / element.offsetWidth;
      element.style.paddingBlockStart = `${(first.getBoundingClientRect().top - top) / zoom}px`;
      element.setAttribute("data-steady", "");
    };
    const observer = new ResizeObserver(() => {
      if (element.offsetWidth === width) return;
      width = element.offsetWidth;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(hold);
    });
    document.fonts.ready.then(() => observer.observe(element));
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);
  return work;
}

/** The paper is always light, so the art looks the same in both schemes. */
export function Canvas({ print, viewBox, children }: { print: Print; viewBox: string; children?: ReactNode }) {
  const work = useSteadyTop();
  return (
    <div className="canvas" data-np-scheme="light">
      <svg aria-hidden="true" viewBox={viewBox} preserveAspectRatio="xMaxYMin slice">
        {print.shapes}
      </svg>
      {children && (
        <div
          ref={work}
          // An example shows a real form, but its address is not on this site.
          onSubmit={(event) => event.preventDefault()}
          className={["canvas-work", print.stacked && "canvas-work-stacked", print.edge && "canvas-work-edge"]
            .filter(Boolean)
            .join(" ")}
        >
          {children}
        </div>
      )}
    </div>
  );
}
