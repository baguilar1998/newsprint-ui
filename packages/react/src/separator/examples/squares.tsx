import { Separator, Text } from "newsprint-ui";

export default function Squares() {
  return (
    <div
      style={{ display: "grid", gap: "var(--np-space-6)" }}
    >
      <Text>The last ferry left without her.</Text>
      <Separator variant="squares" />
      <Text>In spring, a letter came.</Text>
    </div>
  );
}
