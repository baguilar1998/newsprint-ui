import { useMatches } from "react-router";

export function usePageColour() {
  const page = useMatches().at(-1);
  return (page?.handle as { colour?: string } | undefined)?.colour ?? "";
}
