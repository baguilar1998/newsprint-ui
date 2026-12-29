import { Avatar, Byline } from "newsprint-ui";
import {
  ines,
  marc,
  tomas,
} from "../../avatar/examples/people.ts";

const authors = [
  { name: "Ines Calloway", picture: ines },
  { name: "Marc Oyelaran", picture: marc },
  { name: "Tomas Adeyemi", picture: tomas },
];

export default function WithAvatars() {
  return (
    <Byline
      avatars={authors.map(({ name, picture }) => (
        <Avatar
          key={name}
          name={name}
          picture={<img {...picture} alt="" />}
        />
      ))}
      authors={authors.map(({ name }) => name)}
      date="18 December 2026"
    />
  );
}
