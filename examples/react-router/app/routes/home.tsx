import { Button, buttonClass } from "newsprint-ui";
import { Link } from "react-router";
import { LetterForm } from "../letter-form";
import { Magazine } from "../magazine";
import { SaveButton } from "../save-button";

export default function Home() {
  return (
    <main>
      <h1>Newsprint UI in React Router</h1>
      <Link className={buttonClass({ variant: "main" })} to="/visit">
        Plan your visit
      </Link>{" "}
      <SaveButton />
      <section data-np-scheme="dark" style={{ padding: 32 }}>
        <Button>Dark section</Button>
      </section>
      <section data-np-theme="bevy" style={{ padding: 32 }}>
        <Button>Bevy section</Button>
      </section>
      <section data-np-block="blue" style={{ padding: 32 }}>
        <Button>Blue block</Button>
      </section>
      <LetterForm />
      <Magazine />
    </main>
  );
}
