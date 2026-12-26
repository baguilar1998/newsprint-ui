import { Pagination } from "newsprint-ui";

export default function FewPages() {
  return (
    <Pagination
      label="Pages of reviews"
      current={1}
      total={2}
      linkTo={(page) => `#reviews-${page}`}
    />
  );
}
