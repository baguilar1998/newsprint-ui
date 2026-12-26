import { Pagination } from "newsprint-ui";

export default function OnABlock() {
  return (
    <div data-np-block="blue" style={{ padding: 16 }}>
      <Pagination
        label="Pages of essays"
        current={1}
        total={3}
        linkTo={(page) => `#essays-${page}`}
      />
    </div>
  );
}
