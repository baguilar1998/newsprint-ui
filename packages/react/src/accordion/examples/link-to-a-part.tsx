import {
  Accordion,
  AccordionItem,
  Text,
  TextLink,
} from "newsprint-ui";

export default function LinkToAPart() {
  return (
    <>
      <Text style={{ marginBottom: "var(--np-space-6)" }}>
        The museum has{" "}
        <TextLink href="#step-free">
          step-free access
        </TextLink>
        .
      </Text>
      <Accordion>
        <AccordionItem title="Tickets">
          Free on the first Sunday of each month.
        </AccordionItem>
        <AccordionItem title="Access" id="step-free">
          Every room is on the ground floor.
        </AccordionItem>
      </Accordion>
    </>
  );
}
