"use client";

import { createContext } from "react";

export interface RadioGroupInfo {
  name: string;
  value?: string;
  defaultValue?: string;
  required?: boolean;
  onValueChange?: (value: string) => void;
}

export const RadioGroupContext = createContext<RadioGroupInfo | null>(null);
