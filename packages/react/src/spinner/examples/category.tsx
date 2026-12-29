import { Spinner } from "newsprint-ui";

export default function Category() {
  return (
    <Spinner
      variant="print"
      block="blue"
      loadingText="Loading more prints…"
    />
  );
}
