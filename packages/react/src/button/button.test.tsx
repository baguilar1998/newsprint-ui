import { createRef, useState } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { describe, expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import { Button, type ButtonProps, buttonClass } from "./index.ts";

const button = (name = "Save") => page.getByRole("button", { name });
const styleOf = (name?: string) => getComputedStyle(button(name).element());
const lineOf = (name?: string) => getComputedStyle(button(name).element(), "::after");

describe("keyboard", () => {
  test("Tab reaches it, and Enter and Space each click once", async () => {
    const onClick = vi.fn();
    await render(<Button onClick={onClick}>Save</Button>);

    await pressTab();
    await expect.element(button()).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    expect(onClick).toHaveBeenCalledTimes(1);
    await userEvent.keyboard(" ");
    expect(onClick).toHaveBeenCalledTimes(2);
  });

  test("focus shows a 3px outline with a 3px gap", async () => {
    await render(<Button>Save</Button>);
    expect(styleOf().outlineStyle).toBe("none");

    await pressTab();
    expect(styleOf()).toMatchObject({
      outlineStyle: "solid",
      outlineWidth: "3px",
      outlineOffset: "3px",
      outlineColor: "rgb(27, 79, 216)",
    });
  });

  test("Tab skips a disabled button", async () => {
    const onClick = vi.fn();
    await render(
      <>
        <Button disabled onClick={onClick}>
          Sold out
        </Button>
        <Button>Save</Button>
      </>,
    );

    await pressTab();
    await expect.element(button()).toHaveFocus();
    (button("Sold out").element() as HTMLButtonElement).click();
    expect(onClick).not.toHaveBeenCalled();
  });
});

describe("forms", () => {
  test("submits only when asked to", async () => {
    const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault());
    await render(
      <form onSubmit={onSubmit}>
        <Button>Preview</Button>
        <Button type="submit">Publish</Button>
      </form>,
    );

    await button("Preview").click();
    expect(onSubmit).not.toHaveBeenCalled();
    await button("Publish").click();
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });
});

function SaveForm({ onSave, ...props }: ButtonProps & { onSave: () => void }) {
  const [loading, setLoading] = useState(false);
  const save = (event: React.FormEvent) => {
    event.preventDefault();
    onSave();
    setLoading(true);
  };
  return (
    <form onSubmit={save}>
      <input aria-label="Title" />
      <Button type="submit" loadingText="Saving your story…" {...props} loading={loading}>
        Save
      </Button>
    </form>
  );
}

describe("loading", () => {
  test("keeps focus and ignores more presses, clicks and Enter in a field", async () => {
    const onSave = vi.fn();
    await render(<SaveForm onSave={onSave} />);

    (button().element() as HTMLButtonElement).focus();
    await userEvent.keyboard("{Enter}");
    const loading = button("Saving your story…");
    await expect.element(loading).toHaveFocus();
    await expect.element(loading).toHaveAttribute("aria-disabled", "true");

    await userEvent.keyboard("{Enter}");
    await userEvent.keyboard(" ");
    (loading.element() as HTMLButtonElement).click();
    await userEvent.type(page.getByRole("textbox"), "A title{Enter}");
    expect(onSave).toHaveBeenCalledTimes(1);
  });

  test("a screen reader is told, once", async () => {
    await render(<SaveForm onSave={() => {}} />);
    const status = page.getByRole("status");
    await expect.element(status).toHaveTextContent("");

    await button().click();
    await expect.element(status).toHaveTextContent("Saving your story…");
    await expect.element(page.getByRole("button")).toHaveAccessibleName("Saving your story…");
  });

  test("the button does not change size", async () => {
    await render(<SaveForm onSave={() => {}} />);
    const width = button().element().getBoundingClientRect().width;

    await button().click();
    await expect.element(button("Saving your story…")).toBeVisible();
    expect(button("Saving your story…").element().getBoundingClientRect().width).toBe(width);
  });
});

