import {
  ArticleHeader,
  Button,
  Text,
  TextLink,
} from "newsprint-ui";

export default function Details() {
  return (
    <ArticleHeader block="amber" title="Paper Plane">
      <Text size="base">
        Whiskey, by{" "}
        <TextLink href="#mira">Mira Castellano</TextLink>
      </Text>
      <Button variant="main">Save</Button>
      <Button>Share</Button>
    </ArticleHeader>
  );
}
