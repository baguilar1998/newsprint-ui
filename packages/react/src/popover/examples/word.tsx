import { Footnote, Text } from "newsprint-ui";

export default function Word() {
  return (
    <Text>
      Hokusai was a master of{" "}
      <Footnote word="ukiyo-e">
        “Pictures of the floating world”: prints of actors,
        travel and city life, made from about 1670 to 1900.
      </Footnote>
      , and seventy when he drew the wave.
    </Text>
  );
}
