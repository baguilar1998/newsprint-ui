import { Accordion, AccordionItem } from "newsprint-ui";

export default function OneAtATime() {
  return (
    <Accordion oneAtATime>
      <AccordionItem title="Woodcut" open>
        The picture is cut into wood. What is left prints.
      </AccordionItem>
      <AccordionItem title="Etching">
        Acid bites the lines into a metal plate.
      </AccordionItem>
      <AccordionItem title="Lithograph">
        Grease and water keep apart on a flat stone.
      </AccordionItem>
    </Accordion>
  );
}
