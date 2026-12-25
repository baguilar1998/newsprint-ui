import { useEffect, useRef } from "react";
import { NavLink, useLocation } from "react-router";
import { pageGroups, pathOf } from "./pages.ts";

export function Menu() {
  const { pathname } = useLocation();
  const menu = useRef<HTMLDetailsElement>(null);
  const page = useRef(pathname);

  useEffect(() => {
    if (page.current === pathname) return;
    page.current = pathname;
    if (menu.current) menu.current.open = false;
    document.getElementById("content")?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <nav aria-label="Docs">
      <NavLink to="/" end>
        Start
      </NavLink>
      <details ref={menu} data-current={pathname.startsWith(pathOf("")) || undefined}>
        <summary>Components</summary>
        <div className="menu">
          {pageGroups.map(({ name, pages }) => (
            <div key={name} className="menu-group">
              <p id={`menu-${name}`}>{name}</p>
              <ul aria-labelledby={`menu-${name}`}>
                {pages.map(({ slug, name }) => (
                  <li key={slug}>
                    <NavLink to={pathOf(slug)}>{name}</NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </details>
    </nav>
  );
}
