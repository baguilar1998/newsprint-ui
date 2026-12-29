import { Heading, Spinner } from "newsprint-ui";

const block = {
  display: "grid",
  gap: "var(--np-space-4)",
  padding: "var(--np-space-8) var(--np-layout-margin)",
};

export default function OnABlock() {
  return (
    <section data-np-block="pink" style={block}>
      <Heading>Shows near you</Heading>
      <Spinner loadingText="Looking for shows…" />
    </section>
  );
}
