import { buttonClass, Heading, Text } from "newsprint-ui";
import { Link } from "react-router";
import { pageGroups, pathOf } from "../pages.ts";

export function Parts() {
  return (
    <section className="parts" aria-labelledby="parts">
      <Heading id="parts" size="display">
        What is in it
      </Heading>
      {pageGroups.map(({ name, pages }) => (
        <div key={name} className="parts-group">
          <Heading level={3} id={`parts-${name}`}>
            {name}
          </Heading>
          <ul aria-labelledby={`parts-${name}`}>
            {pages.map(({ slug, name }) => (
              <li key={slug}>
                <Heading level={4} size="heading">
                  <Link to={pathOf(slug)}>{name}</Link>
                </Heading>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <Text>
        Dialogs, article headers, captions and artwork labels come next. It is early work, and not on npm yet.
      </Text>
      <div>
        <Link className={buttonClass({ variant: "main" })} to="/start">
          Get started
        </Link>
      </div>
    </section>
  );
}
