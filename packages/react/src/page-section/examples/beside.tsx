import { Heading, PageSection, Text } from "newsprint-ui";

export default function Beside() {
  return (
    <PageSection title="Shows">
      <Heading level={3}>
        <a href="#paper-weather">Paper Weather</a>
      </Heading>
      <Text
        size="base"
        tone="soft"
        style={{ marginTop: "var(--np-space-1)" }}
      >
        Harbour Print Room, Bristol. Until 28 February.
      </Text>
    </PageSection>
  );
}
