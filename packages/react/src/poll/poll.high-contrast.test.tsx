import { expect, test } from "vitest";
import { render } from "vitest-browser-react";
import { Poll } from "./index.ts";

test("the bars and the line under them show in high contrast mode", async () => {
  await render(
    <Poll
      question="Open late?"
      voted="yes"
      options={[
        { value: "yes", label: "Yes", votes: 2 },
        { value: "no", label: "No", votes: 1 },
      ]}
    />,
  );
  const page = getComputedStyle(document.body).backgroundColor;
  const text = getComputedStyle(document.querySelector(".np-poll-label")!).color;
  for (const track of document.querySelectorAll(".np-poll-track")) {
    expect(getComputedStyle(track.firstElementChild!).backgroundColor).toBe(text);
    expect(getComputedStyle(track.firstElementChild!).backgroundColor).not.toBe(page);
    expect(getComputedStyle(track)).toMatchObject({ borderBottomWidth: "1px", borderBottomStyle: "solid" });
  }
});
