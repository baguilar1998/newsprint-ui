import { Accordion, AccordionItem } from "newsprint-ui";

export default function OnABlock() {
  return (
    <div
      data-np-block="green"
      style={{
        maxWidth: 360,
        padding: "var(--np-space-6)",
      }}
    >
      <Accordion>
        <AccordionItem title="Who runs Proof?" open>
          Four editors in Bristol and Porto.
        </AccordionItem>
        <AccordionItem title="Can I write for you?">
          Yes. Send us one page about your idea.
        </AccordionItem>
      </Accordion>
    </div>
  );
}
