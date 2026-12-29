"use client";

import {
  type ComponentProps,
  type ReactNode,
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { Button } from "../button/index.ts";
import { Notice } from "../notice/index.ts";
import { Radio, RadioGroup } from "../radio-group/index.ts";
import { numbersIn, roundPercents } from "./percents.ts";

export interface PollOption {
  value: string;
  label: ReactNode;
  /** Leave it out to keep the count from readers who have not voted. */
  votes?: number;
}

export interface PollTotal {
  votes: number;
  /** The same number for people to read, such as "1,204". */
  written: string;
}

export interface PollProps extends ComponentProps<"form"> {
  /** The question. */
  question: ReactNode;
  /** The answers, each with a value, a label and its votes so far. */
  options: PollOption[];
  /** Gets the value of the answer. If it gives a promise, the results wait for it, and an error shows if it fails. */
  onVote?: (value: string) => unknown;
  /** What this reader chose before. It shows the results. */
  voted?: string;
  /** Shows the results to everybody, and takes no more votes. */
  closed?: boolean;
  /** Words under the question, such as when the poll closes. */
  hint?: ReactNode;
  /** The name of the answer in the form's data. */
  name?: string;
  /** Adds a button with these words, for readers who want to see the results first. */
  seeResultsText?: string;
  /** The words of the button that goes back from the results to the question. */
  backText?: string;
  /** The words of the button that sends the vote. */
  voteText?: string;
  /** Takes the place of the words on the button while the vote is sent. */
  sendingText?: string;
  /** Shows when the vote could not be sent. */
  errorText?: ReactNode;
  /** Stands beside the answer that this reader chose. */
  yourVoteText?: string;
  /** The words under the results, such as "1,204 votes". */
  votesText?: (total: PollTotal) => string;
  /** Stands beside the number of votes when the poll is closed. */
  closedText?: string;
  /** More to send with the vote, such as a hidden field. */
  children?: ReactNode;
}

const defaultVotesText = ({ votes, written }: PollTotal) =>
  votes === 0 ? "No votes" : `${written} ${votes === 1 ? "vote" : "votes"}`;

const never = () => () => {};
const useIsReady = () =>
  useSyncExternalStore(
    never,
    () => true,
    () => false,
  );

export function Poll({
  question,
  options,
  onVote,
  voted,
  closed,
  hint,
  name = "vote",
  seeResultsText,
  backText = "Back to the question",
  voteText = "Vote",
  sendingText = "Sending…",
  errorText = "Your vote was not sent. Please try again.",
  yourVoteText = "Your vote",
  votesText = defaultVotesText,
  closedText = "Voting is closed",
  onSubmit,
  className,
  children,
  ...props
}: PollProps) {
  const [sent, setSent] = useState<string>();
  const [status, setStatus] = useState<"idle" | "sending" | "failed">("idle");
  const [isLooking, setIsLooking] = useState(false);
  const [picked, setPicked] = useState<string>();
  const isReady = useIsReady();
  const chosen = voted ?? sent;
  const showsResults = closed || chosen !== undefined || isLooking;

  const group = useRef<HTMLFieldSetElement>(null);
  const lostFocus = useRef(false);
  const noteFocus = useCallback((view: HTMLElement | null) => {
    return () => {
      lostFocus.current = Boolean(view?.contains(document.activeElement));
    };
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: the button that was pressed goes away with its view
  useLayoutEffect(() => {
    if (lostFocus.current) group.current?.focus({ preventScroll: true });
    lostFocus.current = false;
  }, [showsResults]);

  const send: PollProps["onSubmit"] = async (event) => {
    onSubmit?.(event);
    if (!onVote || event.defaultPrevented) return;
    event.preventDefault();
    const value = new FormData(event.currentTarget).get(name);
    if (typeof value !== "string" || status === "sending") return;
    try {
      const reply = onVote(value);
      if (reply) {
        setStatus("sending");
        await reply;
      }
      setSent(value);
      setStatus("idle");
    } catch {
      setPicked(value);
      setStatus("failed");
    }
  };

  const look = () => {
    const answer = group.current?.querySelector<HTMLInputElement>("input[type=radio]:checked");
    setPicked(answer?.value);
    setIsLooking(true);
  };

  return (
    <form
      method={typeof props.action === "string" ? "post" : undefined}
      {...props}
      onSubmit={send}
      className={["np-poll", className].filter(Boolean).join(" ")}
    >
      <RadioGroup
        ref={group}
        label={question}
        hint={hint}
        name={name}
        defaultValue={picked}
        tabIndex={-1}
        {...(showsResults && { role: "group" })}
      >
        {!showsResults && (
          <div ref={noteFocus}>
            <div className="np-poll-options">
              {options.map(({ value, label }) => (
                <Radio key={value} value={value} required>
                  {label}
                </Radio>
              ))}
            </div>
            {children}
            <div className="np-poll-footer">
              <Button type="submit" variant="main" loading={status === "sending"} loadingText={sendingText}>
                {voteText}
              </Button>
              {seeResultsText && (
                <Button variant="text" className="np-poll-look" data-ready={isReady ? "" : undefined} onClick={look}>
                  {seeResultsText}
                </Button>
              )}
            </div>
            {status === "failed" && (
              <Notice variant="error" size="small" iconText="">
                {errorText}
              </Notice>
            )}
          </div>
        )}
        <div aria-live="polite" aria-relevant="additions">
          {showsResults && (
            <div ref={noteFocus}>
              <Results
                options={options}
                chosen={chosen}
                lang={props.lang}
                yourVoteText={yourVoteText}
                votesText={votesText}
              >
                {closed && <p className="np-poll-total">{closedText}</p>}
                {isLooking && !closed && chosen === undefined && (
                  <Button variant="text" onClick={() => setIsLooking(false)}>
                    {backText}
                  </Button>
                )}
              </Results>
            </div>
          )}
        </div>
      </RadioGroup>
    </form>
  );
}

interface ResultsProps extends Pick<PollProps, "options" | "lang" | "yourVoteText" | "children"> {
  chosen?: string;
  votesText: (total: PollTotal) => string;
}

function Results({ options, chosen, lang, yourVoteText, votesText, children }: ResultsProps) {
  const votes = options.map((option) => Math.max(0, option.votes || 0));
  const total = votes.reduce((sum, count) => sum + count, 0);
  const percents = roundPercents(votes);
  const write = numbersIn(lang);

  return (
    <>
      {/* biome-ignore lint/a11y/noRedundantRoles: Safari stops calling it a list when it has no bullets */}
      <ul role="list" className="np-poll-results" data-voted={chosen === undefined ? undefined : ""}>
        {options.map(({ value, label }, index) => {
          const count = votes[index] ?? 0;
          const isChosen = value === chosen;
          return (
            <li key={value} className="np-poll-result" data-chosen={isChosen ? "" : undefined}>
              <span className="np-poll-answer">
                <span className="np-poll-label">{label}</span>
                {isChosen && " "}
                {isChosen && <span className="np-poll-yours">{yourVoteText}</span>}
              </span>{" "}
              <bdi className="np-poll-percent" suppressHydrationWarning>
                {write.percent(percents[index] ?? 0, count, total)}
              </bdi>
              <span aria-hidden="true" className="np-poll-track">
                <span className="np-poll-bar" style={{ inlineSize: `${total && (count / total) * 100}%` }} />
              </span>
            </li>
          );
        })}
      </ul>
      <div className="np-poll-footer">
        <p className="np-poll-total" suppressHydrationWarning>
          {votesText({ votes: total, written: write.number(total) })}
        </p>
        {children}
      </div>
    </>
  );
}
