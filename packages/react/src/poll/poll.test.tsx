import { useState } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, onTestFinished, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import { ArticleText } from "../article-text/index.ts";
import { Poll, type PollOption, type PollProps } from "./index.ts";

afterEach(() => {
  document.documentElement.style.fontSize = "";
});

const options: PollOption[] = [
  { value: "yes", label: "Yes", votes: 812 },
  { value: "summer", label: "Only in summer", votes: 300 },
  { value: "no", label: "No", votes: 91 },
];
const question = "Open late?";
const poll = (props: Partial<PollProps> = {}) => <Poll id="poll" question={question} options={options} {...props} />;

const form = () => document.getElementById("poll") as HTMLFormElement;
const radio = (name: string) => page.getByRole("radio", { name });
const vote = page.getByRole("button", { name: "Vote" });
const results = page.getByRole("list");
const lines = () =>
  page
    .getByRole("listitem")
    .elements()
    .map((item) => item.textContent);
const live = () => form().querySelector("[aria-relevant]")!;
const choose = (name: string) => page.getByText(name, { exact: true }).click();

function Counting(props: Partial<PollProps>) {
  const [counted, setCounted] = useState(options);
  const count = (value: string) =>
    setCounted(counted.map((option) => ({ ...option, votes: (option.votes ?? 0) + Number(option.value === value) })));
  return poll({ onVote: count, ...props, options: counted });
}

/** A promise that ends when the test says so. */
function answer() {
  let resolve = () => {};
  let reject = (_: Error) => {};
  const promise = new Promise<void>((yes, no) => {
    resolve = yes;
    reject = no;
  });
  return { promise, resolve, reject };
}

describe("the question", () => {
  test("names a group of radios, with the hint", async () => {
    await render(poll({ hint: "Closes on Friday." }));
    const group = page.getByRole("radiogroup");
    await expect.element(group).toHaveAccessibleName(question);
    await expect.element(group).toHaveAccessibleDescription("Closes on Friday.");
    expect(page.getByRole("radio").elements()).toHaveLength(3);
    await expect.element(results).not.toBeInTheDocument();
  });

  test("does not give the votes away", async () => {
    await render(poll());
    expect(form().textContent).not.toMatch(/\d/);
  });

  test("the browser asks for an answer when there is none", async () => {
    const onVote = vi.fn();
    await render(poll({ onVote }));
    // The message of Firefox stays open and takes the first click of the next test.
    const asks = vi.fn((event: Event) => event.preventDefault());
    form().addEventListener("invalid", asks, true);
    await vote.click();
    expect(asks).toHaveBeenCalled();
    expect(onVote).not.toHaveBeenCalled();
    await expect.element(results).not.toBeInTheDocument();
  });
});

describe("a vote", () => {
  test("is given to the site, and the results show with it", async () => {
    await render(<Counting />);
    await choose("Only in summer");
    await vote.click();
    await expect.element(results).toBeVisible();
    expect(lines()).toEqual(["Yes 67%", "Only in summer Your vote 25%", "No 8%"]);
    await expect.element(page.getByText("1,204 votes")).toBeVisible();
    await expect.element(page.getByRole("radio")).not.toBeInTheDocument();
    await expect.element(page.getByRole("group", { name: question })).toBeInTheDocument();
  });

  test("works with the keyboard only, and focus stays at the question", async () => {
    await render(
      <>
        <Counting />
        <a href="#next">Next story</a>
      </>,
    );
    await pressTab();
    await userEvent.keyboard("{ArrowDown}");
    await expect.element(radio("Only in summer")).toBeChecked();
    await userEvent.keyboard("{Enter}");
    await expect.element(results).toBeVisible();
    const group = page.getByRole("group", { name: question });
    await expect.element(group).toHaveFocus();
    expect(getComputedStyle(group.element())).toMatchObject({ outlineStyle: "solid", outlineWidth: "3px" });
    await pressTab();
    await expect.element(page.getByRole("link")).toHaveFocus();
  });

  test("the results come into a polite region that was there before, and new counts are not additions", async () => {
    const screen = await render(poll());
    const region = live();
    expect(region).toHaveAttribute("aria-live", "polite");
    expect(region).toHaveAttribute("aria-relevant", "additions");
    expect(region).toBeEmptyDOMElement();
    await screen.rerender(poll({ voted: "yes" }));
    expect(live()).toBe(region);
    expect(region).toContainElement(results.element() as HTMLElement);

    const added: Node[] = [];
    const observer = new MutationObserver((records) => added.push(...records.flatMap((one) => [...one.addedNodes])));
    observer.observe(region, { childList: true, subtree: true });
    await screen.rerender(poll({ voted: "yes", options: options.map((option) => ({ ...option, votes: 5 })) }));
    await expect.element(page.getByText("15 votes")).toBeVisible();
    observer.disconnect();
    expect(added).toEqual([]);
  });

  test("does not move the page", async () => {
    for (const lang of [undefined, "de"]) {
      const screen = await render(
        <div style={{ width: 400 }}>
          <Counting lang={lang} seeResultsText="See the results" />
        </div>,
      );
      const before = form().offsetHeight;
      await choose("Yes");
      await vote.click();
      await expect.element(results).toBeVisible();
      expect(Math.abs(form().offsetHeight - before)).toBeLessThanOrEqual(1);
      await screen.unmount();
    }
  });
});

