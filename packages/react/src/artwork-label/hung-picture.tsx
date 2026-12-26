"use client";

import { type ReactNode, useRef } from "react";
import { useMissingPicture } from "../picture/use-missing-picture.ts";

export function HungPicture({ children }: { children: ReactNode }) {
  const place = useRef<HTMLDivElement>(null);
  return (
    <div ref={place} hidden={useMissingPicture(place)} className="np-artwork-label-picture">
      {children}
    </div>
  );
}
