import { Avatar, Heading, Text } from "newsprint-ui";
import { marc } from "./people.ts";

export default function About() {
  return (
    <section
      style={{ display: "flex", flexWrap: "wrap", gap: 24 }}
    >
      <Avatar
        name="Marc Oyelaran"
        size="large"
        picture={<img {...marc} alt="" />}
      />
      <div style={{ flex: "1 1 14rem" }}>
        <Heading level={2} size="large">
          Marc Oyelaran
        </Heading>
        <Text style={{ marginTop: 8 }}>
          He writes about prints and the people who pull
          them.
        </Text>
      </div>
    </section>
  );
}
