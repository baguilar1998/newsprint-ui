import { index, type RouteConfig, route } from "@react-router/dev/routes";
import { componentPages, pathOf } from "./pages.ts";

export default [
  index("routes/home.tsx"),
  route("start", "routes/start.tsx"),
  ...componentPages.map(({ slug }) => route(pathOf(slug), `components/${slug}.tsx`)),
] satisfies RouteConfig;
