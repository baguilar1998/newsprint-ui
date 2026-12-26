import { useEffect, useRef } from "react";
import { NavLink, useLocation } from "react-router";
import { foundationsPage, pageGroups, pathOf, patternsPage, releasesPage } from "./pages.ts";

const before = [
  { path: "/start", name: "Start" },
  { path: foundationsPage.path, name: foundationsPage.name },
];
const after = [
  { path: patternsPage.path, name: patternsPage.name },
  { path: releasesPage.path, name: releasesPage.name },
];

const links = (pages: { path: string; name: string }[]) =>
  pages.map(({ path, name }) => (
    <NavLink key={path} to={path}>
      {name}
    </NavLink>
  ));

/** On a narrow screen every link is inside the list that opens. On a wide one, only the components are. */
export function Menu() {
  const { pathname, hash } = useLocation();
  const menu = useRef<HTMLDetailsElement>(null);
  const isComponent = pathname.startsWith(pathOf(""));

  // biome-ignore lint/correctness/useExhaustiveDependencies: it closes when the place changes
  useEffect(() => {
    if (menu.current) menu.current.open = false;
  }, [pathname, hash]);

  return (
    <nav aria-label="Docs">
      <div className="top-links">{links(before)}</div>
      <details ref={menu} data-current={isComponent || undefined}>
        <summary>
          <span className="top-wide">Components</span>
          <span className="top-narrow">Menu</span>
        </summary>
        <div className="menu">
          <div className="menu-group top-narrow">
            <p id="menu-site">Newsprint UI</p>
            <ul aria-labelledby="menu-site">
              {[...before, ...after].map((page) => (
                <li key={page.path}>{links([page])}</li>
              ))}
            </ul>
          </div>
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
      <div className="top-links">{links(after)}</div>
    </nav>
  );
}
