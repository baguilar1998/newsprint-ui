import { Separator, TextLink } from "newsprint-ui";

export default function Line() {
  return (
    <nav aria-label="Museum" style={{ display: "grid" }}>
      <TextLink variant="standalone" href="#shows">
        Shows
      </TextLink>
      <TextLink variant="standalone" href="#works">
        Collection
      </TextLink>
      <Separator />
      <TextLink variant="standalone" href="#shop">
        Shop
      </TextLink>
    </nav>
  );
}
