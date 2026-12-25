import { Notice, TextLink } from "newsprint-ui";

export default function ErrorNotice() {
  return (
    <Notice variant="error">
      We could not send your letter.{" "}
      <TextLink href="#send">Try again</TextLink>, or email
      it to us.
    </Notice>
  );
}
