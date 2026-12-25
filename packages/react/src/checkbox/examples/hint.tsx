import { Checkbox } from "newsprint-ui";

export default function WithHint() {
  return (
    <Checkbox
      name="print-name"
      hint="Without it, we print your letter as “a reader”."
    >
      Print my name
    </Checkbox>
  );
}
