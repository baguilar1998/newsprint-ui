import { Accordion, AccordionItem } from "newsprint-ui";

export default function OpenAtTheStart() {
  return (
    <Accordion>
      <AccordionItem title="Ingredients" open>
        Two limes, salt, tequila and orange liqueur.
      </AccordionItem>
      <AccordionItem title="Method">
        Salt the rim. Shake the rest over ice.
      </AccordionItem>
    </Accordion>
  );
}