describe("a vote that takes time", () => {
  test("says so, keeps focus, is sent once, and then shows the results", async () => {
    const { promise, resolve } = answer();
    const onVote = vi.fn(() => promise);
    await render(poll({ onVote }));
    await choose("Yes");
    await vote.click();
    const sending = page.getByRole("button", { name: "Sending…" });
    await expect.element(sending).toBeVisible();
    await expect.element(results).not.toBeInTheDocument();
    (sending.element() as HTMLElement).focus();
    await userEvent.keyboard("{Enter}");
    form().requestSubmit();
    expect(onVote.mock.calls).toEqual([["yes"]]);
    resolve();
    await expect.element(results).toBeVisible();
    await expect.element(page.getByRole("group", { name: question })).toHaveFocus();
  });

  test("leaves focus alone when the reader has moved on", async () => {
    const { promise, resolve } = answer();
    await render(
      <>
        {poll({ onVote: () => promise })}
        <input aria-label="Search" />
      </>,
    );
    await choose("Yes");
    await vote.click();
    await page.getByLabelText("Search").click();
    resolve();
    await expect.element(results).toBeVisible();
    await expect.element(page.getByLabelText("Search")).toHaveFocus();
  });

  test("shows the answer that was sent, not one that was chosen after it", async () => {
    const { promise, resolve } = answer();
    await render(poll({ onVote: () => promise }));
    await choose("Yes");
    await vote.click();
    await choose("No");
    resolve();
    await expect.element(results).toBeVisible();
    expect(lines()[0]).toContain("Your vote");
    expect(lines()[2]).not.toContain("Your vote");
  });

  test.each([
    ["a promise that fails", () => Promise.reject(new Error("No connection"))],
    [
      "an error",
      () => {
        throw new Error("No connection");
      },
    ],
  ])("%s keeps the answer, and it can be tried again", async (_, fail) => {
    const onVote = vi.fn<(value: string) => unknown>().mockImplementationOnce(fail);
    await render(poll({ onVote }));
    await choose("Yes");
    await vote.click();
    await expect.element(page.getByRole("alert")).toHaveTextContent("Your vote was not sent. Please try again.");
    await expect.element(radio("Yes")).toBeChecked();
    await expect.element(radio("Yes")).not.toHaveAttribute("aria-invalid");
    await vote.click();
    await expect.element(results).toBeVisible();
    await expect.element(page.getByRole("alert")).not.toBeInTheDocument();
    expect(onVote).toHaveBeenCalledTimes(2);
  });
});

describe("without a vote", () => {
  test("a closed poll shows the results and says that it is closed", async () => {
    await render(poll({ closed: true }));
    expect(lines()).toEqual(["Yes 67%", "Only in summer 25%", "No 8%"]);
    await expect.element(page.getByText("Voting is closed")).toBeVisible();
    await expect.element(page.getByRole("button")).not.toBeInTheDocument();
  });

  test("a reader who voted before sees the results", async () => {
    await render(poll({ voted: "no" }));
    expect(lines()[2]).toBe("No Your vote 8%");
  });

  test("the results can come first, and going back keeps the answer and the focus", async () => {
    await render(poll({ seeResultsText: "See the results", onVote: () => {} }));
    await choose("No");
    await page.getByRole("button", { name: "See the results" }).click();
    await expect.element(results).toBeVisible();
    expect(form().textContent).not.toContain("Your vote");
    const back = page.getByRole("button", { name: "Back to the question" });
    (back.element() as HTMLElement).focus();
    await userEvent.keyboard("{Enter}");
    await expect.element(radio("No")).toBeChecked();
    await expect.element(page.getByRole("radiogroup", { name: question })).toHaveFocus();
    await vote.click();
    await expect.element(page.getByText("Your vote")).toBeVisible();
    await expect.element(page.getByRole("button")).not.toBeInTheDocument();
  });
});

