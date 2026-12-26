import type { Meta, StoryObj } from "@storybook/react-vite";
import { useId, useState } from "react";
import { EveryLook, everyLook } from "../../stories/every-look.tsx";
import { Text } from "../text/index.ts";
import BasicExample from "./examples/basic.tsx";
import FewPagesExample from "./examples/few-pages.tsx";
import InPlaceExample from "./examples/in-place.tsx";
import InTheMiddleExample from "./examples/in-the-middle.tsx";
import OnABlockExample from "./examples/on-a-block.tsx";
import OtherLanguageExample from "./examples/other-language.tsx";
import { Pagination } from "./index.ts";

const meta = {
  title: "Components/Pagination",
  component: Pagination,
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj;

const linkTo = (page: number) => `#page-${page}`;

export const Basic: Story = { render: () => <BasicExample /> };
export const InPlace: Story = { render: () => <InPlaceExample /> };
export const FewPages: Story = { render: () => <FewPagesExample /> };
export const InTheMiddle: Story = { render: () => <InTheMiddleExample /> };
export const OtherLanguage: Story = { render: () => <OtherLanguageExample /> };
export const OnABlock: Story = { render: () => <OnABlockExample /> };

export const EveryPage: Story = {
  render: () => (
    <>
      {Array.from({ length: 10 }, (_, index) => index + 1).map((page) => (
        <Pagination key={page} label={`Page ${page} of 10`} current={page} total={10} linkTo={linkTo} />
      ))}
    </>
  ),
};

export const OnASmallPhone: Story = {
  render: () => (
    <div style={{ width: 288 }}>
      {[1, 2, 3, 4, 5, 9, 10].map((page) => (
        <Pagination key={page} label={`Page ${page} of 10`} current={page} total={10} linkTo={linkTo} />
      ))}
      {[1, 3, 4, 5].map((page) => (
        <Pagination key={page} label={`Page ${page} of 5`} current={page} total={5} linkTo={linkTo} />
      ))}
    </div>
  ),
};

function ManyPagesInPlace() {
  const [page, setPage] = useState(1499);
  return <Pagination label="Pages of the archive" current={page} total={2000} onPageChange={setPage} />;
}

export const ManyPages: Story = { render: () => <ManyPagesInPlace /> };

export const RightToLeft: Story = {
  render: () => (
    <div dir="rtl" lang="ar">
      <Pagination
        label="الصفحات"
        previousText="الصفحة السابقة"
        nextText="الصفحة التالية"
        pageText={(page) => `الصفحة ${page}`}
        current={5}
        total={10}
        linkTo={linkTo}
      />
    </div>
  ),
};

const states = [
  { words: "Mouse over a number", state: "is-hover", name: "Page 2" },
  { words: "A number is pressed", state: "is-pressed", name: "Page 2" },
  { words: "Keyboard on a number", state: "is-focus", name: "Page 2" },
  { words: "Mouse and keyboard on this page", state: "is-hover is-focus", name: "Page 1" },
  { words: "Mouse and keyboard on an arrow", state: "is-hover is-focus", name: "Next page" },
];

function EveryLink({ place }: { place: string }) {
  const id = useId();
  return (
    <div style={{ display: "grid", gap: "var(--np-space-4)" }}>
      {states.map(({ words, state, name }) => (
        <div key={words}>
          <Text size="small">{words}</Text>
          <Pagination
            label={`${place}, ${words} ${id}`}
            current={1}
            total={10}
            linkTo={linkTo}
            renderLink={({ className, ...props }) => (
              <a {...props} className={`${className} ${props["aria-label"] === name ? state : ""}`} />
            )}
          />
        </div>
      ))}
      <div>
        <Text size="small">Buttons, on the last page</Text>
        <Pagination label={`${place}, buttons ${id}`} current={10} total={10} onPageChange={() => {}} />
      </div>
    </div>
  );
}

export const EveryState: Story = {
  parameters: everyLook,
  render: () => <EveryLook>{(place) => <EveryLink place={place} />}</EveryLook>,
};
