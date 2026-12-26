import { useFieldControl } from "newsprint-ui";
import type { ComponentProps } from "react";

export function ColourInput(props: ComponentProps<"input">) {
  return (
    <span className="colour-input">
      <input type="color" {...useFieldControl(props)} /> <code>{props.value}</code>
    </span>
  );
}
