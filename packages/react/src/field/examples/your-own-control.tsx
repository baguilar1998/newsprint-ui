import { Field, Text, useFieldControl } from "newsprint-ui";
import { type ComponentProps, useState } from "react";

function Slider(props: ComponentProps<"input">) {
  return <input type="range" {...useFieldControl(props)} />;
}

export default function YourOwnControl() {
  const [size, setSize] = useState(40);
  return (
    <Field
      label="Print size"
      hint="The longest side, in centimetres."
    >
      <Slider
        min={20}
        max={120}
        value={size}
        onChange={(event) =>
          setSize(event.target.valueAsNumber)
        }
        style={{
          width: "100%",
          height: "var(--np-control-size)",
          accentColor: "var(--np-color-ink)",
        }}
      />
      <Text size="base">{size} cm</Text>
    </Field>
  );
}
