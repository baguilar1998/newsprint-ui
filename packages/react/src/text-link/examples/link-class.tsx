import { linkClass, Text } from "newsprint-ui";

export default function AnyLink() {
  return (
    <Text>
      Read the{" "}
      <a className={linkClass()} href="#interview">
        full interview
      </a>
      .
    </Text>
  );
}
