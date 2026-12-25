import { createContext, type ReactNode, useContext } from "react";

export interface Print {
  /** Shapes on a sheet of 400 by 400, or 820 by 400 when it is wide. A poster is 1200 by 600. */
  shapes: ReactNode;
  /** Two columns, always or only above 860px. */
  wide?: "always" | "on desktop";
  /** Puts the parts of the example under each other, at full width. */
  stacked?: boolean;
}

export type Prints = Record<string, Print>;

export const PrintsContext = createContext<Prints>({});

export function usePrint(name: string) {
  const print = useContext(PrintsContext)[name];
  if (!print) throw new Error(`There is no print called ${name}`);
  return print;
}

/** The paper is always light, so the art looks the same in both schemes. */
export function Canvas({ print, viewBox, children }: { print: Print; viewBox: string; children?: ReactNode }) {
  return (
    <div className="canvas" data-np-scheme="light">
      <svg aria-hidden="true" viewBox={viewBox} preserveAspectRatio="xMaxYMin slice">
        {print.shapes}
      </svg>
      {children && <div className={print.stacked ? "canvas-work canvas-work-stacked" : "canvas-work"}>{children}</div>}
    </div>
  );
}
