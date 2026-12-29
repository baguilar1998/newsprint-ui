import { Button, Drawer, Text } from "newsprint-ui";
import { useRef } from "react";

export default function OnABlock() {
  const visit = useRef<HTMLDialogElement>(null);
  return (
    <>
      <Button onClick={() => visit.current?.showModal()}>
        Plan your visit
      </Button>
      <Drawer
        ref={visit}
        title="Plan your visit"
        data-np-block="yellow"
      >
        <Text>
          Tuesday to Sunday, 10.00 to 17.00. The lift is
          beside the bookshop, and coats are free.
        </Text>
      </Drawer>
    </>
  );
}
