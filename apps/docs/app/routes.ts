import { index, layout, type RouteConfig, route } from "@react-router/dev/routes";
import { componentPages, foundationPages, fullPathOf, guidePages, pathOf, patternPages, previewPath } from "./pages.ts";

const fileOf = (path: string) => `routes${path}.tsx`;

export default [
  layout("site.tsx", [
    index("routes/home.tsx"),
    route("start", "routes/start.tsx"),
    ...guidePages.map(({ path }) => route(path, "routes/guide.tsx", { id: path })),
    route("foundations", "routes/foundations.tsx"),
    ...foundationPages.map(({ path }) => route(path, fileOf(path))),
    ...componentPages.map(({ slug }) => route(pathOf(slug), `components/${slug}.tsx`)),
    route("playground", "routes/playground.tsx"),
    route("patterns", "routes/patterns.tsx"),
    ...patternPages.map(({ path }) => route(path, "routes/pattern.tsx", { id: path })),
    route("releases", "routes/releases.tsx"),
    route("*", "routes/not-found.tsx"),
  ]),
  route(previewPath, "routes/playground-preview.tsx"),
  route(fullPathOf("/start"), "start/first-article.tsx"),
  ...patternPages.map(({ path }) => route(fullPathOf(path), `.${path}.tsx`)),
] satisfies RouteConfig;
