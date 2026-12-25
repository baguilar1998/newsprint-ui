import { mdxComponents } from "../mdx.tsx";
import Start from "../start.mdx";

export const handle = { colour: "blue" };
export const meta = () => [{ title: "Newsprint UI" }];

export default function StartPage() {
  return (
    <article className="page">
      <Start components={mdxComponents} />
    </article>
  );
}
