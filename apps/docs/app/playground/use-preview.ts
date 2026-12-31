import { useEffect, useRef, useState } from "react";
import type { CodeMessage, PreviewMessage, Problem } from "./messages.ts";

const pauseInTyping = 250;
/** Half a word is always a mistake, so a problem waits until someone stops typing. */
const patience = 700;

/** Sends the code to the preview, and hears if it works. */
export function usePreview(id: string, code: string) {
  const frame = useRef<HTMLIFrameElement>(null);
  const sent = useRef<string>(undefined);
  const [starts, setStarts] = useState(0);
  const [result, setResult] = useState<{ id: string; problem?: Problem }>();
  const [shown, setShown] = useState<typeof result>();

  useEffect(() => {
    const listen = ({ data, origin, source }: MessageEvent<PreviewMessage>) => {
      if (origin !== window.location.origin || source !== frame.current?.contentWindow) return;
      if (data.kind === "ready") setStarts((count) => count + 1);
      if (data.kind === "result") setResult({ id: data.id, problem: data.problem });
    };
    window.addEventListener("message", listen);
    return () => window.removeEventListener("message", listen);
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: a preview that starts again needs the code again
  useEffect(() => {
    const message: CodeMessage = { kind: "code", id, code };
    const send = () => {
      sent.current = id;
      frame.current?.contentWindow?.postMessage(message, window.location.origin);
    };
    const timer = setTimeout(send, sent.current === id ? pauseInTyping : 0);
    return () => clearTimeout(timer);
  }, [id, code, starts]);

  useEffect(() => {
    const timer = setTimeout(() => setShown(result), result?.problem ? patience : 0);
    return () => clearTimeout(timer);
  }, [result]);

  return { frame, problem: shown?.id === id ? shown.problem : undefined };
}
