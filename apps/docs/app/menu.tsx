import { ChevronDownIcon } from "newsprint-ui";
import { NavLink } from "react-router";
import {
  foundationsPage,
  type PageGroup,
  pageGroups,
  pathOf,
  patternsPage,
  playgroundPage,
  releasesPage,
} from "./pages.ts";
import { SchemeSwitch } from "./scheme.tsx";
import { useMenu } from "./use-menu.ts";

const before = [{ path: "/start", name: "Start" }, foundationsPage];
const after = [playgroundPage, patternsPage, releasesPage];

const columnCount = 4;

/** Short groups share a column, as long as it does not get longer than the limit. */
function inColumns(limit: number) {
  const columns: PageGroup[][] = [];
  for (const group of pageGroups) {
    const last = columns.at(-1);
    const used = last?.flatMap(({ pages }) => pages).length ?? limit;
    if (last && used + group.pages.length <= limit) last.push(group);
    else columns.push([group]);
  }
  return columns;
}

let limit = Math.max(...pageGroups.map(({ pages }) => pages.length));
while (inColumns(limit).length > columnCount) limit++;
const columns = inColumns(limit);

const links = (pages: { path: string; name: string }[]) =>
  pages.map(({ path, name }) => (
    <NavLink key={path} to={path}>
      {name}
    </NavLink>
  ));

/** On a narrow screen every link is inside the list that opens. On a wide one, only the components are. */
export function Menu() {
  const { menu, isComponent, closeWhenLeft } = useMenu();

  return (
    <nav aria-label="Docs">
      <div className="top-links">{links(before)}</div>
      <details ref={menu} data-current={isComponent || undefined} onBlur={closeWhenLeft}>
        <summary>
          <span className="top-wide">Components</span>
          <span className="top-narrow">Menu</span>
          <ChevronDownIcon />
        </summary>
        <div className="menu">
          <div className="menu-site top-narrow">
            <ul aria-label="Pages">
              {[...before, ...after].map((page) => (
                <li key={page.path}>{links([page])}</li>
              ))}
            </ul>
            <div className="tools">
              <SchemeSwitch />
            </div>
          </div>
          <div className="menu-columns">
            {columns.map((groups) => (
              <div key={groups[0]?.name}>
                {groups.map(({ name, pages }) => (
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
            ))}
          </div>
        </div>
      </details>
      <div className="top-links">{links(after)}</div>
    </nav>
  );
}
