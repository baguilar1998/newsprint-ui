"use client";

import { createContext, type ReactNode } from "react";

/** What a Figure says about the picture inside it. */
export const FigureWords = createContext<{ caption?: ReactNode; credit?: ReactNode }>({});
