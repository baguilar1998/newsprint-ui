import { SkipLink } from "newsprint-ui";
import { Link, Outlet } from "react-router";
import { Logo } from "./logo.tsx";
import { Menu } from "./menu.tsx";
import { NextPages } from "./next-pages.tsx";
import { SchemeSwitch } from "./scheme.tsx";
import { Search } from "./search/search.tsx";
import { useFocusOnNewPage } from "./use-focus-on-new-page.ts";

export default function Site() {
  useFocusOnNewPage();
  return (
    <>
      <SkipLink />
      <header className="top">
        <Link className="name" to="/">
          <Logo />
          Newsprint UI
        </Link>
        <Menu />
        <div className="tools">
          <Search />
          <div className="tools top-wide">
            <SchemeSwitch />
          </div>
        </div>
      </header>
      <main id="content" tabIndex={-1}>
        <Outlet />
        <NextPages />
      </main>
    </>
  );
}
