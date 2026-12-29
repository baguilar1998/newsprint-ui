import type { Meta, StoryObj } from "@storybook/react-vite";
import { EveryLook, everyLook } from "../../stories/every-look.tsx";
import { Byline } from "../byline/index.ts";
import { Text } from "../text/index.ts";
import { TextLink } from "../text-link/index.ts";
import AboutExample from "./examples/about.tsx";
import AloneExample from "./examples/alone.tsx";
import CommentExample from "./examples/comment.tsx";
import InABylineExample from "./examples/in-a-byline.tsx";
import InitialsExample from "./examples/initials.tsx";
import OnABlockExample from "./examples/on-a-block.tsx";
import { ines, marc, tomas } from "./examples/people.ts";
import PictureExample from "./examples/picture.tsx";
import { Avatar, type AvatarSize } from "./index.ts";

const meta = {
  title: "Components/Avatar",
  component: Avatar,
  args: { name: "Ines Calloway", picture: <img {...ines} alt="" /> },
  argTypes: { picture: { control: false } },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

const sizes: AvatarSize[] = ["small", "medium", "large"];
const row = { display: "flex", flexWrap: "wrap", alignItems: "center", gap: "var(--np-space-3)" } as const;
const broken = <img src="data:image/png;base64,broken" width={300} height={300} alt="" />;
const logo = (
  <svg viewBox="0 0 48 48" aria-hidden="true">
    <path d="M10 8h28v10H10zM10 24h28v4H10zM10 34h18v4H10z" fill="currentColor" />
  </svg>
);

export const Plain: Story = {};
export const Picture: Story = { render: () => <div style={row}>{PictureExample()}</div> };
export const Initials: Story = { render: () => <div style={row}>{InitialsExample()}</div> };
export const InAByline: Story = { render: () => <InABylineExample /> };
export const Comment: Story = { render: () => <CommentExample /> };
export const About: Story = { render: () => <AboutExample /> };
export const Alone: Story = { render: () => <div style={row}>{AloneExample()}</div> };
export const OnABlock: Story = { parameters: { layout: "fullscreen" }, render: () => <OnABlockExample /> };
export const Missing: Story = { args: { picture: broken, size: "large" } };
export const Logo: Story = { args: { name: "Proof", picture: logo } };

export const Languages: Story = {
  render: () => (
    <div style={{ display: "grid", gap: "var(--np-space-3)" }}>
      {[
        "Émile Zola",
        "bell hooks",
        "Björk",
        "王小波",
        "김 민수",
        "रवीन्द्रनाथ ठाकुर",
        "Анна Ахматова",
        "نجيب محفوظ",
        "עמוס עוז",
      ].map((name) => (
        <div key={name} style={row}>
          <Avatar name={name} size="small" />
          <Avatar name={name} />
          <Text size="base">{name}</Text>
        </div>
      ))}
    </div>
  ),
};

export const EveryState: Story = {
  parameters: everyLook,
  render: () => (
    <EveryLook>
      {(place) => (
        <div style={{ display: "grid", gap: "var(--np-space-6)" }}>
          {[<img key="ines" {...ines} alt="" />, undefined, broken, logo].map((picture, index) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: the rows never change
            <div key={index} style={row}>
              {sizes.map((size) => (
                <Avatar key={size} name="Will Marsh" picture={picture} size={size} />
              ))}
            </div>
          ))}
          <div style={{ ...row, gap: "var(--np-space-6)" }}>
            <a href="#marc">
              <Avatar alone name="Marc Oyelaran" picture={<img {...marc} alt="" />} />
            </a>
            <a href="#focus" className="is-focus">
              <Avatar alone name="Focus" picture={<img {...tomas} alt="" />} />
            </a>
            <a href="#small" className="is-focus">
              <Avatar alone name="Small" size="small" />
            </a>
            <a href="#hover" className="is-hover">
              <Avatar name="Hover" size="small" /> Hover
            </a>
            <TextLink variant="standalone" href="#both" className="is-focus">
              <Avatar alone name="Text link" />
            </TextLink>
          </div>
          <Byline
            avatars={[ines, marc, tomas].map((person) => (
              <Avatar key={person.src} name="An author" picture={<img {...person} alt="" />} />
            ))}
            authors={["Ines Calloway", "Marc Oyelaran", "Tomas Adeyemi"]}
            date={place}
          />
          <Byline avatars={<Avatar name="Ruth Abara" />} authors={<a href="#ruth">Ruth Abara</a>} />
        </div>
      )}
    </EveryLook>
  ),
};
