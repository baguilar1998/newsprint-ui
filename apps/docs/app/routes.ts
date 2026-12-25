import { index, type RouteConfig, route } from "@react-router/dev/routes";

export default [index("routes/start.tsx"), route("components/button", "routes/button.tsx")] satisfies RouteConfig;
