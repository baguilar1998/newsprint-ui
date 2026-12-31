/** What the playground tells its preview. */
export interface CodeMessage {
  kind: "code";
  /** The example, such as "button/group". Its folder is where "./art.ts" is found. */
  id: string;
  code: string;
}

export interface Problem {
  text: string;
  /** Where it is, when the browser knows. Both start at 1. */
  line?: number;
  column?: number;
  /** A component that is used but not imported. */
  missing?: string;
}

/** What the preview tells the playground. Without a problem, the code works. */
export type PreviewMessage = { kind: "ready" } | { kind: "result"; id: string; problem?: Problem };
