import { Avatar, Byline } from "newsprint-ui";
import { ines } from "./people.ts";

export default function InAByline() {
  return (
    <Byline
      avatars={
        <Avatar
          name="Ines Calloway"
          picture={<img {...ines} alt="" />}
        />
      }
      authors={<a href="#ines">Ines Calloway</a>}
      date="18 December 2026"
    />
  );
}
