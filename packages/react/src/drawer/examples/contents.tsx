import { Button, Drawer } from "newsprint-ui";
import { useRef } from "react";

export default function Contents() {
  const contents = useRef<HTMLDialogElement>(null);
  return (
    <>
      <Button onClick={() => contents.current?.showModal()}>
        In this story
      </Button>
      <Drawer
        ref={contents}
        side="start"
        title="In this story"
      >
        <nav aria-label="Parts of this story">
          <ol>
            <li>
              <a href="#berlin">A mistake in Berlin</a>
            </li>
            <li>
              <a href="#ships">
                How the colour came to Japan by ship
              </a>
            </li>
            <li>
              <a href="#wave">Under the wave</a>
            </li>
            <li>
              <a href="#today">What is left of it today</a>
            </li>
          </ol>
        </nav>
      </Drawer>
    </>
  );
}
