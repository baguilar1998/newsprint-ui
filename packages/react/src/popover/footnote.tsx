"use client";

import { type ComponentProps, type ReactNode, useId, useRef } from "react";
import { closeOnLink, closeWhenFocusLeaves, rememberButton } from "./leave.ts";

interface FootnoteOptions extends ComponentProps<"span"> {
  /** The number in the sentence. Give each note a number or a word. */
  number?: number | string;
  /** The word that the note explains, in place of a number. */
  word?: ReactNode;
  /** What a number is. It is read out before the number, not shown. */
  label?: string;
  /** The note: words and links, but no paragraphs or lists, because it stands inside a sentence. */
  children: ReactNode;
}

/** The docs page shows only the options above, so this has just the rule: a number or a word, and not both. */
export type FootnoteProps = FootnoteOptions &
  (
    | { number: number | string; word?: undefined }
    | { number?: undefined; word: Exclude<ReactNode, boolean | null | undefined> }
  );

// React leaves this attribute out in the browser.
const startHere = (note: HTMLElement | null) => note?.setAttribute("autofocus", "");

/**
 * The mark is a label over its button, not words inside it. A button never breaks over two lines, lets a comma after it start
 * the next line, and is left out when a browser shows only the text of a page.
 */
export function Footnote({ number, word, label = "Note", className, children, ...props }: FootnoteProps) {
  const id = useId();
  const wasOpen = useRef(false);
  const mark = `${id}mark`;
  const words = `${id}words`;
  const name = word ? { "aria-labelledby": mark } : { "aria-label": `${label} ${number}` };

  return (
    <span
      {...props}
      className={["np-footnote", word ? "np-footnote-word" : "np-footnote-number", className].filter(Boolean).join(" ")}
    >
      <span className="np-footnote-mark">
        {/* biome-ignore lint/a11y/useKeyWithClickEvents: keys press the button */}
        <label
          id={mark}
          htmlFor={`${id}button`}
          onPointerDown={() => {
            wasOpen.current = document.getElementById(id)!.matches(":popover-open");
          }}
          onClick={(event) => {
            // The press has closed the note already, and the button would open it again.
            if (wasOpen.current) event.preventDefault();
            wasOpen.current = false;
          }}
        >
          {word ?? number}
        </label>
        {/* It owns the mark, so that a screen reader says it once. */}
        <button type="button" id={`${id}button`} popoverTarget={id} aria-owns={mark} {...name} />
      </span>
      {/* biome-ignore lint/a11y/useKeyWithClickEvents: Enter on a link is a click too */}
      <span
        ref={startHere}
        id={id}
        popover="auto"
        role="note"
        {...name}
        aria-describedby={words}
        tabIndex={-1}
        // biome-ignore lint/a11y/noAutofocus: it gets focus only when a reader opens it
        autoFocus
        className="np-popover np-footnote-note"
        onBeforeToggle={rememberButton}
        onBlur={closeWhenFocusLeaves}
        onClick={closeOnLink}
      >
        <span className="np-footnote-bracket"> (</span>
        <span id={words}>{children}</span>
        <span className="np-footnote-bracket">)</span>
      </span>
    </span>
  );
}