describe("look", () => {
  test.each([
    ["default", "light", "rgb(23, 23, 23)", "rgb(236, 235, 231)"],
    ["default", "dark", "rgb(242, 241, 238)", "rgb(34, 34, 33)"],
    ["bevy", "light", "rgb(26, 26, 28)", "rgb(255, 255, 255)"],
    ["bevy", "dark", "rgb(241, 241, 243)", "rgb(20, 20, 22)"],
  ])("%s theme, %s", async (theme, scheme, main, quiet) => {
    await render(
      <div data-np-theme={theme} data-np-scheme={scheme}>
        <Button variant="main">Subscribe</Button>
        <Button>Save</Button>
      </div>,
    );
    expect(styleOf("Subscribe").backgroundColor).toBe(main);
    expect(styleOf().backgroundColor).toBe(quiet);
  });

  test("a light section inside a dark one is light, whatever its theme", async () => {
    await render(
      <div data-np-theme="bevy" data-np-scheme="dark">
        <div data-np-scheme="light">
          <Button variant="main">Bevy</Button>
          <div data-np-theme="default">
            <Button>Newsprint</Button>
          </div>
        </div>
      </div>,
    );
    expect(styleOf("Bevy").backgroundColor).toBe("rgb(26, 26, 28)");
    expect(styleOf("Newsprint").backgroundColor).toBe("rgb(236, 235, 231)");
  });

  test("on a block it uses the block's colours, also in dark", async () => {
    await render(
      <div data-np-scheme="dark">
        <div data-np-block="blue">
          <Button variant="main">Subscribe</Button>
          <Button>Save</Button>
        </div>
      </div>,
    );
    expect(styleOf("Subscribe").backgroundColor).toBe("rgb(23, 23, 23)");
    expect(styleOf().backgroundColor).toBe("rgb(255, 255, 255)");
  });

  test("is at least 44px, even with one letter", async () => {
    await render(<Button>A</Button>);
    const { width, height } = button("A").element().getBoundingClientRect();
    expect(width).toBeGreaterThanOrEqual(44);
    expect(height).toBeGreaterThanOrEqual(44);
  });

  test("long words wrap inside it, also when text is twice as large", async () => {
    document.documentElement.style.fontSize = "200%";
    await render(
      <div style={{ width: 320 }}>
        <Button>Read the whole interview with the printmakers</Button>
      </div>,
    );
    const element = button("Read the whole interview with the printmakers").element();
    expect(element.getBoundingClientRect().width).toBeLessThanOrEqual(320);
    expect(element.scrollWidth).toBeLessThanOrEqual(element.clientWidth);
    expect(element.scrollHeight).toBeLessThanOrEqual(element.clientHeight);
    document.documentElement.style.fontSize = "";
  });
});

describe("text button", () => {
  test.each(["default", "bevy"])("has no fill or edge, and is always underlined, in the %s theme", async (theme) => {
    await render(
      <div data-np-theme={theme}>
        <Button variant="text">Cancel</Button>
      </div>,
    );
    expect(styleOf("Cancel")).toMatchObject({
      backgroundColor: "rgba(0, 0, 0, 0)",
      borderTopWidth: "0px",
      textDecorationLine: "underline",
    });
    await button("Cancel").hover();
    expect(styleOf("Cancel").textDecorationLine).toBe("underline");
    expect(button("Cancel").element().getBoundingClientRect().height).toBe(44);
  });

  test("its words start where the text above them starts", async () => {
    await render(<Button variant="text">Cancel</Button>);
    const words = document.createRange();
    words.selectNodeContents(page.getByText("Cancel", { exact: true }).element());
    expect(words.getBoundingClientRect().left).toBeCloseTo(button("Cancel").element().getBoundingClientRect().left, 1);
  });

  test("long words wrap with text twice as large", async () => {
    document.documentElement.style.fontSize = "200%";
    await render(
      <div style={{ width: 288 }}>
        <Button variant="text">Remove every story from the reading list</Button>
      </div>,
    );
    const element = button("Remove every story from the reading list").element();
    expect(element.getBoundingClientRect().width).toBeLessThanOrEqual(288);
    expect(element.scrollWidth).toBeLessThanOrEqual(element.clientWidth);
    document.documentElement.style.fontSize = "";
  });

  test("ignores the hover line", () => {
    expect(buttonClass({ variant: "text", hover: "line" })).toBe("np-button np-button-text");
  });

  test("shows that it is selected with a thicker line", async () => {
    await render(
      <Button variant="text" aria-pressed>
        Prints
      </Button>,
    );
    expect(styleOf("Prints")).toMatchObject({ textDecorationThickness: "3px", color: "rgb(23, 23, 23)" });
  });
});

