import { Avatar, Text } from "newsprint-ui";

export default function Comment() {
  return (
    <article style={{ display: "flex", gap: 12 }}>
      <Avatar name="Ruth Abara" size="small" />
      <div>
        <Text size="base">
          <strong>Ruth Abara</strong>
        </Text>
        <Text>I saw this quilt in 1998. It is larger.</Text>
      </div>
    </article>
  );
}
