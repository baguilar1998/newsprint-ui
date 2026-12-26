import { Accordion, AccordionItem } from "newsprint-ui";

export default function Several() {
  return (
    <Accordion>
      <AccordionItem title="Opening hours">
        Tuesday to Sunday, from 10 to 18.
      </AccordionItem>
      <AccordionItem title="Tickets">
        Free on the first Sunday of each month.
      </AccordionItem>
      <AccordionItem title="Getting here">
        Take bus 506 to the harbour.
      </AccordionItem>
    </Accordion>
  );
}
