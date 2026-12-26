import { buttonClass } from "newsprint-ui";
import { Link } from "react-router";
import { fullPathOf } from "./pages.ts";

/** A whole page inside this one. It is a window of its own, so it has its own width, headings and landmarks. */
export function PageFrame({ path, name }: { path: string; name: string }) {
  return (
    <div className="page-frame">
      <iframe src={`${fullPathOf(path)}/`} title={`${name}, a working page`} loading="lazy" />
      <Link className={buttonClass({ variant: "main" })} to={fullPathOf(path)}>
        Open it alone
      </Link>
    </div>
  );
}
