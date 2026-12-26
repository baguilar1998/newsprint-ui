import { Pagination } from "newsprint-ui";

export default function InTheMiddle() {
  return (
    <Pagination
      label="Pages of the archive"
      current={4}
      total={7}
      linkTo={(page) => `#archive-${page}`}
      style={{ justifyContent: "center" }}
    />
  );
}
