import { Component, type ComponentType, type MouseEvent, type ReactNode, useEffect, useState } from "react";
import type { CodeMessage, PreviewMessage } from "../playground/messages.ts";
import { describeProblem, runCode } from "../playground/run-code.ts";

export const meta = () => [{ title: "Playground, Newsprint UI" }, { name: "robots", content: "noindex" }];

const tell = (message: PreviewMessage) => window.parent.postMessage(message, window.location.origin);
const tellProblem = (id: string, error: unknown) => tell({ kind: "result", id, problem: describeProblem(error) });

/** The work disappears when it breaks, and the playground says why. */
class Guard extends Component<{ id: string; children: ReactNode }> {
  override state = { isBroken: false };
  static getDerivedStateFromError = () => ({ isBroken: true });
  override componentDidCatch(error: unknown) {
    tellProblem(this.props.id, error);
  }
  override render() {
    return this.state.isBroken ? null : this.props.children;
  }
}

/** The examples link to pages that do not exist, and those would take the place of the work. */
function stayHere(event: MouseEvent) {
  const link = (event.target as Element).closest("a");
  if (link && !link.getAttribute("href")?.startsWith("#")) event.preventDefault();
}

export default function PlaygroundPreview() {
  const [run, setRun] = useState<{ id: string; count: number; Work: ComponentType }>();

  useEffect(() => {
    let id = "";
    const listen = ({ data, origin }: MessageEvent<CodeMessage>) => {
      // This page runs the code, so only our own site may send it. Safari does not say which window did.
      if (origin !== window.location.origin || data?.kind !== "code") return;
      id = data.id;
      try {
        const Work = runCode(data.code, id);
        tell({ kind: "result", id });
        setRun((last) => ({ id: data.id, count: (last?.count ?? 0) + 1, Work }));
      } catch (error) {
        tellProblem(id, error);
      }
    };
    const listenToErrors = ({ error, message }: ErrorEvent) => tellProblem(id, error ?? message);
    window.addEventListener("message", listen);
    window.addEventListener("error", listenToErrors);
    tell({ kind: "ready" });
    return () => {
      window.removeEventListener("message", listen);
      window.removeEventListener("error", listenToErrors);
    };
  }, []);

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions lint/a11y/useKeyWithClickEvents: Enter on a link is a click too
    <div className="preview" onClick={stayHere} onSubmit={(event) => event.preventDefault()}>
      {run && (
        <Guard key={run.count} id={run.id}>
          <run.Work />
        </Guard>
      )}
    </div>
  );
}
