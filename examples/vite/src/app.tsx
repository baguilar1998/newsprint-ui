import { Button, buttonClass } from "newsprint-ui";
import { LetterForm } from "./letter-form";
import { Magazine } from "./magazine";
import { SaveButton } from "./save-button";

export function App() {
  return (
    <main>
      <h1>Newsprint UI in Vite</h1>
      <a className={buttonClass({ variant: "main" })} href="#visit">
        Plan your visit
      </a>{" "}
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
      <h2 id="visit">Plan your visit</h2>
    </main>
  );
}
