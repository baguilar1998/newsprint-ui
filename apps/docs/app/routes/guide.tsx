import type { ComponentType } from "react";
import { useLocation } from "react-router";
import { DocPage } from "../doc-page.tsx";
import Astro from "../start/astro.mdx";
import Next from "../start/next.mdx";
import { guideParts } from "../start/parts.tsx";
import ReactRouter from "../start/react-router.mdx";
import Vite from "../start/vite.mdx";

const texts: Record<string, ComponentType> = {
  "/start/next": Next,
  "/start/react-router": ReactRouter,
  "/start/vite": Vite,
  "/start/astro": Astro,
};

export default function GuidePage() {
  return <DocPage text={texts[useLocation().pathname.replace(/\/$/, "")] ?? Next} parts={guideParts} />;
}
