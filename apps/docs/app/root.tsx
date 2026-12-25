import "@fontsource/archivo/400.css";
import "@fontsource/archivo/600.css";
import "@fontsource/besley/700.css";
import "@fontsource/besley/800.css";
import "@fontsource/besley/900.css";
import "@fontsource/libre-franklin/600.css";
import "@fontsource/source-serif-4/400.css";
import "newsprint-ui/styles.css";
import "newsprint-ui/categories.css";
import "newsprint-ui/themes/bevy.css";
import "./docs.css";
import type { ReactNode } from "react";
import { Link, Links, Meta, NavLink, Outlet, Scripts, ScrollRestoration } from "react-router";
import { usePageColour } from "./page-colour.ts";

export function Layout({ children }: { children: ReactNode }) {
  const colour = usePageColour();
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        <a className="skip" href="#content">
          Skip to content
        </a>
        <header className="top" data-np-block={colour}>
          <Link className="name" to="/">
            Newsprint UI
          </Link>
          <nav aria-label="Docs">
            <NavLink to="/" end>
              Start
            </NavLink>
            <NavLink to="/components/button">Button</NavLink>
          </nav>
        </header>
        <main id="content" tabIndex={-1}>
          {children}
        </main>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function Root() {
  return <Outlet />;
}
