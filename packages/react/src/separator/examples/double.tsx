import { Heading, Separator, Text } from "newsprint-ui";

export default function Double() {
  return (
    <section
      style={{ display: "grid", gap: "var(--np-space-3)" }}
    >
      <Separator variant="double" aria-hidden />
      <Heading>Letters</Heading>
      <Text>Our readers answer the critics.</Text>
    </section>
  );
}
