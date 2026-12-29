import { Avatar } from "newsprint-ui";
import { ines, marc, tomas } from "./people.ts";

export default function Picture() {
  return (
    <>
      <Avatar
        name="Ines Calloway"
        picture={<img {...ines} alt="" />}
      />
      <Avatar
        name="Marc Oyelaran"
        picture={<img {...marc} alt="" />}
      />
      <Avatar
        name="Tomas Adeyemi"
        picture={<img {...tomas} alt="" />}
      />
    </>
  );
}
