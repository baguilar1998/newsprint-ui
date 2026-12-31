import type { ReactElement, Ref } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { describe, expect, test, vi } from "vitest";
import { render } from "vitest-browser-react";
import * as library from "./index.ts";

const {
  Button,
  Checkbox,
  CloseIcon,
  Field,
  FieldGroup,
  Heading,
  IconButton,
  Notice,
  Radio,
  RadioGroup,
  Select,
  SkipLink,
  TagList,
  Text,
  TextArea,
  TextInput,
  TextLink,
} = library;

type ComponentName = {
  [Name in keyof typeof library]: Name extends Capitalize<Name> ? Name : never;
}[keyof typeof library];

interface SharedProps {
  // biome-ignore lint/suspicious/noExplicitAny: each component has its own element
  ref?: Ref<any>;
  className?: string;
  style?: { marginTop: number };
  id?: string;
  lang?: string;
  "data-id"?: string;
  onClick?: () => void;
}

const components: Record<ComponentName, (props: SharedProps) => ReactElement> = {
  Accordion: (props) => (
    <library.Accordion {...props}>
      <library.AccordionItem title="Tickets">Free on Sundays.</library.AccordionItem>
    </library.Accordion>
  ),
  AccordionItem: (props) => (
    <library.AccordionItem title="Tickets" {...props}>
      Free on Sundays.
    </library.AccordionItem>
  ),
  ArticleHeader: (props) => <library.ArticleHeader title="After the wave" {...props} />,
  ArticleText: (props) => (
    <library.ArticleText {...props}>
      <p>A deep blue.</p>
    </library.ArticleText>
  ),
  ArtworkFacts: (props) => (
    <library.ArtworkFacts {...props}>
      <library.Fact name="Date">1893</library.Fact>
    </library.ArtworkFacts>
  ),
  ArtworkLabel: (props) => <library.ArtworkLabel title="Apples" {...props} />,
  Avatar: (props) => <library.Avatar name="Ines Calloway" {...props} />,
  Breadcrumbs: (props) => (
    <library.Breadcrumbs current="Apples" {...props}>
      <a href="#works">Works</a>
    </library.Breadcrumbs>
  ),
  Byline: (props) => <library.Byline authors="Ines Calloway" {...props} />,
  Card: (props) => <library.Card title="Friend of the museum" {...props} />,
  Carousel: (props) => (
    <library.Carousel label="Views" {...props}>
      <p>One</p>
      <p>Two</p>
    </library.Carousel>
  ),
  Dialog: (props) => (
    <library.Dialog title="Share" {...props}>
      Copy the link.
    </library.Dialog>
  ),
  DialogActions: (props) => <library.DialogActions {...props}>Buttons</library.DialogActions>,
  Drawer: (props) => (
    <library.Drawer title="Menu" {...props}>
      Stories
    </library.Drawer>
  ),
  Fact: (props) => (
    <library.ArtworkFacts>
      <library.Fact name="Date" {...props}>
        1893
      </library.Fact>
    </library.ArtworkFacts>
  ),
  Figure: (props) => (
    <library.Figure caption="A deep blue wave." {...props}>
      <svg aria-hidden="true" />
    </library.Figure>
  ),
  Footnote: (props) => (
    <library.Footnote number={1} {...props}>
      Made in Berlin.
    </library.Footnote>
  ),
  PageSection: (props) => <library.PageSection title="More stories" {...props} />,
  ImageViewer: (props) => (
    <library.ImageViewer {...props}>
      <library.ImageViewerPicture>
        <svg aria-hidden="true" />
      </library.ImageViewerPicture>
    </library.ImageViewer>
  ),
  ImageViewerPicture: (props) => (
    <library.ImageViewer>
      <library.ImageViewerPicture {...props}>
        <svg aria-hidden="true" />
      </library.ImageViewerPicture>
    </library.ImageViewer>
  ),
  Pagination: (props) => <library.Pagination current={2} total={10} linkTo={(page) => `#page-${page}`} {...props} />,
  Poll: (props) => (
    <library.Poll
      question="Open on Mondays?"
      options={[
        { value: "yes", label: "Yes", votes: 812 },
        { value: "no", label: "No", votes: 392 },
      ]}
      {...props}
    />
  ),
  Popover: (props) => (
    <library.Popover id="share" label="Share this story" {...props}>
      Copy the link.
    </library.Popover>
  ),
  PullQuote: (props) => <library.PullQuote {...props}>The blue made the distance possible.</library.PullQuote>,
  Questionnaire: (props) => (
    <library.Questionnaire {...props}>
      <Field label="What stayed with you?">
        <TextArea name="stayed" />
      </Field>
      <RadioGroup label="Will you come back?" name="back">
        <Radio value="yes">Yes</Radio>
      </RadioGroup>
    </library.Questionnaire>
  ),
  SiteFooter: (props) => <library.SiteFooter name="Proof" {...props} />,
  SiteHeader: (props) => (
    <library.SiteHeader name={<a href="#front">Proof</a>} {...props}>
      <a href="#stories">Stories</a>
    </library.SiteHeader>
  ),
  Skeleton: (props) => <library.Skeleton {...props} />,
  SkeletonGroup: (props) => (
    <library.SkeletonGroup {...props}>
      <library.Skeleton />
    </library.SkeletonGroup>
  ),
  StoryGrid: (props) => (
    <library.StoryGrid {...props}>
      <library.StoryTeaser title={<a href="#story">After the wave</a>} />
    </library.StoryGrid>
  ),
  StoryLabel: (props) => <library.StoryLabel {...props}>Printmaking</library.StoryLabel>,
  StoryTeaser: (props) => <library.StoryTeaser title={<a href="#story">After the wave</a>} {...props} />,
  Tab: (props) => (
    <library.Tabs defaultValue="works">
      <library.TabList label="The artist">
        <library.Tab value="works" {...props}>
          Works
        </library.Tab>
      </library.TabList>
    </library.Tabs>
  ),
  TabList: (props) => (
    <library.Tabs defaultValue="works">
      <library.TabList label="The artist" {...props}>
        <library.Tab value="works">Works</library.Tab>
      </library.TabList>
    </library.Tabs>
  ),
  TabPanel: (props) => (
    <library.Tabs defaultValue="works">
      <library.TabPanel value="works" {...props}>
        Forty prints.
      </library.TabPanel>
    </library.Tabs>
  ),
  Tabs: (props) => (
    <library.Tabs defaultValue="works" {...props}>
      <library.TabList label="The artist">
        <library.Tab value="works">Works</library.Tab>
      </library.TabList>
      <library.TabPanel value="works">Forty prints.</library.TabPanel>
    </library.Tabs>
  ),
  AlertIcon: (props) => <library.AlertIcon {...props} />,
  ArrowLeftIcon: (props) => <library.ArrowLeftIcon {...props} />,
  ArrowRightIcon: (props) => <library.ArrowRightIcon {...props} />,
  Button: (props) => <Button {...props}>Save</Button>,
  CalendarIcon: (props) => <library.CalendarIcon {...props} />,
  Checkbox: (props) => <Checkbox {...props}>Send me the newsletter</Checkbox>,
  CheckIcon: (props) => <library.CheckIcon {...props} />,
  ChevronDownIcon: (props) => <library.ChevronDownIcon {...props} />,
  CloseIcon: (props) => <CloseIcon {...props} />,
  Field: (props) => (
    <Field label="Email" {...props}>
      <TextInput />
    </Field>
  ),
  FieldGroup: (props) => (
    <FieldGroup label="Topics" {...props}>
      <Field label="Other">
        <TextInput />
      </Field>
    </FieldGroup>
  ),
  Heading: (props) => <Heading {...props}>After the wave</Heading>,
  IconButton: (props) => (
    <IconButton label="Close" {...props}>
      <CloseIcon />
    </IconButton>
  ),
  Notice: (props) => <Notice {...props}>The museum is closed today.</Notice>,
  Radio: (props) => (
    <Radio value="weekly" {...props}>
      Weekly
    </Radio>
  ),
  RadioGroup: (props) => (
    <RadioGroup label="How often?" defaultValue="weekly" {...props}>
      <Radio value="daily">Daily</Radio>
      <Radio value="weekly">Weekly</Radio>
    </RadioGroup>
  ),
  SearchField: (props) => <library.SearchField aria-label="Search" suggestions={[]} {...props} />,
  SearchIcon: (props) => <library.SearchIcon {...props} />,
  Select: (props) => (
    <Select aria-label="Topic" {...props}>
      <option>Books</option>
    </Select>
  ),
  Separator: (props) => <library.Separator {...props} />,
  ShareIcon: (props) => <library.ShareIcon {...props} />,
  SkipLink: (props) => <SkipLink {...props} />,
  Spinner: (props) => <library.Spinner {...props} />,
  TagList: (props) => (
    <TagList {...props}>
      <TextLink href="#ink">Ink</TextLink>
    </TagList>
  ),
  Text: (props) => <Text {...props}>A deep blue.</Text>,
  TextArea: (props) => <TextArea aria-label="Letter" {...props} />,
  TextInput: (props) => <TextInput aria-label="Email" {...props} />,
  TextLink: (props) => (
    <TextLink href="#blue" {...props}>
      Blue
    </TextLink>
  ),
  ZoomInIcon: (props) => <library.ZoomInIcon {...props} />,
  ZoomOutIcon: (props) => <library.ZoomOutIcon {...props} />,
};

