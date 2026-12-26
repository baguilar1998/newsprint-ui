import { createContext } from "react";

/** The name that the parts of one accordion share, when only one of them can be open. */
export const AccordionContext = createContext<string | undefined>(undefined);
