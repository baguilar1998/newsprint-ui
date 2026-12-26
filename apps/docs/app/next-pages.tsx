import { Link, useLocation } from "react-router";
import { pagesInOrder } from "./pages.ts";

export function NextPages() {
  const path = useLocation().pathname.replace(/\/$/, "");
  const place = pagesInOrder.findIndex((page) => page.path === path);
  if (place < 0) return null;
  const pages = [
    { word: "Previous", page: pagesInOrder[place - 1] },
    { word: "Next", page: pagesInOrder[place + 1] },
  ];
  return (
    <nav aria-label="Next pages" className="next-pages">
      {pages.map(
        ({ word, page }) =>
          page && (
            <Link key={word} to={page.path} className={`next-pages-${word.toLowerCase()}`}>
              <span>{word}</span> <b>{page.name}</b>
            </Link>
          ),
      )}
    </nav>
  );
}