test("every component is in this check", () => {
  const exported = Object.keys(library).filter((name) => /^[A-Z]/.test(name));
  expect(Object.keys(components).sort()).toEqual(exported.sort());
});

describe.each(Object.entries(components))("%s", (_, component) => {
  test("passes ref, class, style, events and other attributes to one element", async () => {
    let element: HTMLElement | null = null;
    const onClick = vi.fn();
    await render(
      component({
        ref: (node: HTMLElement | null) => {
          element = node;
        },
        className: "mine",
        style: { marginTop: 7 },
        id: "my-id",
        lang: "fr",
        "data-id": "1",
        onClick,
      }),
    );
    const found = document.getElementById("my-id")!;
    expect(element).toBe(found);
    expect(found).toHaveClass("mine");
    expect(found.getAttribute("class")).toMatch(/^np-/);
    expect(found).toHaveAttribute("lang", "fr");
    expect(found).toHaveAttribute("data-id", "1");
    expect(found.style.marginTop).toBe("7px");
    found.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  test("a site's own CSS wins", async () => {
    await render(
      <>
        <style>{".mine { letter-spacing: 7px }"}</style>
        {component({ className: "mine", id: "my-id" })}
      </>,
    );
    expect(getComputedStyle(document.getElementById("my-id")!).letterSpacing).toBe("7px");
  });

  test("the server's HTML starts in the browser without a mismatch", async () => {
    const onError = vi.spyOn(console, "error");
    const container = document.body.appendChild(document.createElement("div"));
    const app = component({ id: "my-id" });
    container.innerHTML = renderToString(app);
    const fromServer = document.getElementById("my-id");
    const root = hydrateRoot(container, app, { onRecoverableError: (error) => console.error(error) });
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(document.getElementById("my-id")).toBe(fromServer);
    expect(onError).not.toHaveBeenCalled();
    root.unmount();
    container.remove();
    onError.mockRestore();
  });
});