describe("counts", () => {
  const withVotes = (...votes: (number | undefined)[]) =>
    options.map((option, index) => ({ ...option, votes: votes[index] }));

  test.each([
    ["none", [0, 0, 0], ["Yes 0%", "Only in summer 0%", "No 0%"], "No votes"],
    ["one", [1, 0, 0], ["Yes 100%", "Only in summer 0%", "No 0%"], "1 vote"],
    ["a tie", [4, 4, 4], ["Yes 33%", "Only in summer 33%", "No 33%"], "12 votes"],
    ["a few among many", [900_000, 20, 0], ["Yes >99%", "Only in summer <1%", "No 0%"], "900,020 votes"],
    ["counts that are missing", [undefined, Number.NaN, -3], ["Yes 0%", "Only in summer 0%", "No 0%"], "No votes"],
  ])("%s", async (_, votes, words, total) => {
    await render(poll({ closed: true, options: withVotes(...votes) }));
    expect(lines()).toEqual(words);
    await expect.element(page.getByText(total, { exact: true })).toBeVisible();
  });

  test("a bar is as long as its share, from the side where reading starts", async () => {
    for (const dir of ["ltr", "rtl"]) {
      const screen = await render(<div dir={dir}>{poll({ closed: true, options: withVotes(50, 30, 20) })}</div>);
      const share = [...document.querySelectorAll(".np-poll-track")].map((track) => {
        const [all, bar] = [track, track.firstElementChild!].map((part) => part.getBoundingClientRect());
        if (dir === "ltr") expect(bar!.left).toBeCloseTo(all!.left, 0);
        else expect(bar!.right).toBeCloseTo(all!.right, 0);
        return Math.round((bar!.width / all!.width) * 100);
      });
      expect(share).toEqual([50, 30, 20]);
      await screen.unmount();
    }
  });
});

test("every word can be replaced, and the language writes the numbers", async () => {
  const { promise, reject } = answer();
  const french: Partial<PollProps> = {
    lang: "de",
    voteText: "Abstimmen",
    sendingText: "Wird gesendet",
    errorText: "Nicht gesendet",
    yourVoteText: "Deine Stimme",
    votesText: ({ votes, written }) => `Stimmen: ${written} (${votes})`,
    closedText: "Beendet",
    seeResultsText: "Ergebnis",
    backText: "Zurück",
    onVote: () => promise,
  };
  const screen = await render(poll(french));
  await page.getByRole("button", { name: "Ergebnis" }).click();
  await page.getByRole("button", { name: "Zurück" }).click();
  await choose("Yes");
  await page.getByRole("button", { name: "Abstimmen" }).click();
  await expect.element(page.getByRole("button", { name: "Wird gesendet" })).toBeVisible();
  reject(new Error("No connection"));
  const alert = page.getByRole("alert");
  await expect.element(alert).toBeVisible();
  expect(alert.element().textContent?.trim()).toBe("Nicht gesendet");
  await screen.rerender(poll({ ...french, voted: "yes", closed: true }));
  expect(form().textContent).toMatch(/Deine Stimme.*67\s%.*Stimmen: 1\.203 \(1203\).*Beendet/);
});

