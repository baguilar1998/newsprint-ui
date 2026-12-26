import { Button, Dialog, Text } from "newsprint-ui";
import { useRef } from "react";

export default function OwnRef() {
  const hours = useRef<HTMLDialogElement>(null);
  return (
    <>
      <Button onClick={() => hours.current?.showModal()}>
        Opening hours
      </Button>
      <Dialog ref={hours} title="Opening hours">
        <Text>
          Tuesday to Sunday, 10.00 to 17.00. On Thursdays we
          stay open until 21.00.
        </Text>
      </Dialog>
    </>
  );
}
