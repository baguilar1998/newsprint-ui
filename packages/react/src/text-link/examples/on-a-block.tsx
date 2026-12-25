import { Text, TextLink } from "newsprint-ui";

export default function OnABlock() {
  return (
    <div data-np-block="blue" style={{ padding: 32 }}>
      <Text>
        From{" "}
        <TextLink href="#series">Paper and ink</TextLink>, a
        series about how prints are made.
      </Text>
    </div>
  );
}
