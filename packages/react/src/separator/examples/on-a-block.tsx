import { Separator, Text } from "newsprint-ui";

export default function OnABlock() {
  return (
    <div
      data-np-block="green"
      style={{
        display: "grid",
        gap: "var(--np-space-3)",
        padding: "var(--np-space-4)",
      }}
    >
      <Text size="base">Open until 6</Text>
      <Separator />
      <Text size="base">Late on Fridays, until 9</Text>
    </div>
  );
}
