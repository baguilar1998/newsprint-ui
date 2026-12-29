import type { Meta, StoryObj } from "@storybook/react-vite";
import type { CSSProperties } from "react";
import apples from "../../../../mockups/shared/pictures/apples.jpg";
import horseFair from "../../../../mockups/shared/pictures/horse-fair.jpg";
import poster from "../../../../mockups/shared/pictures/poster.jpg";
import rainBridge from "../../../../mockups/shared/pictures/rain-bridge.jpg";
import { EveryLook, everyLook } from "../../stories/every-look.tsx";
import { ArticleText, Button, Field, Notice, PageSection, Skeleton, StoryGrid, TextInput, TextLink } from "../index.ts";
import AuthorExample from "./examples/author.tsx";
import BookExample from "./examples/book.tsx";
import EventExample from "./examples/event.tsx";
import RowExample from "./examples/row.tsx";
import SignUpExample from "./examples/sign-up.tsx";
import TicketExample from "./examples/ticket.tsx";
import { Card } from "./index.ts";

const meta = {
  title: "Components/Card",
  component: Card,
  args: {
    title: "Friend of the museum",
    details: "£48 a year",
    children: "Every show for free, for you and one guest.",
    actions: <Button variant="main">Join</Button>,
  },
  argTypes: {
    title: { control: "text" },
    details: { control: "text" },
    children: { control: "text" },
    block: { control: "select", options: [undefined, "", "blue", "pink", "orange", "yellow", "green"] },
    level: { control: "select", options: [1, 2, 3, 4, 5, 6] },
    picture: { control: false },
    actions: { control: false },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

const stack: CSSProperties = { display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: "var(--np-space-6)" };

export const Basic: Story = { decorators: [(Card) => <div style={{ maxWidth: 360 }}>{Card()}</div>] };
export const Ticket: Story = { render: () => <TicketExample /> };
export const Event: Story = { render: () => <EventExample /> };
export const Book: Story = { render: () => <BookExample /> };
export const SignUp: Story = { render: () => <SignUpExample />, decorators: Basic.decorators };
export const Author: Story = {
  render: () => <AuthorExample />,
  decorators: [(Card) => <div style={{ maxWidth: 640 }}>{Card()}</div>],
};

export const Row: Story = {
  parameters: { layout: "fullscreen" },
  render: () => (
    <PageSection title="Become a member">
      <RowExample />
    </PageSection>
  ),
};

const events = [
  { title: "Draw a horse in motion", details: "Saturday 17 January, 14:00", src: horseFair, size: [1490, 715] },
  { title: "Rain, and how to print it", details: "Sunday 18 January, 11:00", src: rainBridge, size: [997, 1500] },
] as const;

export const RowWithPictures: Story = {
  parameters: { layout: "fullscreen" },
  render: () => (
    <PageSection title="Workshops" layout="above">
      <StoryGrid layout="list" style={{ marginInline: "var(--np-layout-margin)" }}>
        {events.map(({ title, details, src, size: [width, height] }) => (
          <Card
            key={title}
            title={<a href="#workshop">{title}</a>}
            details={details}
            picture={<img src={src} width={width} height={height} alt="" />}
            actions={<Button aria-label={`Book a place: ${title}`}>Book a place</Button>}
          >
            Paper, ink and an apron are there for you.
          </Card>
        ))}
      </StoryGrid>
    </PageSection>
  ),
};

export const InAnArticle: Story = {
  parameters: { layout: "fullscreen" },
  render: () => (
    <ArticleText>
      <p>
        Look at the wave for long enough and you stop seeing water. You see blue: a deep, slightly green blue, laid down
        in two or three strengths, with the paper left bare for foam.
      </p>
      <SignUpExample />
      <p>
        The pigment is <a href="#pigment">Prussian blue</a>. It was first made by accident in Berlin, in the early years
        of the eighteenth century, by a colour maker who was trying to produce a red.
      </p>
      <AuthorExample />
    </ArticleText>
  ),
};

const book = <img src={poster} width={1072} height={1499} alt="" />;

export const PictureShapes: Story = {
  render: () => (
    <div style={{ ...stack, maxWidth: 640 }}>
      {[
        { name: "A tall picture", picture: book },
        { name: "A wide picture", picture: <img src={horseFair} width={1490} height={715} alt="" /> },
        { name: "A small picture", picture: <img src={apples} width={60} height={43} alt="" /> },
        { name: "A picture that does not load", picture: <img src="data:," width={600} height={400} alt="" /> },
        { name: "A picture that is still loading", picture: <Skeleton width={600} height={400} /> },
      ].map(({ name, picture }) => (
        <Card key={name} title={<a href="#picture">{name}</a>} details="Ruth Abara, 2026" picture={picture}>
          Two hundred pictures on one long wall, with a few words beside each of them.
        </Card>
      ))}
    </div>
  ),
};

export const LongWords: Story = {
  render: () => (
    <div style={{ width: 288 }}>
      <Card
        title={<a href="#long">Donaudampfschifffahrtsgesellschaft and other very long names</a>}
        details="Hubert Blaine Wolfeschlegelsteinhausenbergerdorff"
        picture={<img src={horseFair} width={1490} height={715} alt="" />}
        actions={
          <>
            <Button variant="main">Rindfleischetikettierungsüberwachungsaufgabe</Button>
            <Button>Merken</Button>
          </>
        }
      >
        Rindfleischetikettierungsüberwachungsaufgabenübertragungsgesetz is one word.
      </Card>
    </div>
  ),
};

export const EveryState: Story = {
  parameters: everyLook,
  render: () => (
    <EveryLook>
      {(place) => (
        <div style={stack}>
          <Card
            title={place}
            details="£48 a year"
            actions={
              <>
                <Button variant="main">Join</Button>
                <Button>Give it to a friend</Button>
                <Button variant="text">Compare</Button>
              </>
            }
          >
            Every show for free. <a href="#rules">Read the rules</a>.
          </Card>
          {["is-hover", "is-focus", "is-pressed"].map((state) => (
            <Card
              key={state}
              title={
                <a className={state} href="#book">
                  The title is a link, {state.replace("is-", "")}
                </a>
              }
              details="Ruth Abara, £24"
              picture={state === "is-hover" && <img src={horseFair} width={1490} height={715} alt="" />}
            />
          ))}
          <Card title="One letter a week">
            <Field label="Email">
              <TextInput type="email" />
            </Field>
            <Notice>You can stop at any time.</Notice>
          </Card>
          {place === "On the page" && (
            <Card
              title="In a colour"
              block=""
              actions={
                <>
                  <Button variant="main">Join</Button>
                  <Button>Read more</Button>
                  <TextLink href="#all" variant="standalone">
                    See all
                  </TextLink>
                </>
              }
            />
          )}
        </div>
      )}
    </EveryLook>
  ),
};
