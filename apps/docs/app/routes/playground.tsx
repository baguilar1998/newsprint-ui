import { useSyncExternalStore } from "react";
import { Workspace } from "../playground/workspace.tsx";
import "../playground/playground.css";

const subscribe = () => () => {};

/** The page is built without an address and without any saved work, so the editor waits until React runs. */
export default function PlaygroundPage() {
  const isRunning = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  if (isRunning) return <Workspace />;
  return (
    <main className="ide-start">
      <h1>Playground</h1>
      <noscript>The playground runs your code in the browser, so it needs JavaScript.</noscript>
    </main>
  );
}
