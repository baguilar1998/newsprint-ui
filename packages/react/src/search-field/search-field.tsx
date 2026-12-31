"use client";

import {
  type ChangeEvent,
  type ComponentProps,
  Fragment,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { flushSync } from "react-dom";
import { useFieldControl } from "../field/index.ts";
import { IconButton } from "../icon-button/index.ts";
import { CloseIcon, SearchIcon } from "../icons/index.ts";
import { typeInto } from "../text-input/type-into.ts";
import { usePanel } from "./use-panel.ts";
import { useIsLate, useWhenQuiet } from "./use-timing.ts";

export type SearchFieldSize = "base" | "large";

export interface SearchFieldSuggestion {
  text: string;
  /** A second, soft line, such as "Artist" or a date. */
  note?: string;
  /** The page it goes to. Without it, the form searches for the text. */
  href?: string;
}

export interface SearchFieldLinkProps {
  href: string;
  id: string;
  role: "option";
  tabIndex: -1;
  "aria-selected": boolean;
  className: string;
  children: ReactNode;
}

export interface SearchFieldCount {
  /** How many suggestions there are. */
  total: number;
}

export interface SearchFieldProps extends Omit<ComponentProps<"input">, "role" | "size" | "type"> {
  /** What to show under the box for the words in it. Start with an empty list. Without it, this is a plain search box. */
  suggestions?: SearchFieldSuggestion[];
  /** Set it to true while your server looks for suggestions. */
  loading?: boolean;
  /** Draws each suggestion that has an href with the Link of your router. Pass on everything that it gets. */
  renderLink?: (props: SearchFieldLinkProps) => ReactNode;
  /** Use large at the top of a search page. */
  size?: SearchFieldSize;
  /** The name of the button that searches. */
  searchText?: string;
  /** The name of the button that empties the box. */
  clearText?: string;
  /** Shown and read out while loading, when there are no suggestions yet. */
  loadingText?: string;
  /** How many suggestions there are. It is read out, and with 0 also shown. */
  countText?: (count: SearchFieldCount) => string;
}

const defaultCountText = ({ total }: SearchFieldCount) => {
  if (total === 0) return "No suggestions";
  return total === 1 ? "1 suggestion" : `${total} suggestions`;
};

const isSame = (one?: SearchFieldSuggestion, other?: SearchFieldSuggestion) =>
  one?.text === other?.text && one?.note === other?.note && one?.href === other?.href;

// Safari has already ended the composition when its Enter arrives, but keeps this key code.
const isComposing = ({ nativeEvent }: KeyboardEvent) => nativeEvent.isComposing || nativeEvent.keyCode === 229;

const keepFocusInBox = (event: MouseEvent) => event.preventDefault();

export function SearchField({
  ref,
  suggestions,
  loading = false,
  renderLink = (props) => <a {...props} />,
  size = "base",
  searchText = "Search",
  clearText = "Clear",
  loadingText = "Searching…",
  countText = defaultCountText,
  className,
  placeholder,
  onChange,
  onClick,
  onKeyDown,
  ...props
}: SearchFieldProps) {
  const listId = useId();
  const box = useRef<HTMLSpanElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  useImperativeHandle(ref, () => input.current!, []);

  const [isOpen, setIsOpen] = useState(false);
  const [typed, setTyped] = useState("");
  const [active, setActive] = useState<{ index: number; suggestion?: SearchFieldSuggestion }>({ index: -1 });

  const control = useFieldControl(props);
  const canType = !control.disabled && !control.readOnly;
  const hasSuggestions = suggestions !== undefined || loading;
  const list = suggestions ?? [];
  const count = list.length;

  const showsList = isOpen && count > 0;
  const wantsMessage = isOpen && hasSuggestions && count === 0 && typed.trim() !== "";
  const isLate = useIsLate(showsList || wantsMessage);
  const showsMessage = wantsMessage && isLate;
  const isShown = showsList || showsMessage;
  const message = loading ? loadingText : countText({ total: 0 });
  // An answer that comes late can put another suggestion in the same place.
  const activeIndex = showsList && isSame(list[active.index], active.suggestion) ? active.index : -1;
  const status = useWhenQuiet(showsMessage ? message : showsList ? countText({ total: count }) : "", typed);
  const optionId = (index: number) => `${listId}-${index}`;
  const activeId = activeIndex < 0 ? undefined : optionId(activeIndex);

  usePanel(box, panel, isShown);
  useEffect(() => {
    if (activeId) document.getElementById(activeId)?.scrollIntoView({ block: "nearest" });
  }, [activeId]);

  const activate = (index: number) => setActive({ index, suggestion: list[index] });

  const open = () => {
    setTyped(input.current!.value);
    setIsOpen(true);
  };

  const close = () => {
    setIsOpen(false);
    activate(-1);
  };

  const clear = () => {
    typeInto(input.current!, "");
    input.current!.focus();
    close();
  };

  const searchFor = (text: string) => {
    // The form is sent right after, so a state of the site's own must already have the new words.
    flushSync(() => typeInto(input.current!, text));
    close();
    input.current!.form?.requestSubmit();
  };

  const choose = (event: MouseEvent) => {
    const option = (event.target as Element).closest("[role=option]");
    const suggestion = list.find((_, index) => optionId(index) === option?.id);
    if (!suggestion) return;
    if (!suggestion.href) searchFor(suggestion.text);
    else if (!(event.altKey || event.ctrlKey || event.metaKey || event.shiftKey)) close();
  };

  const handleKey = (event: KeyboardEvent<HTMLInputElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented || isComposing(event) || !canType) return;
    const { key, altKey, ctrlKey, metaKey, shiftKey } = event;

    if (key === "Enter") {
      if (!activeId) return close();
      event.preventDefault();
      const click = { altKey, ctrlKey, metaKey, shiftKey, bubbles: true, cancelable: true, view: window };
      document.getElementById(activeId)?.dispatchEvent(new window.MouseEvent("click", click));
    } else if (key === "Escape") {
      if (!isShown && !event.currentTarget.value) return;
      event.preventDefault();
      if (isShown) close();
      else clear();
    } else if ((key === "ArrowDown" || key === "ArrowUp") && count > 0 && !(ctrlKey || metaKey || shiftKey)) {
      event.preventDefault();
      const isDown = key === "ArrowDown";
      if (altKey && !isDown) return close();
      open();
      // One place more than there are suggestions: the box itself, with the words that were typed.
      if (!altKey) activate(((activeIndex + (isDown ? 2 : 0) + count + 1) % (count + 1)) - 1);
    } else if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(key)) {
      activate(-1);
    }
  };

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: it only hears when focus leaves the box
    <div
      className="np-search-field"
      onBlur={(event) => {
        if (!panel.current?.contains(event.relatedTarget)) close();
      }}
    >
      <span
        ref={box}
        className={["np-input np-text-input-box np-search-field-box", size === "large" && "np-search-field-large"]
          .filter(Boolean)
          .join(" ")}
      >
        {/* biome-ignore lint/a11y/useAriaPropsSupportedByRole: it only has them when it is a combobox */}
        <input
          enterKeyHint="search"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          autoComplete={hasSuggestions ? "off" : undefined}
          {...control}
          ref={input}
          type="text"
          role={hasSuggestions ? "combobox" : "searchbox"}
          aria-autocomplete={hasSuggestions ? "list" : undefined}
          aria-expanded={hasSuggestions ? showsList : undefined}
          aria-controls={showsList ? listId : undefined}
          aria-activedescendant={activeId}
          // The styles hide the button that empties the box while the placeholder shows.
          placeholder={placeholder || " "}
          className={["np-text-input np-search-field-input", className].filter(Boolean).join(" ")}
          onChange={(event: ChangeEvent<HTMLInputElement>) => {
            onChange?.(event);
            activate(-1);
            open();
          }}
          onClick={(event) => {
            onClick?.(event);
            if (canType) open();
          }}
          onKeyDown={handleKey}
        />
        <span className="np-search-field-buttons">
          {canType && (
            <IconButton variant="text" label={clearText} className="np-search-field-clear" onClick={clear}>
              <CloseIcon />
            </IconButton>
          )}
          <IconButton
            type="submit"
            variant="main"
            label={searchText}
            disabled={control.disabled}
            className="np-search-field-submit"
          >
            <SearchIcon />
          </IconButton>
        </span>
      </span>
      {isShown && (
        // biome-ignore lint/a11y/useKeyWithClickEvents: the box listens to the keys
        // biome-ignore lint/a11y/noStaticElementInteractions: it is a listbox while it has suggestions
        <div
          ref={panel}
          tabIndex={-1}
          className="np-search-field-panel"
          onMouseDown={keepFocusInBox}
          onClick={choose}
          {...(showsList
            ? { id: listId, role: "listbox", "aria-label": countText({ total: count }) }
            : { "aria-hidden": true })}
        >
          {showsList
            ? list.map(({ text, note, href }, index) => {
                const option = {
                  id: optionId(index),
                  role: "option",
                  tabIndex: -1,
                  "aria-selected": index === activeIndex,
                  className: "np-search-field-option",
                  children: (
                    <>
                      <span className="np-search-field-option-text">{text}</span>
                      {note && <span className="np-search-field-option-note"> {note}</span>}
                    </>
                  ),
                } as const;
                const key = `${index} ${text}`;
                return href ? (
                  <Fragment key={key}>{renderLink({ ...option, href })}</Fragment>
                ) : (
                  <div key={key} {...option} />
                );
              })
            : message}
        </div>
      )}
      {hasSuggestions && (
        <span role="status" className="np-visually-hidden">
          {status}
        </span>
      )}
    </div>
  );
}
