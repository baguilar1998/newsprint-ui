import { SiteFooter, SkipLink } from "newsprint-ui";
import { Link, Outlet } from "react-router";
import { Logo } from "./logo.tsx";
import { Menu } from "./menu.tsx";
import { NextPages } from "./next-pages.tsx";
import { SchemeSwitch } from "./scheme.tsx";
import { Search } from "./search/search.tsx";
import { useFocusOnNewPage } from "./use-focus-on-new-page.ts";

const storybook = import.meta.env.DEV ? "http://localhost:6006/" : "/storybook/";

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
      <SiteFooter
        name={<Link to="/">Newsprint UI</Link>}
        label="Elsewhere"
        note={
          <p>
            The code is free to use under the MIT licence.{" "}
            <a href="https://www.netlify.com">This site is powered by Netlify</a>.
          </p>
        }
      >
        <a href={storybook}>Storybook</a>
        <a href="https://github.com/baguilar1998/newsprint-ui">GitHub</a>
        <a href="https://www.npmjs.com/package/newsprint-ui">npm</a>
      </SiteFooter>
    </>
  );
}
