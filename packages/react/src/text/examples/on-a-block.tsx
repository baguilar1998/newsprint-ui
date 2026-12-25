import { Text } from "newsprint-ui";

export default function OnABlock() {
  return (
    <div data-np-block="green" style={{ padding: 32 }}>
      <Text>The first photobook was about seaweed.</Text>
      <Text size="small" tone="soft">
        Ines Calloway, 12 December
      </Text>
    </div>
  );
}
