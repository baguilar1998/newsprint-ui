import { SkipLink } from "newsprint-ui";

export default function Words() {
  return (
    <>
      <SkipLink href="#recipe">Skip to the recipe</SkipLink>
      <p id="recipe" tabIndex={-1}>
        Shake all ingredients with ice.
      </p>
    </>
  );
}
