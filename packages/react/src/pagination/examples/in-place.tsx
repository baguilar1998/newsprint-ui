import { Pagination, Text } from "newsprint-ui";
import { useState } from "react";

const prints = Array.from(
  { length: 30 },
  (_, index) => `Print ${index + 1}`,
);
const perPage = 3;

export default function InPlace() {
  const [page, setPage] = useState(1);
  const start = (page - 1) * perPage;
  const shown = prints.slice(start, start + perPage);
  return (
    <div>
      <Text role="status">
        {shown.join(", ")} of {prints.length}
      </Text>
      <Pagination
        label="Pages of prints"
        current={page}
        total={prints.length / perPage}
        onPageChange={setPage}
      />
    </div>
  );
}
