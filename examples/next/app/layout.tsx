import "@fontsource/archivo/600.css";
import "newsprint-ui/styles.css";
import "newsprint-ui/categories.css";
import "newsprint-ui/themes/bevy.css";
import type { ReactNode } from "react";

export const metadata = { title: "Newsprint UI in Next.js" };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-np-scheme="light">
      <body>{children}</body>
    </html>
  );
}
