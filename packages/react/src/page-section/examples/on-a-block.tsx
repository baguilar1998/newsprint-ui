import { Button, PageSection, Text } from "newsprint-ui";

export default function OnABlock() {
  return (
    <PageSection
      title="The Sunday letter"
      data-np-block="yellow"
    >
      <Text>One story and one picture, every week.</Text>
      <Button
        variant="main"
        style={{ marginTop: "var(--np-space-4)" }}
      >
        Subscribe
      </Button>
    </PageSection>
  );
}
