import { Button, Drawer, StoryTeaser } from "newsprint-ui";
import { useRef } from "react";

const stories = [
  { title: "After the wave", minutes: 9 },
  { title: "A crooked stair in Chartres", minutes: 6 },
  { title: "Nine quilts and one room", minutes: 12 },
];

export default function SavedStories() {
  const saved = useRef<HTMLDialogElement>(null);
  return (
    <>
      <Button onClick={() => saved.current?.showModal()}>
        Saved stories
      </Button>
      <Drawer ref={saved} title="Saved stories">
        {stories.map(({ title, minutes }) => (
          <StoryTeaser
            key={title}
            variant="list"
            title={<a href="#story">{title}</a>}
            details={`${minutes} minutes`}
          />
        ))}
      </Drawer>
    </>
  );
}
