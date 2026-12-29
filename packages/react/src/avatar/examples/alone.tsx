import { Avatar } from "newsprint-ui";
import { ines, marc } from "./people.ts";

export default function Alone() {
  return (
    <>
      <a href="#ines">
        <Avatar
          alone
          name="Ines Calloway"
          picture={<img {...ines} alt="" />}
        />
      </a>
      <a href="#marc">
        <Avatar
          alone
          name="Marc Oyelaran"
          picture={<img {...marc} alt="" />}
        />
      </a>
    </>
  );
}
