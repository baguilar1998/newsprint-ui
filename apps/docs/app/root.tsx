import "@fontsource/archivo/400.css";
import "@fontsource/archivo/600.css";
import "@fontsource/besley/700.css";
import "@fontsource/besley/800.css";
import "@fontsource/besley/900.css";
import "@fontsource/libre-franklin/400.css";
import "@fontsource/libre-franklin/600.css";
import "@fontsource/libre-franklin/700.css";
import "@fontsource/source-serif-4/400.css";
import "newsprint-ui/styles.css";
import "newsprint-ui/categories.css";
import "newsprint-ui/themes/bevy.css";
import "./docs.css";
import { Button, SkipLink } from "newsprint-ui";
import { type ReactNode, useState } from "react";
import { Link, Links, Meta, type MetaArgs, Outlet, Scripts, ScrollRestoration } from "react-router";
import { Menu } from "./menu.tsx";
import { componentPages, pathOf } from "./pages.ts";

export function meta({ location }: MetaArgs) {
  const path = location.pathname.replace(/\/$/, "");
  const page = componentPages.find(({ slug }) => pathOf(slug) === path);
  const name = path === "/start" ? "Get started" : page?.name;
  return [{ title: name ? `${name}, Newsprint UI` : "Newsprint UI, for stories and art" }];
}

export function Layout({ children }: { children: ReactNode }) {
  const [scheme, setScheme] = useState<"light" | "dark">();
  return (
    <html lang="en" data-np-scheme={scheme}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        <SkipLink />
        <header className="top">
          <Link className="name" to="/">
            Newsprint UI
          </Link>
          <Menu />
          <div className="scheme">
            <Button aria-pressed={scheme === "light"} onClick={() => setScheme("light")}>
              Light
            </Button>
            <Button aria-pressed={scheme === "dark"} onClick={() => setScheme("dark")}>
              Dark
            </Button>
          </div>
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
