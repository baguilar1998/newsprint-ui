import type { ComponentProps } from "react";
import { type TextSize, type TextTone, textClass } from "./text-class.ts";

export interface TextProps extends ComponentProps<"p"> {
  /** Reading and large are for reading, in the serif. Base and small are for facts and captions, in the sans. */
  size?: TextSize;
  /** Use soft for captions, dates and other words that matter less. */
  tone?: TextTone;
}

export function Text({ size, tone, className, ...props }: TextProps) {
  return <p {...props} className={textClass({ size, tone, className })} />;
}
