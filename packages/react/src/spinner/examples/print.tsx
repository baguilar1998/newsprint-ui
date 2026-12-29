import { Spinner } from "newsprint-ui";

export default function Print() {
  return (
    <Spinner
      variant="print"
      loadingText="Preparing your picture…"
    />
  );
}