describe("in the page's HTML", () => {
  async function fromServer(app: React.ReactNode) {
    const onError = vi.spyOn(console, "error");
    const container = document.body.appendChild(document.createElement("div"));
    container.innerHTML = renderToString(app);
    onTestFinished(() => {
      container.remove();
      onError.mockRestore();
    });
    const start = async () => {
      const root = hydrateRoot(container, app, { onRecoverableError: (error) => console.error(error) });
      onTestFinished(() => root.unmount());
      await new Promise((resolve) => setTimeout(resolve, 50));
      expect(onError).not.toHaveBeenCalled();
    };
    return { start };
  }

  test("it is a form that posts the answer before JavaScript starts", async () => {
    await fromServer(
      poll({
        action: "/polls/late",
        name: "answer",
        seeResultsText: "See the results",
        children: <input type="hidden" name="token" value="abc" />,
      }),
    );
    expect(form().method).toBe("post");
    expect(form().getAttribute("action")).toBe("/polls/late");
    await choose("No");
    expect([...new FormData(form())]).toEqual([
      ["answer", "no"],
      ["token", "abc"],
    ]);
    const look = document.querySelector<HTMLElement>(".np-poll-look")!;
    expect(getComputedStyle(look).visibility).toBe("hidden");
  });

  test("an answer chosen before JavaScript starts stays, and the button for the results shows", async () => {
    const { start } = await fromServer(poll({ seeResultsText: "See the results" }));
    await choose("No");
    await start();
    await expect.element(radio("No")).toBeChecked();
    await expect.element(page.getByRole("button", { name: "See the results" })).toBeVisible();
  });

  test.each([undefined, "de", "ar-EG", "hi"])("the results are in it, in the language %s", async (lang) => {
    const { start } = await fromServer(poll({ lang, voted: "yes" }));
    const before = form().textContent;
    await start();
    expect(form().textContent).toBe(before);
  });
});

test("your own onSubmit can stop a vote", async () => {
  const onVote = vi.fn();
  await render(poll({ onVote, onSubmit: (event) => event.preventDefault() }));
  await choose("Yes");
  await vote.click();
  expect(onVote).not.toHaveBeenCalled();
});

test.each(["form", "results"])("long words stay in 320px with text twice as large: %s", async (state) => {
  document.documentElement.style.fontSize = "200%";
  const long = [
    { value: "a", label: "Donaudampfschifffahrtsgesellschaftskapitänsmützenabzeichen", votes: 1_000_000 },
    { value: "b", label: "Yes, but only when there is a show that many people want to see", votes: 1 },
  ];
  await render(
    <div data-testid="column" style={{ width: 288 }}>
      {poll({ question: "Donaudampfschifffahrt am Abend?", options: long, voted: state === "form" ? undefined : "a" })}
    </div>,
  );
  const column = page.getByTestId("column").element();
  expect(column.scrollWidth).toBeLessThanOrEqual(288);
  const { right } = column.getBoundingClientRect();
  for (const part of form().querySelectorAll("*:not(.np-visually-hidden)")) {
    expect(part.getBoundingClientRect().right).toBeLessThanOrEqual(right + 1);
  }
});

test("the bar of the reader's answer is the darkest, and every bar is 3:1 on the page and on a block", async () => {
  const luminance = (rgb: number[]) => {
    const [r, g, b] = rgb.map((part) => (part <= 0.04045 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
  };
  const context = document.createElement("canvas").getContext("2d", { willReadFrequently: true })!;
  const paint = (...colours: string[]) => {
    for (const colour of colours) {
      context.fillStyle = colour;
      context.fillRect(0, 0, 1, 1);
    }
    return luminance([...context.getImageData(0, 0, 1, 1).data.slice(0, 3)].map((part) => part / 255));
  };
  const contrast = (a: number, b: number) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);

  const blocks = ["", "blue", "pink", "orange", "stone", "green", "yellow", "lime", "sand", "amber", "teal"];
  for (const scheme of ["light", "dark"]) {
    for (const block of [undefined, ...blocks]) {
      const screen = await render(
        <div data-np-scheme={scheme} style={{ backgroundColor: "var(--np-color-page)" }}>
          <Poll data-np-block={block} question={question} options={options} voted="yes" />
        </div>,
      );
      const own = getComputedStyle(document.querySelector(".np-poll")!).backgroundColor;
      const under = getComputedStyle(document.querySelector("[data-np-scheme=light] > div, div[data-np-scheme]")!);
      const ground = block === undefined ? under.backgroundColor : own;
      const [mine, other] = [...document.querySelectorAll(".np-poll-bar")].map((bar) =>
        paint(ground, getComputedStyle(bar).backgroundColor),
      );
      expect(contrast(paint(ground), other!), `${scheme} ${block}`).toBeGreaterThanOrEqual(3);
      expect(contrast(paint(ground), mine!)).toBeGreaterThan(contrast(paint(ground), other!));
      await screen.unmount();
    }
  }
});

test("in an article it has more space around it than a paragraph", async () => {
  await render(
    <ArticleText>
      <p>Before.</p>
      {poll()}
      <p>After.</p>
    </ArticleText>,
  );
  expect(getComputedStyle(form())).toMatchObject({ marginTop: "48px", marginBottom: "48px" });
});
