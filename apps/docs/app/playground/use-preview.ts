import { useEffect, useRef, useState } from "react";
import type { CodeMessage, PreviewMessage } from "./messages.ts";

const pauseInTyping = 250;
/** Half a word is always a mistake, so a problem waits until someone stops typing. */
const patience = 700;

/** Sends the code to the preview, and hears if it works. */
export function usePreview(code: string, folder: string) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [starts, setStarts] = useState(0);
  const [result, setResult] = useState<{ problem?: string }>({});
  const [problem, setProblem] = useState<string>();

  useEffect(() => {
    const listen = ({ data, origin, source }: MessageEvent<PreviewMessage>) => {
      if (origin !== window.location.origin || source !== frame.current?.contentWindow) return;
      if (data.kind === "ready") setStarts((count) => count + 1);
      if (data.kind === "result") setResult({ problem: data.problem });
    };
    window.addEventListener("message", listen);
    return () => window.removeEventListener("message", listen);
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: a preview that starts again needs the code again
  useEffect(() => {
    const message: CodeMessage = { kind: "code", code, folder };
    const timer = setTimeout(
      () => frame.current?.contentWindow?.postMessage(message, window.location.origin),
      pauseInTyping,
    );
    return () => clearTimeout(timer);
  }, [code, folder, starts]);

  useEffect(() => {
    const timer = setTimeout(() => setProblem(result.problem), result.problem ? patience : 0);
    return () => clearTimeout(timer);
  }, [result]);

  return { frame, problem };
}
