import { Button, Dialog, Text } from "newsprint-ui";
import { useRef } from "react";

export default function CloseText() {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <div lang="fr">
      <Button onClick={() => dialog.current?.showModal()}>
        Voir les horaires
      </Button>
      <Dialog
        ref={dialog}
        title="Horaires"
        closeText="Fermer"
      >
        <Text>Du mardi au dimanche, de 10 h à 17 h.</Text>
      </Dialog>
    </div>
  );
}
