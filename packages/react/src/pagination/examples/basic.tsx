import { Pagination } from "newsprint-ui";

export default function Basic() {
  return (
    <Pagination
      current={5}
      total={10}
      linkTo={(page) => `#page-${page}`}
    />
  );
}
