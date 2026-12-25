import { Text, TextLink } from "newsprint-ui";

export default function NewTab() {
  return (
    <Text>
      I agree to the{" "}
      <TextLink href="#terms" target="_blank">
        Terms
      </TextLink>
      .
    </Text>
  );
}