test("a selected text button stays readable under the mouse", async () => {
  await render(
    <Button variant="text" aria-pressed>
      Saved
    </Button>,
  );
  await button("Saved").hover();
  expect(styleOf("Saved").backgroundColor).toBe("rgba(0, 0, 0, 0)");
});

test("a long title beside it does not squeeze a button below its words", async () => {
  await render(
    <div style={{ display: "flex", width: 288 }}>
      <p>The first photobook was about seaweed, not about people</p>
      <Button variant="text">Remove</Button>
    </div>,
  );
  const element = button("Remove").element();
  expect(element.scrollWidth).toBeLessThanOrEqual(element.clientWidth);
});

describe("hover", () => {
  test("underlines the words", async () => {
    await render(<Button>Save</Button>);
    expect(styleOf().textDecorationLine).toBe("none");
    await button().hover();
    expect(styleOf().textDecorationLine).toBe("underline");
  });

  test("can draw a line instead", async () => {
    await render(<Button hover="line">Save</Button>);
    expect(lineOf().width).toBe("0px");
    await button().hover();
    await expect
      .poll(() => Number.parseFloat(lineOf().width))
      .toBeCloseTo(button().element().getBoundingClientRect().width, 0);
    expect(styleOf().textDecorationLine).toBe("none");
  });

  test.each<[string, ButtonProps]>([
    ["disabled", { disabled: true }],
    ["loading", { loading: true, loadingText: "Save" }],
  ])("shows nothing while %s", async (_, props) => {
    await render(
      <Button hover="line" {...props}>
        Save
      </Button>,
    );
    await button().hover({ force: true });
    expect(lineOf().content).toBe("none");
    expect(styleOf().textDecorationLine).toBe("none");
  });
});

describe("your own parts", () => {
  test("passes on ref, class, style and other attributes", async () => {
    const ref = createRef<HTMLButtonElement>();
    await render(
      <Button ref={ref} className="mine" style={{ marginTop: 7 }} data-id="1" aria-pressed>
        Save
      </Button>,
    );
    expect(ref.current).toBe(button().element());
    expect(ref.current).toHaveClass("np-button", "mine");
    expect(ref.current?.style.marginTop).toBe("7px");
    expect(ref.current?.dataset.id).toBe("1");
    await expect.element(page.getByRole("button", { pressed: true })).toBeVisible();
  });

  test("a site's own CSS wins", async () => {
    await render(
      <>
        <style>{".mine { background-color: rgb(1, 2, 3) }"}</style>
        <Button className="mine">Save</Button>
      </>,
    );
    expect(styleOf().backgroundColor).toBe("rgb(1, 2, 3)");
  });

  test("a link can look the same", async () => {
    await render(
      <a className={buttonClass({ variant: "main", hover: "line", className: "mine" })} href="#visit">
        Plan your visit
      </a>,
    );
    const link = page.getByRole("link", { name: "Plan your visit" }).element();
    expect(link).toHaveClass("np-button", "np-button-main", "np-button-hover-line", "mine");
    expect(getComputedStyle(link).backgroundColor).toBe("rgb(23, 23, 23)");
  });
});

test("the server's HTML starts in the browser without a mismatch", async () => {
  const onError = vi.spyOn(console, "error");
  const container = document.body.appendChild(document.createElement("div"));
  const app = (
    <Button variant="main" loading={false}>
      Save
    </Button>
  );
  container.innerHTML = renderToString(app);
  const root = hydrateRoot(container, app, { onRecoverableError: (error) => console.error(error) });
  await expect.element(button()).toBeVisible();
  await new Promise((resolve) => setTimeout(resolve, 50));
  expect(onError).not.toHaveBeenCalled();
  root.unmount();
  container.remove();
});

test("fails on purpose", () => {
  expect(1).toBe(2);
});
