import { Separator, Text } from "newsprint-ui";

export default function Details() {
  return (
    <Text
      size="base"
      tone="soft"
      style={{ display: "flex", gap: "var(--np-space-3)" }}
    >
      <span>18 December</span>
      <Separator orientation="vertical" aria-hidden />
      <span>6 min read</span>
    </Text>
  );
}
